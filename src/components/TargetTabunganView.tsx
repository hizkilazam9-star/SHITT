import React from 'react';
import { SavingsGoal } from '../types';
import { Target, Plus, Edit2, Trash2, CheckCircle, Clock, Sparkles } from 'lucide-react';

interface TargetTabunganViewProps {
  savings: SavingsGoal[];
  sisaUangBulanan: number;
  onAdd: () => void;
  onEdit: (goal: SavingsGoal) => void;
  onDelete: (id: string) => void;
}

export const TargetTabunganView: React.FC<TargetTabunganViewProps> = ({
  savings,
  sisaUangBulanan,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const totalTarget = savings.reduce((acc, curr) => acc + curr.nominalTarget, 0);
  const totalTerkumpul = savings.reduce((acc, curr) => acc + curr.terkumpul, 0);
  const overallPct = totalTarget > 0 ? Math.min(100, Math.round((totalTerkumpul / totalTarget) * 100)) : 0;

  const formatRp = (val: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 pb-20 md:pb-10">
      {/* Header Summary */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-indigo-700 font-semibold uppercase tracking-wider">
            <Target className="w-4 h-4" />
            Sheet Target Tabungan
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">Perencanaan Goals & Tabungan</h2>
          <p className="text-xs text-slate-500 mt-1">
            Pantau Dana Darurat, Renovasi Rumah, Beli Laptop, Liburan, dan tujuan impian lainnya
          </p>
        </div>

        <button
          onClick={onAdd}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors w-full md:w-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          Tambah Target Tabungan
        </button>
      </div>

      {/* Overall Progress Banner */}
      <div className="p-5 bg-gradient-to-r from-indigo-50 via-white to-white border border-indigo-100 rounded-2xl shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
          <div>
            <div className="text-xs font-semibold text-indigo-900">Total Pencapaian Seluruh Target</div>
            <div className="text-2xl font-bold text-slate-900 mt-0.5">
              {formatRp(totalTerkumpul)} <span className="text-sm font-normal text-slate-500">/ {formatRp(totalTarget)}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-indigo-600">{overallPct}%</span>
          </div>
        </div>

        <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${overallPct}%` }}
          />
        </div>
      </div>

      {/* Savings Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {savings.map((goal) => {
          const pct = goal.nominalTarget > 0 ? Math.min(100, Math.round((goal.terkumpul / goal.nominalTarget) * 100)) : 0;
          const sisaTarget = Math.max(0, goal.nominalTarget - goal.terkumpul);

          let estMonths = sisaUangBulanan > 0 && sisaTarget > 0 ? Math.ceil(sisaTarget / sisaUangBulanan) : 0;

          return (
            <div
              key={goal.id}
              className="p-5 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{goal.namaTarget}</h3>
                    <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" />
                      Target Selesai: <span className="text-slate-800 font-mono">{goal.targetTercapaiPada}</span>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${
                      goal.status === 'Tercapai' || pct >= 100
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                    }`}
                  >
                    {pct >= 100 ? 'Tercapai 🎉' : 'Dalam Proses'}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Terkumpul:</span>
                    <span className="font-bold text-slate-900">
                      {formatRp(goal.terkumpul)} / {formatRp(goal.nominalTarget)}
                    </span>
                  </div>

                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        pct >= 100 ? 'bg-emerald-600' : 'bg-indigo-600'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-right text-[11px] text-indigo-700 font-semibold">{pct}% Terpenuhi</div>
                </div>
              </div>

              {/* Estimate Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="text-slate-500 text-[11px]">
                  {pct >= 100 ? (
                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Target sudah terpenuhi!
                    </span>
                  ) : sisaUangBulanan > 0 ? (
                    <span>
                      Estimasi <strong className="text-slate-800">{estMonths} bulan</strong> lagi (kemampuan {formatRp(sisaUangBulanan)}/bln)
                    </span>
                  ) : (
                    <span>Estimasi belum dapat dihitung (sisa uang Rp 0)</span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onEdit(goal)}
                    className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-md hover:bg-slate-100 transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDelete(goal.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md hover:bg-slate-100 transition-colors"
                    title="Hapus"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
