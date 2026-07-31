import React, { useState } from 'react';
import { Debt, DebtStatus } from '../types';
import { CreditCard, Plus, Edit2, Trash2, Clock, AlertCircle, CheckCircle2, Bell, Filter } from 'lucide-react';

interface HutangViewProps {
  debts: Debt[];
  onAdd: () => void;
  onEdit: (debt: Debt) => void;
  onDelete: (id: string) => void;
}

export const HutangView: React.FC<HutangViewProps> = ({
  debts,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredDebts = debts.filter((d) => {
    if (statusFilter === 'ALL') return true;
    return d.status === statusFilter;
  });

  const totalHutangAktif = debts
    .filter((d) => d.status !== 'Lunas')
    .reduce((acc, curr) => acc + curr.totalHutang, 0);

  const totalCicilanPerBulan = debts
    .filter((d) => d.status !== 'Lunas')
    .reduce((acc, curr) => acc + curr.cicilanPerBulan, 0);

  const maxSisaBulan = debts.length > 0 ? Math.max(...debts.map((d) => d.sisaBulan)) : 0;
  const lunasDate = new Date();
  lunasDate.setMonth(lunasDate.getMonth() + maxSisaBulan);
  const lunasFormatted = maxSisaBulan > 0
    ? lunasDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    : 'Bebas Hutang';

  const formatRp = (val: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 pb-20 md:pb-10">
      {/* Header Summary */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-700 font-semibold uppercase tracking-wider">
            <CreditCard className="w-4 h-4" />
            Sheet Hutang & Cicilan
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">Manajemen Hutang & Pinjaman</h2>
          <p className="text-xs text-slate-500 mt-1">
            Monitoring total hutang tersisa, cicilan bulanan, dan jadwal perkiraan pelunasan
          </p>
        </div>

        <button
          onClick={onAdd}
          className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors w-full md:w-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          Tambah Data Hutang
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <div className="text-xs text-slate-500 font-semibold uppercase">Total Hutang Aktif</div>
          <div className="text-xl font-bold text-rose-700 mt-1">{formatRp(totalHutangAktif)}</div>
          <div className="text-[11px] text-slate-500 mt-1">Sisa beban seluruh kredit & pinjaman</div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <div className="text-xs text-slate-500 font-semibold uppercase">Total Cicilan per Bulan</div>
          <div className="text-xl font-bold text-amber-700 mt-1">{formatRp(totalCicilanPerBulan)}</div>
          <div className="text-[11px] text-slate-500 mt-1">Kewajiban pembayaran rutin bulanan</div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <div className="text-xs text-slate-500 font-semibold uppercase">Prediksi Lunas Seluruhnya</div>
          <div className="text-xl font-bold text-emerald-700 mt-1">{lunasFormatted}</div>
          <div className="text-[11px] text-slate-500 mt-1">Estimasi {maxSisaBulan} bulan ke depan</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-3 bg-white p-3 border border-slate-200 rounded-xl shadow-xs">
        <div className="flex items-center gap-1.5">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-medium text-slate-700">Filter Status:</span>
        </div>

        <div className="flex items-center gap-1.5">
          {['ALL', 'Aktif', 'Hampir Lunas', 'Lunas'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === st
                  ? 'bg-amber-600 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st === 'ALL' ? `Semua (${debts.length})` : st}
            </button>
          ))}
        </div>
      </div>

      {/* Debt Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase font-semibold">
                <th className="py-3.5 px-4">Nama Hutang</th>
                <th className="py-3.5 px-4 text-right">Total Hutang</th>
                <th className="py-3.5 px-4 text-right">Cicilan/Bulan</th>
                <th className="py-3.5 px-4">Tanggal Mulai</th>
                <th className="py-3.5 px-4 text-center">Sisa Bulan</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
              {filteredDebts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Tidak ada data hutang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredDebts.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2">
                      {d.namaHutang}
                      {d.sisaBulan <= 2 && d.status !== 'Lunas' && (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-bold rounded flex items-center gap-1 border border-amber-200">
                          <Bell className="w-3 h-3" /> H-3 Reminder
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right font-medium text-rose-700 whitespace-nowrap">
                      {formatRp(d.totalHutang)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-amber-800 whitespace-nowrap">
                      {formatRp(d.cicilanPerBulan)}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 font-mono whitespace-nowrap">{d.tanggalMulai}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-slate-900">{d.sisaBulan} Bln</td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold text-[11px] border ${
                          d.status === 'Lunas'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : d.status === 'Hampir Lunas'
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : 'bg-rose-50 text-rose-800 border-rose-200'
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onEdit(d)}
                          className="p-1.5 text-slate-400 hover:text-amber-700 rounded-md hover:bg-slate-100 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(d.id)}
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
