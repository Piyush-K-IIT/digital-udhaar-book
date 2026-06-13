import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Users, Landmark } from 'lucide-react';

export default function DashboardStats({ customers }) {
  // Calculate aggregate metrics dynamically from the customers array
  const stats = customers.reduce(
    (acc, customer) => {
      if (customer.totalBalance > 0) {
        acc.totalYouGet += customer.totalBalance;
      } else if (customer.totalBalance < 0) {
        acc.totalYouGive += Math.abs(customer.totalBalance);
      }
      return acc;
    },
    { totalYouGet: 0, totalYouGive: 0 }
  );

  const netBookBalance = stats.totalYouGet - stats.totalYouGive;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-50 border-b">
      
      {/* Card 1: Total Outstanding Credit (You Get) */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total You Get</p>
          <h3 className="text-2xl font-black text-red-600">₹{stats.totalYouGet}</h3>
          <p className="text-[11px] text-gray-500">Pending collections from clients</p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
          <ArrowUpRight size={24} />
        </div>
      </div>

      {/* Card 2: Total Advances / Cash Settled (You Give) */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total You Give</p>
          <h3 className="text-2xl font-black text-green-600">₹{stats.totalYouGive}</h3>
          <p className="text-[11px] text-gray-500">Customer advance deposits/credits</p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
          <ArrowDownLeft size={24} />
        </div>
      </div>

      {/* Card 3: Net Book Value */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Net Book Balance</p>
          <h3 className={`text-2xl font-black ${netBookBalance >= 0 ? 'text-blue-600' : 'text-amber-600'}`}>
            ₹{Math.abs(netBookBalance)}
          </h3>
          <p className="text-[11px] text-gray-500">
            {netBookBalance >= 0 ? 'Net positive asset value' : 'Net payout surplus'}
          </p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          netBookBalance >= 0 ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
        }`}>
          <Landmark size={22} />
        </div>
      </div>

    </div>
  );
}