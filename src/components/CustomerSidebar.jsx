import React, { useState } from 'react';
import { Plus, Search, User } from 'lucide-react';

export default function CustomerSidebar({ customers, activeId, onSelectCustomer, onOpenModal }) {
  const [search, setSearch] = useState('');

  // Filters customers by matching name or phone number with the search input
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );

  return (
    <div className="w-full md:w-80 bg-white border-r h-full flex flex-col shadow-sm">
      
      {/* Sidebar Header with Search */}
      <div className="p-4 border-b space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Udhaar Book</h2>
          <button 
            onClick={onOpenModal} 
            className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            <Plus size={16} /> Add
          </button>
        </div>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search customer or phone..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
          />
        </div>
      </div>

      {/* Dynamic Customer List Scrolling View */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
        {filteredCustomers.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-8">No customers found</p>
        ) : (
          filteredCustomers.map((customer) => {
            const isOwed = customer.totalBalance > 0;
            const isAdvance = customer.totalBalance < 0;
            
            return (
              <button 
                key={customer._id} 
                onClick={() => onSelectCustomer(customer._id)}
                className={`w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition ${
                  activeId === customer._id ? 'bg-blue-50/70 border-l-4 border-blue-600' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                    <User size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{customer.name}</h4>
                    <p className="text-xs text-gray-500">{customer.phone}</p>
                  </div>
                </div>
                
                {/* Color-coded Balance Display */}
                <div className="text-right">
                  <p className={`text-sm font-bold ${isOwed ? 'text-red-600' : isAdvance ? 'text-green-600' : 'text-gray-500'}`}>
                    ₹{Math.abs(customer.totalBalance)}
                  </p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                    {isOwed ? 'You Get' : isAdvance ? 'You Give' : 'Settled'}
                  </p>
                </div>
              </button>
            );
          })
        )}
      </div>
      
    </div>
  );
}