import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex items-center gap-2.5 ${className}`}>
    <div className="relative w-8 h-8 flex-shrink-0">
      <div className="absolute inset-0 bg-emerald-600 rounded-lg shadow-sm transform rotate-3 transition-transform group-hover:rotate-6"></div>
      <div className="absolute inset-0 bg-emerald-800/20 rounded-lg transform -rotate-3 transition-transform group-hover:-rotate-6"></div>
      <div className="absolute inset-0 flex items-center justify-center text-white font-bold font-mono text-lg">
        $
      </div>
      <div className="absolute -bottom-1.5 -right-1.5 bg-white rounded-full p-0.5 shadow-sm border border-slate-100">
        <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white box-border"></div>
      </div>
    </div>
    <div className="flex flex-col justify-center -space-y-0.5">
      <span className="font-bold text-lg text-slate-800 tracking-tight leading-none">FinSnap</span>
      <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-widest leading-none">AI Tracker</span>
    </div>
  </div>
);