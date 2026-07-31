import React, { useState } from 'react';
import { Expense, ExpenseCategory } from '../types';
import { Receipt, Plus, Edit2, Trash2, Search, Filter, AlertTriangle, TrendingDown } from 'lucide-react';

interface PengeluaranViewProps {
  expenses: Expense[];
  totalPemasukan: number;
  onAdd: () => void;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export const categoriesList: ExpenseCategory[] = [
  'Makanan',
  'Transportasi',
  'Pulsa & Internet',
  'Listrik',
  'Air',
  'BPJS',
  'Pendidikan',
  'Hiburan',
  'Keperluan Rumah',
  'Perawatan Kendaraan',
  'Lainnya',
];

export const PengeluaranView: React.FC<PengeluaranViewProps> = ({
  expenses,
  totalPemasukan,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredExpenses = expenses.filter((exp) => {
    const matchesCategory = selectedCategory === 'ALL' || exp.kategori === selectedCategory;
    const matchesSearch =
      exp.keterangan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.kategori.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPengeluaranNominal = expenses.reduce((acc, curr) => acc + curr.nominal, 0);
  const isOver80Percent = totalPemasukan > 0 && totalPengeluaranNominal / totalPemasukan > 0.8;

  const formatRp = (val: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 pb-20 md:pb-10">
      {/* 80% Warning Notification Banner */}
      {isOver80Percent && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-900 shadow-xs">
          <AlertTriangle className="w-6 h-6 shrink-0 text-red-600" />
          <div className="text-xs">
            <strong className="text-sm font-bold block text-red-950">
              ⚠️ Peringatan Pengeluaran Tinggi ({Math.round((totalPengeluaranNominal / totalPemasukan) * 100)}%)
            </strong>
            Total pengeluaran bulan ini ({formatRp(totalPengeluaranNominal)}) telah melebihi 80% dari total pemasukan (
            {formatRp(totalPemasukan)}). Harap evaluasi pengeluaran non-esensial!
          </div>
        </div>
      )}

      {/* Header Summary */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-rose-700 font-semibold uppercase tracking-wider">
            <Receipt className="w-4 h-4" />
            Sheet Pengeluaran
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">Catatan Pengeluaran Rutin</h2>
          <p className="text-xs text-slate-500 mt-1">
            Mencatat seluruh kebutuhan rumah tangga, tagihan bulanan, dan pengeluaran harian
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="px-4 py-2 bg-rose-50 border border-rose-200 rounded-xl text-right">
            <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Pengeluaran</div>
            <div className="text-xl font-bold text-rose-700">{formatRp(totalPengeluaranNominal)}</div>
          </div>
          <button
            onClick={onAdd}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Tambah Pengeluaran
          </button>
        </div>
      </div>

      {/* Search & Category Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 border border-slate-200 rounded-xl shadow-xs">
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari keterangan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-rose-600 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              selectedCategory === 'ALL'
                ? 'bg-rose-600 text-white font-semibold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Semua ({expenses.length})
          </button>
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase font-semibold">
                <th className="py-3.5 px-4">Tanggal</th>
                <th className="py-3.5 px-4">Kategori</th>
                <th className="py-3.5 px-4">Keterangan</th>
                <th className="py-3.5 px-4 text-right">Nominal (Rp)</th>
                <th className="py-3.5 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    Tidak ada transaksi pengeluaran sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-500 font-mono">{exp.tanggal}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 bg-rose-50 text-rose-800 border border-rose-200 rounded-full font-semibold text-[11px]">
                        {exp.kategori}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-900">{exp.keterangan}</td>
                    <td className="py-3.5 px-4 text-right font-bold text-rose-700 whitespace-nowrap">
                      - {formatRp(exp.nominal)}
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onEdit(exp)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md hover:bg-slate-100 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(exp.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md hover:bg-slate-100 transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
