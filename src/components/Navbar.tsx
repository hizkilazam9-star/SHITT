import React from 'react';
import { GoogleSheetInfo } from '../types';
import { User } from 'firebase/auth';
import { FileSpreadsheet, Code2, PlusCircle, ExternalLink, LogIn, LogOut, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  googleSheet: GoogleSheetInfo | null;
  isCreatingSheet: boolean;
  isSyncing: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onCreateSheet: () => void;
  onOpenAppsScript: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  googleSheet,
  isCreatingSheet,
  isSyncing,
  onSignIn,
  onSignOut,
  onCreateSheet,
  onOpenAppsScript,
  activeTab,
  setActiveTab,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white text-slate-900 border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & App Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight text-slate-900 flex items-center gap-2">
                Keuangan<span className="text-blue-600">Saya</span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                  Google Sheets
                </span>
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">Manajemen Finansial Personal & Keluarga</p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-medium">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'pemasukan', label: 'Pemasukan' },
              { id: 'pengeluaran', label: 'Pengeluaran' },
              { id: 'hutang', label: 'Hutang' },
              { id: 'tabungan', label: 'Target Tabungan' },
              { id: 'simulasi', label: 'Simulasi' },
              { id: 'petunjuk', label: 'Petunjuk' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Actions & Account Status */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenAppsScript}
              className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors shadow-xs"
              title="Google Apps Script Code"
            >
              <Code2 className="w-3.5 h-3.5 text-amber-600" />
              <span className="hidden sm:inline">Apps Script</span>
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                {googleSheet ? (
                  <a
                    href={googleSheet.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="hidden sm:inline">Buka Sheets</span>
                    <ExternalLink className="w-3 h-3 text-emerald-600" />
                  </a>
                ) : (
                  <button
                    onClick={onCreateSheet}
                    disabled={isCreatingSheet}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all disabled:opacity-50"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>{isCreatingSheet ? 'Membuat Sheet...' : 'Buat Google Sheet'}</span>
                  </button>
                )}

                <div className="pl-2 border-l border-slate-200 flex items-center gap-2">
                  <img
                    src={user.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${user.displayName || 'User'}`}
                    alt={user.displayName || 'User'}
                    className="w-7 h-7 rounded-full border border-slate-300 object-cover"
                  />
                  <button
                    onClick={onSignOut}
                    className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition-colors"
                    title="Keluar / Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={onSignIn}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Hubungkan Google</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
