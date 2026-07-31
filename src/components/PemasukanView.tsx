import React, { useState } from 'react';
import { Income, IncomeType } from '../types';
import { Wallet, Plus, Edit2, Trash2, Filter, ArrowUpRight, Search } from 'lucide-react';

interface PemasukanViewProps {
  incomes: Income[];
  onAdd: () => void;
  onEdit: (income: Income) => void;
  onDelete: (id: string) => void;
}

export const PemasukanView: React.FC<PemasukanViewProps> = ({
  incomes,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const [selectedJenis, setSelectedJenis] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredIncomes = incomes.filter((inc) => {
    const matchesJenis = selectedJenis === 'ALL' || inc.jenis === selectedJenis;
    const matchesSearch =
      inc.keterangan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.jenis.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesJenis && matchesSearch;
  });

  const totalNominal = filteredIncomes.reduce((acc, curr) => acc + curr.nominal, 0);

  const formatRp = (val: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  const jenisList: IncomeType[] = ['Gaji Tetap', 'Freelance', 'Bonus', 'THR', 'Lainnya'];

  return (
    <div className="space-y-6 pb-20 md:pb-10">
      {/* Header Summary Card */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold uppercase tracking-wider">
            <Wallet className="w-4 h-4" />
            Sheet Pemasukan
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">Kelola Arus Pemasukan</h2>
          <p className="text-xs text-slate-500 mt-1">
            Pencatatan gaji, bonus, freelance, dan penghasilan tambahan keluarga
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl text-right">
            <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Pemasukan</div>
            <div className="text-xl font-bold text-emerald-700">{formatRp(totalNominal)}</div>
          </div>
          <button
            onClick={onAdd}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Tambah Pemasukan
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 border border-slate-200 rounded-xl shadow-xs">
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari keterangan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedJenis('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              selectedJenis === 'ALL'
                ? 'bg-blue-600 text-white font-semibold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Semua ({incomes.length})
          </button>
          {jenisList.map((jenis) => (
            <button
              key={jenis}
              onClick={() => setSelectedJenis(jenis)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedJenis === jenis
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {jenis}
            </button>
          ))}
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase font-semibold">
                <th className="py-3.5 px-4">Tanggal</th>
                <th className="py-3.5 px-4">Keterangan</th>
                <th className="py-3.5 px-4">Jenis Pemasukan</th>
                <th className="py-3.5 px-4 text-right">Nominal (Rp)</th>
                <th className="py-3.5 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
              {filteredIncomes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    Belum ada data pemasukan ditemukan.
                  </td>
                </tr>
              ) : (
                filteredIncomes.map((inc) => (
                  <tr key={inc.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-500 font-mono">{inc.tanggal}</td>
                    <td className="py-3.5 px-4 font-medium text-slate-900">{inc.keterangan}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full font-semibold text-[11px]">
                        {inc.jenis}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-emerald-700 whitespace-nowrap">
                      + {formatRp(inc.nominal)}
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onEdit(inc)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 rounded-md hover:bg-slate-100 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(inc.id)}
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
