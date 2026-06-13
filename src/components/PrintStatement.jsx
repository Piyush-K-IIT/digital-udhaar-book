import React from 'react';

export default function PrintStatement({ customer, transactions = [] }) {
  if (!customer) return null;

  const totalCredit = transactions
    .filter(t => t.type === 'CREDIT')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalPayment = transactions
    .filter(t => t.type === 'PAYMENT')
    .reduce((sum, t) => sum + t.amount, 0);

  const isOwed = customer.totalBalance > 0;
  const isAdvance = customer.totalBalance < 0;

  return (
    <div>
      {/* Dynamic CSS Styles: Hidden normally on screen, perfectly formatted when printing */}
      <style>{`
        @media screen {
          .print-only-container { display: none !important; }
        }
        @media print {
          /* Hide your main app sidebar, ledger controls, forms, etc. */
          body * { visibility: hidden; }
          
          /* Show and force full width only on the statement view container */
          .print-only-container, .print-only-container * { visibility: visible; }
          .print-only-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100% !important;
            padding: 0px !important;
            margin: 0px !important;
            background-color: #ffffff !important;
            color: #000000 !important;
          }
          /* Prevent multi-page breaks on a short receipt sheet */
          tr { page-break-inside: avoid; }
          @page { size: A4 portrait; margin: 15mm; }
        }
      `}</style>

      <div className="print-only-container font-sans text-gray-800 w-full p-4">
        {/* Header Section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #e5e7eb', paddingBottom: '16px', marginBottom: '24px' }}>
          <div style={{ float: 'left', width: '60%' }}>
            <h1 className="text-2xl font-black tracking-tight" style={{ color: '#2563eb', margin: 0 }}>DIGITAL UDHAAR BOOK</h1>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#9ca3af', marginTop: '4px', margin: 0 }}>Official Merchant Ledger Account</p>
          </div>
          <div style={{ float: 'right', width: '40%', textAlign: 'right' }}>
            <span className="inline-block text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider" style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>
              Statement Receipt
            </span>
            <p className="text-xs" style={{ color: '#9ca3af', marginTop: '8px', margin: 0 }}>Generated: {new Date().toLocaleString('en-IN')}</p>
          </div>
          <div style={{ clear: 'both' }}></div>
        </div>

        {/* Customer Profiles Card Section */}
        <div style={{ width: '100%', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '16px', marginBottom: '24px', boxSizing: 'border-box' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              <tr>
                <td style={{ width: '50%', verticalAlign: 'top', padding: 0 }}>
                  <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#9ca3af', margin: '0 0 4px 0' }}>Customer Profile</h3>
                  <p className="text-base font-bold" style={{ color: '#111827', margin: 0 }}>{customer.name}</p>
                  <p className="text-xs font-medium" style={{ color: '#6b7280', margin: '2px 0 0 0' }}>Contact: +91 {customer.phone}</p>
                </td>
                <td style={{ width: '50%', verticalAlign: 'top', textAlign: 'right', padding: 0 }}>
                  <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#9ca3af', margin: '0 0 4px 0' }}>Account Summary</h3>
                  <p className="text-xl font-black" style={{ color: '#111827', margin: 0 }}>Balance: ₹{Math.abs(customer.totalBalance)}</p>
                  <p className="text-[10px] font-bold tracking-wider" style={{ color: isOwed ? '#dc2626' : isAdvance ? '#16a34a' : '#6b7280', margin: '2px 0 0 0' }}>
                    {isOwed ? 'NET CREDIT OUTSTANDING (YOU GET)' : isAdvance ? 'CUSTOMER ADVANCE SURPLUS (YOU GIVE)' : 'ACCOUNT BALANCED'}
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Summary Aggregations Dashboard */}
        <div style={{ width: '100%', marginBottom: '24px' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '12px 0', marginLeft: '-12px', marginRight: '-12px' }}>
            <tbody>
              <tr>
                <td style={{ width: '50%', backgroundColor: '#fef2f2', border: '1px solid #fee2e2', padding: '12px 16px', borderRadius: '12px' }}>
                  <span className="text-xs font-bold uppercase tracking-wide block" style={{ color: '#f87171', marginBottom: '2px' }}>Total Purchases (+ Credit)</span>
                  <span className="text-lg font-extrabold" style={{ color: '#b91c1c' }}>₹{totalCredit}</span>
                </td>
                <td style={{ width: '50%', backgroundColor: '#f0fdf4', border: '1px solid #dcfce7', padding: '12px 16px', borderRadius: '12px' }}>
                  <span className="text-xs font-bold uppercase tracking-wide block" style={{ color: '#4ade80', marginBottom: '2px' }}>Total Payments (- Paid)</span>
                  <span className="text-lg font-extrabold" style={{ color: '#15803d' }}>₹{totalPayment}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Transaction History Log Grid */}
        <h3 className="text-xs font-bold uppercase tracking-widest" style={{ color: '#9ca3af', marginBottom: '8px' }}>Itemized Transaction Ledger</h3>
        <table className="w-full text-left border-collapse rounded-lg overflow-hidden" style={{ border: '1px solid #e5e7eb' }}>
          <thead>
            <tr className="text-xs font-bold uppercase" style={{ backgroundColor: '#f3f4f6', color: '#4b5563' }}>
              <th className="p-3" style={{ borderBottom: '1px solid #e5e7eb' }}>Date &amp; Timestamp</th>
              <th className="p-3" style={{ borderBottom: '1px solid #e5e7eb' }}>Description / Remarks</th>
              <th className="p-3 text-right" style={{ borderBottom: '1px solid #e5e7eb' }}>Debit (+ Credit Given)</th>
              <th className="p-3 text-right" style={{ borderBottom: '1px solid #e5e7eb' }}>Credit (- Cash Got)</th>
            </tr>
          </thead>
          <tbody className="text-xs" style={{ backgroundColor: '#ffffff' }}>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center font-medium" style={{ color: '#9ca3af' }}>
                  No operational transaction activities recorded in this accounting billing cycle.
                </td>
              </tr>
            ) : (
              transactions.map((tx) => {
                const isCredit = tx.type === 'CREDIT';
                return (
                  <tr key={tx._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td className="p-3 whitespace-nowrap" style={{ color: '#6b7280' }}>
                      {new Date(tx.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </td>
                    <td className="p-3 font-semibold" style={{ color: '#1f2937' }}>{tx.description}</td>
                    <td className="p-3 text-right font-bold" style={{ color: isCredit ? '#dc2626' : '#9ca3af' }}>
                      {isCredit ? `₹${tx.amount}` : '-'}
                    </td>
                    <td className="p-3 text-right font-bold" style={{ color: !isCredit ? '#16a34a' : '#9ca3af' }}>
                      {!isCredit ? `₹${tx.amount}` : '-'}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {/* Footer info verification stamps */}
        <div className="mt-12 pt-4 text-center" style={{ borderTop: '1px dashed #e5e7eb' }}>
          <p className="text-xs font-medium" style={{ color: '#9ca3af', margin: 0 }}>Thank you for your business record keeping with us!</p>
          <p className="text-[10px]" style={{ color: '#9ca3af', marginTop: '4px', margin: 0 }}>This statement is a system-generated report and requires no physical signature.</p>
        </div>
      </div>
    </div>
  );
}

