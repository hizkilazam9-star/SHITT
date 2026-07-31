import React, { useState, useEffect } from 'react';
import {
  Income,
  Expense,
  Debt,
  SavingsGoal,
  IncomeType,
  ExpenseCategory,
  DebtStatus
} from '../types';
import { categoriesList } from './PengeluaranView';
import { X, Plus, Save, Wallet, Receipt, CreditCard, Target } from 'lucide-react';

interface TransactionModalProps {
  isOpen: boolean;
  type: 'income' | 'expense' | 'debt' | 'savings' | null;
  editData?: Income | Expense | Debt | SavingsGoal | null;
  onClose: () => void;
  onSaveIncome: (income: Omit<Income, 'id'>, id?: string) => void;
  onSaveExpense: (expense: Omit<Expense, 'id'>, id?: string) => void;
  onSaveDebt: (debt: Omit<Debt, 'id'>, id?: string) => void;
  onSaveSavings: (savings: Omit<SavingsGoal, 'id'>, id?: string) => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({
  isOpen,
  type,
  editData,
  onClose,
  onSaveIncome,
  onSaveExpense,
  onSaveDebt,
  onSaveSavings,
}) => {
  if (!isOpen || !type) return null;

  const todayStr = new Date().toISOString().split('T')[0];

  // Income States
  const [incTanggal, setIncTanggal] = useState(todayStr);
  const [incKeterangan, setIncKeterangan] = useState('');
  const [incJenis, setIncJenis] = useState<IncomeType>('Gaji Tetap');
  const [incNominal, setIncNominal] = useState('');

  // Expense States
  const [expTanggal, setExpTanggal] = useState(todayStr);
  const [expKategori, setExpKategori] = useState<ExpenseCategory>('Makanan');
  const [expKeterangan, setExpKeterangan] = useState('');
  const [expNominal, setExpNominal] = useState('');

  // Debt States
  const [debtNama, setDebtNama] = useState('');
  const [debtTotal, setDebtTotal] = useState('');
  const [debtCicilan, setDebtCicilan] = useState('');
  const [debtMulai, setDebtMulai] = useState(todayStr);
  const [debtSisaBulan, setDebtSisaBulan] = useState('');
  const [debtStatus, setDebtStatus] = useState<DebtStatus>('Aktif');

  // Savings States
  const [savNama, setSavNama] = useState('');
  const [savTarget, setSavTarget] = useState('');
  const [savTerkumpul, setSavTerkumpul] = useState('');
  const [savTercapaiPada, setSavTercapaiPada] = useState('2026-12-31');

  useEffect(() => {
    if (editData) {
      if (type === 'income') {
        const d = editData as Income;
        setIncTanggal(d.tanggal);
        setIncKeterangan(d.keterangan);
        setIncJenis(d.jenis);
        setIncNominal(d.nominal.toString());
      } else if (type === 'expense') {
        const d = editData as Expense;
        setExpTanggal(d.tanggal);
        setExpKategori(d.kategori);
        setExpKeterangan(d.keterangan);
        setExpNominal(d.nominal.toString());
      } else if (type === 'debt') {
        const d = editData as Debt;
        setDebtNama(d.namaHutang);
        setDebtTotal(d.totalHutang.toString());
        setDebtCicilan(d.cicilanPerBulan.toString());
        setDebtMulai(d.tanggalMulai);
        setDebtSisaBulan(d.sisaBulan.toString());
        setDebtStatus(d.status);
      } else if (type === 'savings') {
        const d = editData as SavingsGoal;
        setSavNama(d.namaTarget);
        setSavTarget(d.nominalTarget.toString());
        setSavTerkumpul(d.terkumpul.toString());
        setSavTercapaiPada(d.targetTercapaiPada);
      }
    } else {
      // Reset forms
      setIncTanggal(todayStr);
      setIncKeterangan('');
      setIncJenis('Gaji Tetap');
      setIncNominal('');

      setExpTanggal(todayStr);
      setExpKategori('Makanan');
      setExpKeterangan('');
      setExpNominal('');

      setDebtNama('');
      setDebtTotal('');
      setDebtCicilan('');
      setDebtMulai(todayStr);
      setDebtSisaBulan('');
      setDebtStatus('Aktif');

      setSavNama('');
      setSavTarget('');
      setSavTerkumpul('');
      setSavTercapaiPada('2026-12-31');
    }
  }, [editData, type, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (type === 'income') {
      onSaveIncome(
        {
          tanggal: incTanggal,
          keterangan: incKeterangan,
          jenis: incJenis,
          nominal: parseFloat(incNominal) || 0,
        },
        editData?.id
      );
    } else if (type === 'expense') {
      onSaveExpense(
        {
          tanggal: expTanggal,
          kategori: expKategori,
          keterangan: expKeterangan,
          nominal: parseFloat(expNominal) || 0,
        },
        editData?.id
      );
    } else if (type === 'debt') {
      const sisa = parseInt(debtSisaBulan) || 0;
      let st: DebtStatus = 'Aktif';
      if (sisa === 0) st = 'Lunas';
      else if (sisa <= 2) st = 'Hampir Lunas';

      onSaveDebt(
        {
          namaHutang: debtNama,
          totalHutang: parseFloat(debtTotal) || 0,
          cicilanPerBulan: parseFloat(debtCicilan) || 0,
          tanggalMulai: debtMulai,
          sisaBulan: sisa,
          status: st,
        },
        editData?.id
      );
    } else if (type === 'savings') {
      const nomTgt = parseFloat(savTarget) || 0;
      const nomKump = parseFloat(savTerkumpul) || 0;
      onSaveSavings(
        {
          namaTarget: savNama,
          nominalTarget: nomTgt,
          terkumpul: nomKump,
          targetTercapaiPada: savTercapaiPada,
          status: nomKump >= nomTgt ? 'Tercapai' : 'Dalam Proses',
        },
        editData?.id
      );
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-5 shadow-xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            {type === 'income' && <Wallet className="w-5 h-5 text-emerald-600" />}
            {type === 'expense' && <Receipt className="w-5 h-5 text-rose-600" />}
            {type === 'debt' && <CreditCard className="w-5 h-5 text-amber-600" />}
            {type === 'savings' && <Target className="w-5 h-5 text-indigo-600" />}
            <h3 className="text-base font-bold text-slate-900">
              {editData ? 'Edit Data' : 'Tambah Baru'}{' '}
              {type === 'income' && 'Pemasukan'}
              {type === 'expense' && 'Pengeluaran'}
              {type === 'debt' && 'Hutang / Cicilan'}
              {type === 'savings' && 'Target Tabungan'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* INCOME FORM */}
          {type === 'income' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal</label>
                <input
                  type="date"
                  required
                  value={incTanggal}
                  onChange={(e) => setIncTanggal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Keterangan</label>
                <input
                  type="text"
                  required
                  placeholder="Gaji Bulanan / Project A"
                  value={incKeterangan}
                  onChange={(e) => setIncKeterangan(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Pemasukan</label>
                <select
                  value={incJenis}
                  onChange={(e) => setIncJenis(e.target.value as IncomeType)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                >
                  <option value="Gaji Tetap">Gaji Tetap</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Bonus">Bonus</option>
                  <option value="THR">THR</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nominal (Rp)</label>
                <input
                  type="number"
                  required
                  placeholder="8500000"
                  value={incNominal}
                  onChange={(e) => setIncNominal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
            </>
          )}

          {/* EXPENSE FORM */}
          {type === 'expense' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal</label>
                <input
                  type="date"
                  required
                  value={expTanggal}
                  onChange={(e) => setExpTanggal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-rose-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori</label>
                <select
                  value={expKategori}
                  onChange={(e) => setExpKategori(e.target.value as ExpenseCategory)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-rose-600 focus:bg-white"
                >
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Keterangan</label>
                <input
                  type="text"
                  required
                  placeholder="Belanja Supermarket / Token PLN"
                  value={expKeterangan}
                  onChange={(e) => setExpKeterangan(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-rose-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nominal (Rp)</label>
                <input
                  type="number"
                  required
                  placeholder="350000"
                  value={expNominal}
                  onChange={(e) => setExpNominal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-rose-600 focus:bg-white"
                />
              </div>
            </>
          )}

          {/* DEBT FORM */}
          {type === 'debt' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Hutang / Pinjaman</label>
                <input
                  type="text"
                  required
                  placeholder="Cicilan Motor / KPR Rumah"
                  value={debtNama}
                  onChange={(e) => setDebtNama(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Total Hutang (Rp)</label>
                  <input
                    type="number"
                    required
                    placeholder="18000000"
                    value={debtTotal}
                    onChange={(e) => setDebtTotal(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Cicilan / Bln (Rp)</label>
                  <input
                    type="number"
                    required
                    placeholder="750000"
                    value={debtCicilan}
                    onChange={(e) => setDebtCicilan(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    required
                    value={debtMulai}
                    onChange={(e) => setDebtMulai(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Sisa Tenor (Bulan)</label>
                  <input
                    type="number"
                    required
                    placeholder="12"
                    value={debtSisaBulan}
                    onChange={(e) => setDebtSisaBulan(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>
              </div>
            </>
          )}

          {/* SAVINGS FORM */}
          {type === 'savings' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Target Tabungan</label>
                <input
                  type="text"
                  required
                  placeholder="Dana Darurat / Beli Laptop"
                  value={savNama}
                  onChange={(e) => setSavNama(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nominal Target (Rp)</label>
                  <input
                    type="number"
                    required
                    placeholder="15000000"
                    value={savTarget}
                    onChange={(e) => setSavTarget(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Terkumpul (Rp)</label>
                  <input
                    type="number"
                    required
                    placeholder="5000000"
                    value={savTerkumpul}
                    onChange={(e) => setSavTerkumpul(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Target Tercapai Pada</label>
                <input
                  type="date"
                  required
                  value={savTercapaiPada}
                  onChange={(e) => setSavTercapaiPada(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white"
                />
              </div>
            </>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-medium transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className={`px-5 py-2 rounded-xl text-xs font-bold text-white shadow-xs transition-colors flex items-center gap-1.5 ${
                type === 'income'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : type === 'expense'
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : type === 'debt'
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
