import React from 'react';
import { Calculator, Sparkles, TrendingUp, AlertCircle, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface SimulasiViewProps {
  totalPemasukan: number;
  totalPengeluaran: number;
  totalCicilan: number;
  sisaUang: number;
  topExpenseCategory?: string;
  lunasDateFormatted: string;
}

export const SimulasiView: React.FC<SimulasiViewProps> = ({
  totalPemasukan,
  totalPengeluaran,
  totalCicilan,
  sisaUang,
  topExpenseCategory,
  lunasDateFormatted,
}) => {
  const formatRp = (val: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  // Projection matrix
  const rates = [
    { label: '10% dari Pemasukan', monthly: totalPemasukan * 0.1 },
    { label: '20% dari Pemasukan', monthly: totalPemasukan * 0.2 },
    { label: '30% dari Pemasukan', monthly: totalPemasukan * 0.3 },
    { label: '100% Sisa Uang Bersih', monthly: Math.max(0, sisaUang) },
  ];

  const durations = [
    { label: '6 Bulan', multiplier: 6 },
    { label: '12 Bulan (1 Thn)', multiplier: 12 },
    { label: '24 Bulan (2 Thn)', multiplier: 24 },
    { label: '60 Bulan (5 Thn)', multiplier: 60 },
  ];

  // Recommendations logic
  const recommendedSavings = Math.max(totalPemasukan * 0.2, Math.max(0, sisaUang));

  return (
    <div className="space-y-6 pb-20 md:pb-10">
      {/* Header Summary */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-blue-700 font-semibold uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            Sheet Simulasi Keuangan
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">Simulasi & Proyeksi Tabungan Masa Depan</h2>
          <p className="text-xs text-slate-500 mt-1">
            Melihat pertumbuhan aset finansial keluarga dalam jangka pendek, menengah, hingga 5 tahun
          </p>
        </div>
      </div>

      {/* Smart Recommendations Box */}
      <div className="p-5 bg-white border border-blue-200 rounded-2xl space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-bold text-blue-900">
          <Sparkles className="w-5 h-5 text-blue-600" />
          Rekomendasi Finansial Otomatis untuk Anda
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">1. Alokasi Tabungan Ideal</div>
            <div className="text-xs font-bold text-emerald-800">
              Anda sebaiknya menabung {formatRp(recommendedSavings)} per bulan.
            </div>
            <div className="text-[11px] text-slate-500">
              Disarankan minimal 20% dari total pemasukan bulanan ({formatRp(totalPemasukan * 0.2)}).
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">2. Penghematan Kategori</div>
            <div className="text-xs font-bold text-amber-800">
              {topExpenseCategory
                ? `Kurangi pengeluaran kategori "${topExpenseCategory}".`
                : 'Pertahankan efisiensi pengeluaran harian.'}
            </div>
            <div className="text-[11px] text-slate-500">
              Pos pengeluaran terbesar dapat dihemat untuk dialokasikan ke dana darurat.
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">3. Proyeksi Bebas Hutang</div>
            <div className="text-xs font-bold text-blue-800">
              Hutang diperkirakan lunas pada {lunasDateFormatted}.
            </div>
            <div className="text-[11px] text-slate-500">
              Setelah hutang lunas, alokasikan {formatRp(totalCicilan)} cicilan langsung ke investasi.
            </div>
          </div>
        </div>
      </div>

      {/* Projection Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            Matriks Proyeksi Pertumbuhan Tabungan
          </h3>
          <span className="text-xs text-slate-500">Berdasarkan Pemasukan {formatRp(totalPemasukan)}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase font-semibold">
                <th className="py-3.5 px-4">Skenario Tabungan</th>
                <th className="py-3.5 px-4 text-right">Nominal / Bln</th>
                {durations.map((d) => (
                  <th key={d.label} className="py-3.5 px-4 text-right">
                    {d.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
              {rates.map((r, idx) => (
                <tr key={r.label} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    {r.label}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-bold text-blue-700">
                    {formatRp(r.monthly)}
                  </td>
                  {durations.map((d) => (
                    <td key={d.label} className="py-3.5 px-4 text-right font-bold text-emerald-700 whitespace-nowrap">
                      {formatRp(r.monthly * d.multiplier)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
