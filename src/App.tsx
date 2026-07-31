import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import confetti from 'canvas-confetti';
import {
  Income,
  Expense,
  Debt,
  SavingsGoal,
  UserConfig,
  GoogleSheetInfo
} from './types';
import {
  initialConfig,
  initialIncomes,
  initialExpenses,
  initialDebts,
  initialSavingsGoals
} from './lib/sampleData';
import { initAuth, googleSignIn, logoutUser, getAccessToken } from './lib/firebase';
import { createGoogleSheet, fetchSheetData, appendSheetRow } from './lib/googleSheetsApi';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { DashboardView } from './components/DashboardView';
import { PemasukanView } from './components/PemasukanView';
import { PengeluaranView } from './components/PengeluaranView';
import { HutangView } from './components/HutangView';
import { TargetTabunganView } from './components/TargetTabunganView';
import { SimulasiView } from './components/SimulasiView';
import { PetunjukView } from './components/PetunjukView';
import { AppsScriptModal } from './components/AppsScriptModal';
import { TransactionModal } from './components/TransactionModal';
import { FileSpreadsheet, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [googleSheet, setGoogleSheet] = useState<GoogleSheetInfo | null>(null);

  const [isCreatingSheet, setIsCreatingSheet] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const [incomes, setIncomes] = useState<Income[]>(initialIncomes);
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [debts, setDebts] = useState<Debt[]>(initialDebts);
  const [savings, setSavings] = useState<SavingsGoal[]>(initialSavingsGoals);
  const [config, setConfig] = useState<UserConfig>(initialConfig);

  const [isAppsScriptOpen, setIsAppsScriptOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal State
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'income' | 'expense' | 'debt' | 'savings' | null;
    editData: any | null;
  }>({
    isOpen: false,
    type: null,
    editData: null,
  });

  // Initialize Firebase Auth
  useEffect(() => {
    initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
      }
    );
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSignIn = async () => {
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setAccessToken(res.accessToken);
        showToast(`Selamat datang, ${res.user.displayName || 'Pengguna'}! Akun Google berhasil terhubung.`);
      }
    } catch (err: any) {
      if (
        err?.code === 'auth/popup-closed-by-user' ||
        err?.code === 'auth/cancelled-popup-request'
      ) {
        return;
      }
      console.error('Sign in error:', err);
      showToast('Gagal menghubungkan akun Google. Silakan coba lagi.');
    }
  };

  const handleSignOut = async () => {
    await logoutUser();
    setUser(null);
    setAccessToken(null);
    setGoogleSheet(null);
    showToast('Berhasil keluar akun Google.');
  };

  const handleCreateSheet = async () => {
    if (!accessToken) {
      handleSignIn();
      return;
    }

    try {
      setIsCreatingSheet(true);
      const sheetInfo = await createGoogleSheet(accessToken, user?.displayName || undefined);
      setGoogleSheet(sheetInfo);

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      showToast(`Google Sheet "${sheetInfo.title}" berhasil dibuat di Google Drive Anda!`);
    } catch (err: any) {
      console.error('Error creating sheet:', err);
      showToast(`Gagal membuat Google Sheet: ${err.message || err}`);
    } finally {
      setIsCreatingSheet(false);
    }
  };

  // Modal Handlers
  const openModal = (type: 'income' | 'expense' | 'debt' | 'savings', editData: any = null) => {
    setModalState({ isOpen: true, type, editData });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, type: null, editData: null });
  };

  // Income Operations
  const handleSaveIncome = async (incomeData: Omit<Income, 'id'>, id?: string) => {
    if (id) {
      setIncomes((prev) =>
        prev.map((item) => (item.id === id ? { ...incomeData, id } : item))
      );
      showToast('Pemasukan berhasil diperbarui!');
    } else {
      const newIncome: Income = { ...incomeData, id: `inc-${Date.now()}` };
      setIncomes((prev) => [newIncome, ...prev]);
      showToast('Pemasukan baru berhasil ditambahkan!');

      if (googleSheet && accessToken) {
        try {
          await appendSheetRow(accessToken, googleSheet.spreadsheetId, 'Pemasukan', [
            newIncome.tanggal,
            newIncome.keterangan,
            newIncome.jenis,
            newIncome.nominal,
          ]);
        } catch (e) {
          console.error('Sheet sync error:', e);
        }
      }
    }
  };

  const handleDeleteIncome = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan pemasukan ini?')) {
      setIncomes((prev) => prev.filter((item) => item.id !== id));
      showToast('Catatan pemasukan berhasil dihapus.');
    }
  };

  // Expense Operations
  const handleSaveExpense = async (expenseData: Omit<Expense, 'id'>, id?: string) => {
    if (id) {
      setExpenses((prev) =>
        prev.map((item) => (item.id === id ? { ...expenseData, id } : item))
      );
      showToast('Pengeluaran berhasil diperbarui!');
    } else {
      const newExpense: Expense = { ...expenseData, id: `exp-${Date.now()}` };
      setExpenses((prev) => [newExpense, ...prev]);
      showToast('Pengeluaran baru berhasil ditambahkan!');

      if (googleSheet && accessToken) {
        try {
          await appendSheetRow(accessToken, googleSheet.spreadsheetId, 'Pengeluaran', [
            newExpense.tanggal,
            newExpense.kategori,
            newExpense.keterangan,
            newExpense.nominal,
          ]);
        } catch (e) {
          console.error('Sheet sync error:', e);
        }
      }
    }
  };

  const handleDeleteExpense = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan pengeluaran ini?')) {
      setExpenses((prev) => prev.filter((item) => item.id !== id));
      showToast('Catatan pengeluaran berhasil dihapus.');
    }
  };

  // Debt Operations
  const handleSaveDebt = async (debtData: Omit<Debt, 'id'>, id?: string) => {
    if (id) {
      setDebts((prev) =>
        prev.map((item) => (item.id === id ? { ...debtData, id } : item))
      );
      showToast('Data hutang berhasil diperbarui!');
    } else {
      const newDebt: Debt = { ...debtData, id: `debt-${Date.now()}` };
      setDebts((prev) => [newDebt, ...prev]);
      showToast('Data hutang baru berhasil ditambahkan!');

      if (googleSheet && accessToken) {
        try {
          await appendSheetRow(accessToken, googleSheet.spreadsheetId, 'Hutang', [
            newDebt.namaHutang,
            newDebt.totalHutang,
            newDebt.cicilanPerBulan,
            newDebt.tanggalMulai,
            newDebt.sisaBulan,
            newDebt.status,
          ]);
        } catch (e) {
          console.error('Sheet sync error:', e);
        }
      }
    }
  };

  const handleDeleteDebt = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data hutang ini?')) {
      setDebts((prev) => prev.filter((item) => item.id !== id));
      showToast('Data hutang berhasil dihapus.');
    }
  };

  // Savings Operations
  const handleSaveSavings = async (savingsData: Omit<SavingsGoal, 'id'>, id?: string) => {
    if (id) {
      setSavings((prev) =>
        prev.map((item) => (item.id === id ? { ...savingsData, id } : item))
      );
      showToast('Target tabungan berhasil diperbarui!');
    } else {
      const newSavings: SavingsGoal = { ...savingsData, id: `sav-${Date.now()}` };
      setSavings((prev) => [newSavings, ...prev]);
      showToast('Target tabungan baru berhasil ditambahkan!');

      if (newSavings.terkumpul >= newSavings.nominalTarget) {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      }

      if (googleSheet && accessToken) {
        try {
          await appendSheetRow(accessToken, googleSheet.spreadsheetId, 'Target Tabungan', [
            newSavings.namaTarget,
            newSavings.nominalTarget,
            newSavings.terkumpul,
            newSavings.status,
          ]);
        } catch (e) {
          console.error('Sheet sync error:', e);
        }
      }
    }
  };

  const handleDeleteSavings = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus target tabungan ini?')) {
      setSavings((prev) => prev.filter((item) => item.id !== id));
      showToast('Target tabungan berhasil dihapus.');
    }
  };

  // Calculations for views
  const totalPemasukan = incomes.reduce((acc, curr) => acc + curr.nominal, 0);
  const totalPengeluaran = expenses.reduce((acc, curr) => acc + curr.nominal, 0);
  const totalCicilan = debts.filter((d) => d.status !== 'Lunas').reduce((acc, curr) => acc + curr.cicilanPerBulan, 0);
  const sisaUang = totalPemasukan - totalPengeluaran - totalCicilan;

  const maxSisaBulan = debts.length > 0 ? Math.max(...debts.map((d) => d.sisaBulan)) : 0;
  const lunasDate = new Date();
  lunasDate.setMonth(lunasDate.getMonth() + maxSisaBulan);
  const lunasFormatted = maxSisaBulan > 0
    ? lunasDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    : 'Bebas Hutang';

  // Top expense category
  const categoryMap: { [key: string]: number } = {};
  expenses.forEach((e) => {
    categoryMap[e.kategori] = (categoryMap[e.kategori] || 0) + e.nominal;
  });
  const topExpenseCategory = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0]?.[0];

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-white border border-slate-200 text-slate-900 px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-xs animate-in slide-in-from-top-2 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        user={user}
        googleSheet={googleSheet}
        isCreatingSheet={isCreatingSheet}
        isSyncing={isSyncing}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onCreateSheet={handleCreateSheet}
        onOpenAppsScript={() => setIsAppsScriptOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content View Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            incomes={incomes}
            expenses={expenses}
            debts={debts}
            savings={savings}
            config={config}
            onOpenModal={(type) => openModal(type)}
          />
        )}

        {activeTab === 'pemasukan' && (
          <PemasukanView
            incomes={incomes}
            onAdd={() => openModal('income')}
            onEdit={(inc) => openModal('income', inc)}
            onDelete={handleDeleteIncome}
          />
        )}

        {activeTab === 'pengeluaran' && (
          <PengeluaranView
            expenses={expenses}
            totalPemasukan={totalPemasukan}
            onAdd={() => openModal('expense')}
            onEdit={(exp) => openModal('expense', exp)}
            onDelete={handleDeleteExpense}
          />
        )}

        {activeTab === 'hutang' && (
          <HutangView
            debts={debts}
            onAdd={() => openModal('debt')}
            onEdit={(d) => openModal('debt', d)}
            onDelete={handleDeleteDebt}
          />
        )}

        {activeTab === 'tabungan' && (
          <TargetTabunganView
            savings={savings}
            sisaUangBulanan={sisaUang}
            onAdd={() => openModal('savings')}
            onEdit={(sav) => openModal('savings', sav)}
            onDelete={handleDeleteSavings}
          />
        )}

        {activeTab === 'simulasi' && (
          <SimulasiView
            totalPemasukan={totalPemasukan}
            totalPengeluaran={totalPengeluaran}
            totalCicilan={totalCicilan}
            sisaUang={sisaUang}
            topExpenseCategory={topExpenseCategory}
            lunasDateFormatted={lunasFormatted}
          />
        )}

        {activeTab === 'petunjuk' && (
          <PetunjukView
            onOpenAppsScript={() => setIsAppsScriptOpen(true)}
            onCreateSheet={handleCreateSheet}
            hasSheet={!!googleSheet}
          />
        )}
      </main>

      {/* Mobile Navigation Bar */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Apps Script Code Modal */}
      <AppsScriptModal
        isOpen={isAppsScriptOpen}
        onClose={() => setIsAppsScriptOpen(false)}
        spreadsheetUrl={googleSheet?.spreadsheetUrl}
      />

      {/* Add / Edit Transaction Modal */}
      <TransactionModal
        isOpen={modalState.isOpen}
        type={modalState.type}
        editData={modalState.editData}
        onClose={closeModal}
        onSaveIncome={handleSaveIncome}
        onSaveExpense={handleSaveExpense}
        onSaveDebt={handleSaveDebt}
        onSaveSavings={handleSaveSavings}
      />
    </div>
  );
}
