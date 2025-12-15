import React from 'react';
import { BillData } from '../types';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';

interface AnalyticsProps {
  bills: BillData[];
}

const COLORS = ['#059669', '#10b981', '#34d399', '#6ee7b7', '#a7f3d0', '#6366f1', '#818cf8', '#a5b4fc'];

const Analytics: React.FC<AnalyticsProps> = ({ bills }) => {
  // Prepare data for Pie Chart (Expenses by Category)
  const categoryDataMap = bills.reduce((acc, bill) => {
    acc[bill.category] = (acc[bill.category] || 0) + bill.totalAmount;
    return acc;
  }, {} as Record<string, number>);

  const categoryData = Object.keys(categoryDataMap).map((key) => ({
    name: key,
    value: parseFloat(categoryDataMap[key].toFixed(2)),
  })).sort((a, b) => b.value - a.value);

  // Prepare data for Bar Chart (Last 6 months spending)
  const monthlyDataMap = bills.reduce((acc, bill) => {
    const monthKey = bill.date.slice(0, 7); // YYYY-MM
    acc[monthKey] = (acc[monthKey] || 0) + bill.totalAmount;
    return acc;
  }, {} as Record<string, number>);

  const monthlyData = Object.keys(monthlyDataMap)
    .sort() // Chronological
    .slice(-6) // Last 6 months
    .map(key => ({
      name: key,
      amount: parseFloat(monthlyDataMap[key].toFixed(2))
    }));

  const totalSpent = bills.reduce((acc, b) => acc + b.totalAmount, 0);

  if (bills.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
        <p>No data available for analytics.</p>
        <p className="text-sm">Upload receipts to generate reports.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <h1 className="text-2xl font-bold text-slate-800">Financial Reports</h1>

      {/* Category Breakdown */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-slate-700 mb-4">Spending by Category</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {categoryData.map((entry, index) => (
            <div key={entry.name} className="flex items-center text-sm">
              <span 
                className="w-3 h-3 rounded-full mr-2" 
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-slate-600 truncate flex-1">{entry.name}</span>
              <span className="font-medium text-slate-800">₹{entry.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold text-slate-700 mb-4">Monthly Spending Trend</h2>
        <div className="h-64 w-full text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tickFormatter={(val) => val.slice(5)} />
              <YAxis tickFormatter={(val) => `₹${val}`} />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                formatter={(value: number) => [`₹${value}`, 'Spent']}
              />
              <Bar dataKey="amount" fill="#059669" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

       {/* High Level Summary Card */}
       <div className="bg-emerald-900 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold opacity-90 mb-2">Total Tracked</h2>
          <p className="text-4xl font-bold mb-4">₹{totalSpent.toFixed(2)}</p>
          <div className="flex gap-4 text-sm opacity-80">
            <div>
              <span className="block font-bold">{bills.length}</span>
              <span>Transactions</span>
            </div>
            <div>
              <span className="block font-bold">{categoryData.length}</span>
              <span>Categories</span>
            </div>
          </div>
       </div>
    </div>
  );
};

export default Analytics;