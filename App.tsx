import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import BillUploader from './components/BillUploader';
import History from './components/History';
import Analytics from './components/Analytics';
import BillDetailModal from './components/BillDetailModal';
import { Logo } from './components/Logo';
import { IconHome, IconChart, IconHistory, IconPlus } from './components/Icons';
import { BillData, AppView } from './types';

const App: React.FC = () => {
  // Use state with initializer to load from localStorage
  const [bills, setBills] = useState<BillData[]>(() => {
    const saved = localStorage.getItem('finsnap_data_v1');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [showUploader, setShowUploader] = useState(false);
  const [selectedBill, setSelectedBill] = useState<BillData | null>(null);

  // Persist to localStorage whenever bills change
  useEffect(() => {
    localStorage.setItem('finsnap_data_v1', JSON.stringify(bills));
  }, [bills]);

  const handleBillAnalyzed = (data: Omit<BillData, 'id' | 'createdAt'>) => {
    const newBill: BillData = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now()
    };
    setBills(prev => [newBill, ...prev]);
    setShowUploader(false);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return (
          <Dashboard 
            bills={bills} 
            onUploadClick={() => setShowUploader(true)} 
            onBillClick={setSelectedBill} 
          />
        );
      case AppView.HISTORY:
        return (
          <History 
            bills={bills} 
            onBillClick={setSelectedBill}
          />
        );
      case AppView.ANALYTICS:
        return <Analytics bills={bills} />;
      default:
        return (
          <Dashboard 
            bills={bills} 
            onUploadClick={() => setShowUploader(true)} 
            onBillClick={setSelectedBill}
          />
        );
    }
  };

  const DesktopNavItem = ({ view, label, icon: Icon }: { view: AppView; label: string; icon: any }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
        currentView === view 
          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' 
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );

  const MobileTabItem = ({ view, label }: { view: AppView; label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
        currentView === view 
          ? 'border-emerald-600 text-emerald-700' 
          : 'border-transparent text-slate-500'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-200 flex flex-col relative">
      
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo Area */}
            <div 
              className="group cursor-pointer" 
              onClick={() => setCurrentView(AppView.DASHBOARD)}
            >
              <Logo />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-2">
               <DesktopNavItem view={AppView.DASHBOARD} label="Overview" icon={IconHome} />
               <DesktopNavItem view={AppView.HISTORY} label="History" icon={IconHistory} />
               <DesktopNavItem view={AppView.ANALYTICS} label="Reports" icon={IconChart} />
            </nav>
            
            {/* Spacer for alignment on mobile since we removed the button */}
            <div className="w-8 md:hidden"></div>
          </div>
        </div>

        {/* Mobile Navigation Tabs (Row 2) */}
        <div className="md:hidden flex border-t border-slate-100 bg-white">
           <MobileTabItem view={AppView.DASHBOARD} label="Overview" />
           <MobileTabItem view={AppView.HISTORY} label="History" />
           <MobileTabItem view={AppView.ANALYTICS} label="Reports" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
        {renderView()}
      </main>

      {/* Global FAB Add Button */}
      <button 
        onClick={() => setShowUploader(true)}
        className="fixed bottom-6 right-6 bg-emerald-600 text-white p-4 rounded-full shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all z-50 hover:scale-110 active:scale-95 group"
        aria-label="Add Bill"
      >
        <IconPlus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
      </button>

      {/* Upload Modal Overlay */}
      {showUploader && (
        <BillUploader 
          onBillAnalyzed={handleBillAnalyzed} 
          onClose={() => setShowUploader(false)} 
        />
      )}

      {/* Detail Modal Overlay */}
      {selectedBill && (
        <BillDetailModal 
          bill={selectedBill} 
          onClose={() => setSelectedBill(null)} 
        />
      )}
    </div>
  );
};

export default App;