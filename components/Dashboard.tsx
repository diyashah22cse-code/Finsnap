import React from 'react';
import { BillData } from '../types';
import { IconRupee, IconCalendar, IconTrending } from './Icons';

interface DashboardProps {
  bills: BillData[];
  onUploadClick: () => void;
  onBillClick: (bill: BillData) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ bills, onUploadClick, onBillClick }) => {
  const totalSpent = bills.reduce((acc, bill) => acc + bill.totalAmount, 0);
  const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
  const monthBills = bills.filter(b => b.date.startsWith(currentMonth));
  const monthSpent = monthBills.reduce((acc, bill) => acc + bill.totalAmount, 0);
  
  // Simple comparison logic
  const lastMonthDate = new Date();
  lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
  const lastMonthISO = lastMonthDate.toISOString().slice(0, 7);
  const lastMonthSpent = bills
    .filter(b => b.date.startsWith(lastMonthISO))
    .reduce((acc, b) => acc + b.totalAmount, 0);
    
  const trend = lastMonthSpent > 0 
    ? ((monthSpent - lastMonthSpent) / lastMonthSpent) * 100 
    : 0;

  const recentBills = [...bills].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3);

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Overview</h1>
          <p className="text-slate-500">Welcome back to FinSnap</p>
        </div>
        <button 
          onClick={onUploadClick}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg shadow-sm font-medium transition-colors flex items-center gap-2"
        >
          <span>Add Bill</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Balance</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">₹{totalSpent.toFixed(2)}</h3>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg">
              <IconRupee className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">Lifetime tracked expenses</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Monthly Spend</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">₹{monthSpent.toFixed(2)}</h3>
            </div>
            <div className="p-2 bg-emerald-50 rounded-lg">
              <IconCalendar className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
           <div className="flex items-center mt-4 gap-1">
             <span className={`text-xs font-medium ${trend > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
               {trend > 0 ? '+' : ''}{trend.toFixed(1)}%
             </span>
             <span className="text-xs text-slate-400">vs last month</span>
           </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Avg. Transaction</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">
                ₹{bills.length > 0 ? (totalSpent / bills.length).toFixed(2) : '0.00'}
              </h3>
            </div>
            <div className="p-2 bg-purple-50 rounded-lg">
              <IconTrending className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">Based on {bills.length} bills</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-4">Recent Transactions</h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          {recentBills.length === 0 ? (
            <div className="p-12 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                 <IconTrending className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">No transactions yet</p>
              <p className="text-slate-400 text-sm mt-1 mb-4">Upload your first receipt to get started</p>
              <button 
                onClick={onUploadClick}
                className="text-emerald-600 font-bold text-sm hover:underline"
              >
                Scan Receipt Now
              </button>
            </div>
          ) : (
            <ul>
              {recentBills.map((bill, index) => (
                <li 
                  key={bill.id} 
                  onClick={() => onBillClick(bill)}
                  className={`p-4 flex justify-between items-center cursor-pointer hover:bg-slate-50 transition-colors ${index !== recentBills.length - 1 ? 'border-b border-slate-50' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-lg">
                      {bill.vendor.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">{bill.vendor}</p>
                      <p className="text-xs text-slate-500">{bill.category} • {bill.date}</p>
                    </div>
                  </div>
                  <span className="font-bold text-slate-800">
                    -{bill.currency === 'INR' ? '₹' : bill.currency} {bill.totalAmount.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;