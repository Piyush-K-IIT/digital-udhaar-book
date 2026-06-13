import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Loader2, AlertTriangle, Clock } from 'lucide-react';

export default function AnalyticsDashboard({ customers = [] }) {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch aggregated data from the backend endpoint we created
    fetch('/api/analytics/monthly-volume')
      .then(res => res.json())
      .then(data => {
        setChartData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading analytics:", err);
        setLoading(false);
      });
  }, []);

  // 🕒 Credit Aging Analysis Logic (Client-Side implementation based on latest activity)
  const getAgingCustomers = () => {
    const now = new Date();
    return customers.map(customer => {
      if (!customer.lastTransactionDate || customer.totalBalance <= 0) return null;
      
      const lastTxDate = new Date(customer.lastTransactionDate);
      const daysOverdue = Math.floor((now - lastTxDate) / (1000 * 60 * 60 * 24));

      if (daysOverdue >= 90) return { ...customer, risk: 'Critical (90+ Days)', color: 'bg-red-50 text-red-700 border-red-200' };
      if (daysOverdue >= 60) return { ...customer, risk: 'High (60+ Days)', color: 'bg-orange-50 text-orange-700 border-orange-200' };
      if (daysOverdue >= 30) return { ...customer, risk: 'Warning (30+ Days)', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' };
      return null;
    }).filter(Boolean);
  };

  const agingRiskList = getAgingCustomers();

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 h-full">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 bg-gray-50 space-y-6 overflow-y-auto h-full">
      <h2 className="text-2xl font-bold text-gray-900">Ledger Analytics & Insights</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Window Panel (Takes up 2/3 space) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border shadow-sm flex flex-col">
          <div className="mb-4">
            <h3 className="text-base font-bold text-gray-800">Monthly Volume Summary</h3>
            <p className="text-xs text-gray-400">Comparing total credit given out vs cash collected cycles</p>
          </div>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f9fafb' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="Credit" name="Credit Given (+)" fill="#dc2626" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="Cash" name="Cash Collected (-)" fill="#16a34a" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Credit Aging Alerts Panel (Takes up 1/3 space) */}
        <div className="bg-white p-5 rounded-2xl border shadow-sm flex flex-col h-[360px]">
          <div className="mb-3">
            <h3 className="text-base font-bold text-gray-800">Credit Aging Risk Alerts</h3>
            <p className="text-xs text-gray-400">Outstanding collections un-updated over 30+ days</p>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {agingRiskList.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 text-xs py-8">
                <Clock size={28} className="mb-1 stroke-1 text-green-500" />
                <p className="font-medium">All accounts are operational</p>
                <p className="text-[11px]">No aging collection balances flagged.</p>
              </div>
            ) : (
              agingRiskList.map(cust => (
                <div key={cust._id} className={`p-3 rounded-xl border flex items-start justify-between gap-2 ${cust.color}`}>
                  <div>
                    <h4 className="font-bold text-sm">{cust.name}</h4>
                    <p className="text-[11px] font-medium opacity-80">Outstanding: ₹{cust.totalBalance}</p>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white border shadow-sm">
                    <AlertTriangle size={10} />
                    {cust.risk}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}