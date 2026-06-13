import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownLeft, IndianRupee, Share2, FileDown, QrCode } from 'lucide-react';
import PrintStatement from './PrintStatement';
import UpiPaymentModal from './UpiPaymentModal'; // ⚡ Imported the UPI QR modal component

export default function LedgerPanel({ customer, transactions = [], onAddTransaction }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  
  // 🔒 Local view overlay state switcher
  const [isQrOpen, setIsQrOpen] = useState(false);

  if (!customer) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 text-gray-400 p-8">
        <IndianRupee size={48} className="stroke-1 mb-2 animate-pulse" />
        <p className="text-lg font-medium">No Customer Selected</p>
        <p className="text-sm text-gray-400">Select a contact from the sidebar list to view transactions</p>
      </div>
    );
  }

  const handleTxSubmit = (type) => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) return;

    onAddTransaction({
      customerId: customer._id,
      type,
      amount: parseFloat(amount),
      description: description.trim() || (type === 'CREDIT' ? 'Items bought' : 'Cash received'),
    });

    setAmount('');
    setDescription('');
  };

  const handleWhatsAppShare = () => {
    if (customer.totalBalance <= 0) return;
    const businessName = "Our Store";
    const message = `Dear ${customer.name},\n\nThis is a friendly reminder from *${businessName}* that your outstanding balance of *₹${customer.totalBalance}* is currently due.\n\nKindly clear your pending udhaar at your earliest convenience.\n\nThank you for your continued business! 🙏`;
    const encodedMessage = encodeURIComponent(message);
    const formattedPhone = customer.phone.startsWith('91') ? customer.phone : `91${customer.phone}`;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${formattedPhone}&text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleExportPDF = () => {
    console.log("🚀 Launching Hardware Print Thread for:", customer.name);
    window.print();
  };

  const isOwed = customer.totalBalance > 0;
  const isAdvance = customer.totalBalance < 0;

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-50">
      
      {/* Profile Summary Header Strip */}
      <div className="bg-white p-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-bold text-gray-900">{customer.name}</h2>
            
            <div className="flex flex-wrap items-center gap-2">
              {isOwed && (
                <>
                  {/* ⚡ Scan & Settle UPI Button Action */}
                  <button
                    onClick={() => setIsQrOpen(true)}
                    className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-2.5 py-1 rounded-lg text-xs font-semibold border border-emerald-200 transition cursor-pointer shadow-sm"
                  >
                    <QrCode size={13} />
                    Settle via QR
                  </button>

                  <button
                    onClick={handleWhatsAppShare}
                    className="flex items-center gap-1.5 bg-green-50 text-green-700 hover:bg-green-100 px-2.5 py-1 rounded-lg text-xs font-semibold border border-green-200 transition cursor-pointer"
                  >
                    <Share2 size={13} />
                    Send Reminder
                  </button>
                </>
              )}

              <button
                onClick={handleExportPDF}
                className="flex items-center gap-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 px-2.5 py-1 rounded-lg text-xs font-semibold border border-blue-200 transition cursor-pointer"
                title="Print clean receipt sheet or save straight to PDF storage"
              >
                <FileDown size={13} />
                Export PDF
              </button>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-1">Phone: +91 {customer.phone}</p>
        </div>
        
        <div className="bg-gray-50 px-4 py-2.5 rounded-xl border flex flex-col items-end min-w-[140px]">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Net Balance</span>
          <span className={`text-xl font-black ${isOwed ? 'text-red-600' : isAdvance ? 'text-green-600' : 'text-gray-500'}`}>
            ₹{Math.abs(customer.totalBalance)}
          </span>
          <span className="text-[10px] text-gray-400 font-medium mt-0.5">
            {isOwed ? 'YOU WILL GET' : isAdvance ? 'YOU OWE BACK' : 'BALANCED'}
          </span>
        </div>
      </div>

      {/* Scrollable Ledger Sheet Entries */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Statement History</h3>
        {transactions.length === 0 ? (
          <div className="bg-white rounded-xl border border-dashed border-gray-200 p-8 text-center text-gray-400 text-sm">
            No transaction cycles recorded yet for this bookkeeping cycle.
          </div>
        ) : (
          transactions.map((tx) => {
            const isCredit = tx.type === 'CREDIT';
            return (
              <div key={tx._id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between transition hover:shadow-md">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isCredit ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                  }`}>
                    {isCredit ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 text-sm">{tx.description}</h5>
                    <p className="text-xs text-gray-400">
                      {new Date(tx.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-base font-bold ${isCredit ? 'text-red-600' : 'text-green-600'}`}>
                    {isCredit ? '+' : '-'} ₹{tx.amount}
                  </span>
                  <p className="text-[10px] text-gray-400 font-medium">
                    {isCredit ? 'Gave Credit' : 'Got Cash'}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Persistent Voucher Slip Input Entry Form */}
      <div className="bg-white border-t p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.03)]">
        <div className="max-w-3xl mx-auto space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3 top-2.5 text-gray-400 text-sm font-medium">₹</span>
              <input 
                type="number" 
                placeholder="Amount (e.g. 500)" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-7 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 font-medium"
              />
            </div>
            <input 
              type="text" 
              placeholder="Description/Remarks (e.g., 5kg Atta, Cash paid)" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full flex-[2] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => handleTxSubmit('CREDIT')}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition flex items-center justify-center gap-1.5 text-sm cursor-pointer"
            >
              Give Credit (₹ Use Get)
            </button>
            <button 
              onClick={() => handleTxSubmit('PAYMENT')}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition flex items-center justify-center gap-1.5 text-sm cursor-pointer"
            >
              Receive Payment (₹ Use Give)
            </button>
          </div>
        </div>
      </div>

      {/* Injected custom print engine layout container */}
      <PrintStatement customer={customer} transactions={transactions} />

      {/* ⚡ Injecting the Dynamic UPI Overlay Modal Leaf Node */}
      <UpiPaymentModal 
        isOpen={isQrOpen}
        onClose={() => setIsQrOpen(false)}
        customerName={customer.name}
        amount={customer.totalBalance}
      />

    </div>
  );
}