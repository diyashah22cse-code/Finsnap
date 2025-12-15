import React from 'react';
import { BillData } from '../types';
import { IconClose, IconCalendar, IconRupee, IconCheck } from './Icons';

interface BillDetailModalProps {
  bill: BillData;
  onClose: () => void;
}

const BillDetailModal: React.FC<BillDetailModalProps> = ({ bill, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
       <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Transaction Details</h2>
              <p className="text-xs text-slate-500 uppercase tracking-wide">ID: {bill.id.slice(0, 8)}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
              <IconClose className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column: Image */}
                <div className="flex flex-col">
                   <h3 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-wider">Receipt Snapshot</h3>
                   {bill.imageUrl ? (
                     <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner">
                        <img src={bill.imageUrl} alt="Receipt" className="w-full h-auto object-contain max-h-[400px]" />
                     </div>
                   ) : (
                     <div className="h-48 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 border-2 border-slate-100 border-dashed">
                        No image available
                     </div>
                   )}
                </div>

                {/* Right Column: Details */}
                <div className="space-y-6">
                   <div>
                      <h3 className="text-3xl font-bold text-slate-800">{bill.vendor}</h3>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200">
                            {bill.category}
                         </span>
                         <span className="flex items-center gap-1 text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                            <IconCalendar className="w-3 h-3" />
                            {bill.date}
                         </span>
                      </div>
                   </div>

                   <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-xs text-slate-500 uppercase font-bold mb-1 tracking-wider">Total Amount</p>
                      <p className="text-4xl font-bold text-slate-900 flex items-baseline gap-1">
                        <span className="text-lg text-slate-500 font-medium">{bill.currency === 'INR' ? '₹' : bill.currency}</span>
                        {bill.totalAmount.toFixed(2)}
                      </p>
                   </div>

                   {bill.summary && (
                     <div>
                        <p className="text-xs text-slate-500 uppercase font-bold mb-2 tracking-wider">Summary</p>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {bill.summary}
                        </p>
                     </div>
                   )}

                   <div>
                      <p className="text-xs text-slate-500 uppercase font-bold mb-3 tracking-wider">Itemized List</p>
                      <div className="border rounded-xl overflow-hidden border-slate-200">
                        <div className="bg-slate-50 p-2 text-xs font-semibold text-slate-500 flex border-b border-slate-200">
                           <span className="flex-1 px-2">Item</span>
                           <span className="w-16 text-right px-2">Qty</span>
                           <span className="w-20 text-right px-2">Price</span>
                        </div>
                        {bill.items.map((item, idx) => (
                           <div key={idx} className={`flex justify-between p-3 text-sm hover:bg-slate-50 transition-colors ${idx !== bill.items.length - 1 ? 'border-b border-slate-100' : ''}`}>
                              <span className="flex-1 font-medium text-slate-800 break-words pr-2">{item.name}</span>
                              <span className="w-16 text-slate-500 text-right">{item.quantity}</span>
                              <span className="w-20 font-mono text-slate-700 text-right">{item.price.toFixed(2)}</span>
                           </div>
                        ))}
                        {bill.items.length === 0 && (
                           <div className="p-6 text-center text-slate-400 text-sm italic">No items details found</div>
                        )}
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default BillDetailModal;