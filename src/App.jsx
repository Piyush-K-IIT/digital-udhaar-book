import React, { useState, useEffect } from 'react';
import MainLayout from './components/MainLayout';
import CustomerSidebar from './components/CustomerSidebar';
import LedgerPanel from './components/LedgerPanel';
import AddCustomerModal from './components/AddCustomerModal';
import DashboardStats from './components/DashboardStats';
import { ThemeProvider } from './context/ThemeContext';
import PinLock from './components/PinLock'; // 🔒 Imported the security lock screen

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export default function App() {
  const [customers, setCustomers] = useState([]);
  const [transactions, setTransactions] = useState({});
  const [activeCustomerId, setActiveCustomerId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // 🔒 Master lock state flag for the merchant session
  const [isLocked, setIsLocked] = useState(true);

  // 1. Initial Load: Fetch all customers from MongoDB on mount
  useEffect(() => {
    fetch(`${API_BASE}/customers`)
      .then(res => res.json())
      .then(data => {
        setCustomers(data);
        setLoading(false);
      })
      .catch(err => console.error('Error loading customers:', err));
  }, []);

  // 2. Contextual Load: Whenever the active customer changes, pull their specific statements
  useEffect(() => {
    if (!activeCustomerId) return;

    if (transactions[activeCustomerId]) return;

    fetch(`${API_BASE}/transactions/${activeCustomerId}`)
      .then(res => res.json())
      .then(data => {
        setTransactions(prev => ({
          ...prev,
          [activeCustomerId]: data
        }));
      })
      .catch(err => console.error('Error loading transactions:', err));
  }, [activeCustomerId, transactions]);

  // 3. API Dispatcher: Onboard a new contact into the database
  const handleAddCustomer = (customerData) => {
    fetch(`${API_BASE}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: customerData.name, phone: customerData.phone })
    })
      .then(res => res.json())
      .then(newCustomer => {
        setCustomers(prev => [newCustomer, ...prev]);
        setTransactions(prev => ({ ...prev, [newCustomer._id]: [] }));
        setActiveCustomerId(newCustomer._id);
      })
      .catch(err => console.error('Error creating customer:', err));
  };

  // 4. API Dispatcher: Log a transaction and update balances atomically
  const handleAddTransaction = (txData) => {
    fetch(`${API_BASE}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: txData.customerId,
        type: txData.type,
        amount: txData.amount,
        description: txData.description
      })
    })
      .then(res => res.json())
      .then(({ transaction, customer }) => {
        setTransactions(prev => ({
          ...prev,
          [customer._id]: [transaction, ...(prev[customer._id] || [])]
        }));
        setCustomers(prev => prev.map(c => c._id === customer._id ? customer : c));
      })
      .catch(err => console.error('Error posting ledger entry:', err));
  };

  const activeCustomer = customers.find(c => c._id === activeCustomerId);

  if (loading) {
    return (
      <div className="h-screen w-screen bg-gray-50 flex items-center justify-center font-semibold text-gray-500 animate-pulse">
        Connecting to Udhaar Cloud Ledger Engine...
      </div>
    );
  }

  return (
    <>
      {/* 🔒 Fullscreen security interceptor overlay */}
      {isLocked && <PinLock onUnlock={() => setIsLocked(false)} />}

      <ThemeProvider>
        <MainLayout 
          sidebar={
            <CustomerSidebar 
              customers={customers} 
              activeId={activeCustomerId} 
              onSelectCustomer={setActiveCustomerId} 
              onOpenModal={() => setIsModalOpen(true)} 
            />
          }
          statsHeader={
            <DashboardStats customers={customers} />
          }
        >
          <LedgerPanel 
            customer={activeCustomer} 
            transactions={transactions[activeCustomerId] || []} 
            onAddTransaction={handleAddTransaction} 
          />

          <AddCustomerModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            onAdd={handleAddCustomer} 
          />
        </MainLayout>
      </ThemeProvider>
    </>
  );
}