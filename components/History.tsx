import React, { useState } from 'react';
import { BillData } from '../types';
import { IconDollar } from './Icons';

interface HistoryProps {
  bills: BillData[];
  onBillClick: (bill: BillData) => void;
}

const History: React.FC<HistoryProps> = ({ bills, onBillClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(bills.map(b => b.category)))];

  const filteredBills = bills
    .filter(bill => 
      (categoryFilter === 'All' || bill.category === categoryFilter) &&
      (bill.vendor.toLowerCase().includes(searchTerm.toLowerCase()) || 
       bill.summary.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-4 pb-20">
      <div className="sticky top-0 bg-slate-50 z-10 pt-4 pb-2">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">History</h1>
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                categoryFilter === cat 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search receipts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 bg-white"
        />
      </div>

      <div className="space-y-3">
        {filteredBills.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            No bills found.
          </div>
        ) : (
          filteredBills.map(bill => (
            <div 
              key={bill.id} 
              onClick={() => onBillClick(bill)}
              className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{bill.vendor}</h3>
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                    {bill.category}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 text-lg">
                    {bill.currency} {bill.totalAmount.toFixed(2)}
                  </p>
                  <p className="text-xs text-slate-400">{bill.date}</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-3 line-clamp-2">{bill.summary}</p>
              
              {/* Expandable items (simple version) */}
              {bill.items.length > 0 && (
                <div className="bg-slate-50 rounded-lg p-2 text-xs text-slate-600">
                   <p className="font-medium mb-1 opacity-75">Preview items:</p>
                   {bill.items.slice(0, 2).map((item, idx) => (
                     <div key={idx} className="flex justify-between">
                       <span>{item.quantity}x {item.name}</span>
                       <span>{item.price.toFixed(2)}</span>
                     </div>
                   ))}
                   {bill.items.length > 2 && <p className="text-center pt-1 opacity-50">+{bill.items.length - 2} more</p>}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;