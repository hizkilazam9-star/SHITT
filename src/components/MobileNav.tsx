import React from 'react';
import { LayoutDashboard, Wallet, Receipt, CreditCard, Target, Calculator, BookOpen } from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pemasukan', label: 'Masuk', icon: Wallet },
    { id: 'pengeluaran', label: 'Keluar', icon: Receipt },
    { id: 'hutang', label: 'Hutang', icon: CreditCard },
    { id: 'tabungan', label: 'Tabungan', icon: Target },
    { id: 'simulasi', label: 'Simulasi', icon: Calculator },
    { id: 'petunjuk', label: 'Panduan', icon: BookOpen },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 shadow-lg">
      <div className="grid grid-cols-7 gap-0.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-medium transition-colors ${
                isActive
                  ? 'text-blue-600 bg-blue-50 font-semibold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-500'}`} />
              <span className="truncate w-full text-center mt-0.5">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
