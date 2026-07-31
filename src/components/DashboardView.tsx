import React from 'react';
import {
  Income,
  Expense,
  Debt,
  SavingsGoal,
  UserConfig,
  FinancialStatus
} from '../types';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Wallet,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Target,
  Calendar,
  Clock,
  PieChart as PieIcon,
  BarChart2,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface DashboardViewProps {
  incomes: Income[];
  expenses: Expense[];
  debts: Debt[];
  savings: SavingsGoal[];
  config: UserConfig;
  onOpenModal: (type: 'income' | 'expense' | 'debt' | 'savings') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  incomes,
  expenses,
  debts,
  savings,
  config,
  onOpenModal,
}) => {
  // Calculations
  const totalPemasukan = incomes.reduce((acc, curr) => acc + curr.nominal, 0);
  const gajiAktual = incomes
    .filter((inc) => inc.jenis === 'Gaji Tetap')
    .reduce((acc, curr) => acc + curr.nominal, 0);

  const totalPengeluaran = expenses.reduce((acc, curr) => acc + curr.nominal, 0);
  const totalCicilan = debts
    .filter((d) => d.status !== 'Lunas')
    .reduce((acc, curr) => acc + curr.cicilanPerBulan, 0);

  const totalHutangTersisa = debts
    .filter((d) => d.status !== 'Lunas')
    .reduce((acc, curr) => acc + curr.totalHutang, 0);

  const sisaUang = totalPemasukan - totalPengeluaran - totalCicilan;

  const totalTabunganTerkumpul = savings.reduce((acc, curr) => acc + curr.terkumpul, 0);
  const persentaseTabungan = totalPemasukan > 0 ? (totalTabunganTerkumpul / totalPemasukan) * 100 : 0;

  // Financial Status logic
  // "AMAN" jika sisa uang > 30% dari pemasukan.
  // "WASPADA" jika pengeluaran + cicilan mencapai 70% pemasukan.
  // "BAHAYA" jika pengeluaran + cicilan melebihi pemasukan.
  let financialStatus: FinancialStatus = 'AMAN';
  const totalBeban = totalPengeluaran + totalCicilan;

  if (totalBeban > totalPemasukan && totalPemasukan > 0) {
    financialStatus = 'BAHAYA';
  } else if (totalPemasukan > 0 && totalBeban / totalPemasukan >= 0.7) {
    financialStatus = 'WASPADA';
  } else if (totalPemasukan > 0 && sisaUang / totalPemasukan > 0.3) {
    financialStatus = 'AMAN';
  }

  // Debt Payoff Date Estimation
  const maxSisaBulan = debts.length > 0 ? Math.max(...debts.map((d) => d.sisaBulan)) : 0;
  const lunasDate = new Date();
  lunasDate.setMonth(lunasDate.getMonth() + maxSisaBulan);
  const lunasFormatted = maxSisaBulan > 0
    ? lunasDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    : 'Bebas Hutang';

  // Category breakdown
  const categoryMap: { [key: string]: number } = {};
  expenses.forEach((e) => {
    categoryMap[e.kategori] = (categoryMap[e.kategori] || 0) + e.nominal;
  });
  const categoryData = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]);

  // Tagihan Minggu Ini (Due within 7 days or next week)
  const activeDebts = debts.filter((d) => d.status !== 'Lunas');

  const formatRp = (val: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 pb-20 md:pb-10">
      {/* Financial Status Banner */}
      <div
        className={`p-5 rounded-2xl border shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all ${
          financialStatus === 'AMAN'
            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
            : financialStatus === 'WASPADA'
            ? 'bg-amber-50/80 border-amber-200 text-amber-950'
            : 'bg-rose-50/80 border-rose-200 text-rose-950'
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
              financialStatus === 'AMAN'
                ? 'bg-emerald-600 text-white shadow-sm'
                : financialStatus === 'WASPADA'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-rose-600 text-white shadow-sm'
            }`}
          >
            {financialStatus === 'AMAN' && <ShieldCheck className="w-6 h-6" />}
            {financialStatus === 'WASPADA' && <AlertTriangle className="w-6 h-6" />}
            {financialStatus === 'BAHAYA' && <ShieldAlert className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Kondisi Finansial Bulan Ini
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                  financialStatus === 'AMAN'
                    ? 'bg-[#D1FAE5] text-[#065F46]'
                    : financialStatus === 'WASPADA'
                    ? 'bg-[#FEF3C7] text-[#92400E]'
                    : 'bg-[#FEE2E2] text-[#991B1B]'
                }`}
              >
                STATUS {financialStatus}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">
              {financialStatus === 'AMAN' && 'Keuangan Anda dalam zona aman dan sehat!'}
              {financialStatus === 'WASPADA' && 'Waspada: Pengeluaran & cicilan mendekati batas 70%!'}
              {financialStatus === 'BAHAYA' && 'Peringatan Bahaya: Pengeluaran melebihi total pemasukan!'}
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl">
              {financialStatus === 'AMAN' &&
                `Sisa uang Anda ${formatRp(sisaUang)} (>30% dari pemasukan). Pertahankan dan tingkatkan alokasi ke tabungan & investasi.`}
              {financialStatus === 'WASPADA' &&
                `Total beban (pengeluaran ${formatRp(totalPengeluaran)} + cicilan ${formatRp(totalCicilan)}) telah mencapai 70%+ pemasukan. Pertimbangkan rem pengeluaran sekunder.`}
              {financialStatus === 'BAHAYA' &&
                `Defisit anggaran! Pengeluaran + cicilan (${formatRp(totalBeban)}) melebihi pemasukan (${formatRp(totalPemasukan)}). Segera tinjau ulang pos belanja.`}
            </p>
          </div>
        </div>

        {/* Quick Add Actions */}
        <div className="flex items-center gap-2 w-full md:w-auto shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-200">
          <button
            onClick={() => onOpenModal('income')}
            className="flex-1 md:flex-initial px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            + Pemasukan
          </button>
          <button
            onClick={() => onOpenModal('expense')}
            className="flex-1 md:flex-initial px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
          >
            <TrendingDown className="w-3.5 h-3.5" />
            + Pengeluaran
          </button>
        </div>
      </div>

      {/* Grid KPI Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Gaji Bulanan */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Gaji Bulanan</span>
            <Wallet className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-3">
            <div className="text-lg sm:text-xl font-bold text-slate-900">{formatRp(config.gajiBulanan)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Gaji Aktual: <span className="text-emerald-600 font-semibold">{formatRp(gajiAktual)}</span>
            </div>
          </div>
        </div>

        {/* Total Pemasukan */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Total Pemasukan</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-3">
            <div className="text-lg sm:text-xl font-bold text-emerald-600">{formatRp(totalPemasukan)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
              <span className="text-slate-700 font-semibold">{incomes.length} transaksi</span> bulan ini
            </div>
          </div>
        </div>

        {/* Total Pengeluaran */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Total Pengeluaran</span>
            <TrendingDown className="w-4 h-4 text-rose-600" />
          </div>
          <div className="mt-3">
            <div className="text-lg sm:text-xl font-bold text-rose-600">{formatRp(totalPengeluaran)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {expenses.length} transaksi rutin
            </div>
          </div>
        </div>

        {/* Total Cicilan Bulanan */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Cicilan Bulan Ini</span>
            <CreditCard className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-3">
            <div className="text-lg sm:text-xl font-bold text-amber-600">{formatRp(totalCicilan)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Hutang Tersisa: <span className="text-slate-800 font-semibold">{formatRp(totalHutangTersisa)}</span>
            </div>
          </div>
        </div>

        {/* Sisa Uang Bulan Ini */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Sisa Uang Bersih</span>
            <DollarSign className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-3">
            <div
              className={`text-lg sm:text-xl font-bold ${
                sisaUang >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {formatRp(sisaUang)}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {totalPemasukan > 0
                ? `${((sisaUang / totalPemasukan) * 100).toFixed(1)}% dari Pemasukan`
                : '0%'}
            </div>
          </div>
        </div>

        {/* Target Tabungan per Bulan */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Target Tabungan / Bln</span>
            <Target className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="mt-3">
            <div className="text-lg sm:text-xl font-bold text-indigo-600">{formatRp(config.targetTabunganPerBulan)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Terkumpul: <span className="text-indigo-800 font-semibold">{formatRp(totalTabunganTerkumpul)}</span>
            </div>
          </div>
        </div>

        {/* Persentase Tabungan */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Rasio Tabungan</span>
            <PieIcon className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-3">
            <div className="text-lg sm:text-xl font-bold text-teal-700">
              {persentaseTabungan.toFixed(1)}%
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Target Ideal minimal 20%
            </div>
          </div>
        </div>

        {/* Prediksi Tanggal Lunas Hutang */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
            <span>Estimasi Lunas Hutang</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-3">
            <div className="text-base sm:text-lg font-bold text-amber-700 truncate">
              {lunasFormatted}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Sisa Tenor Terlama: <span className="text-slate-800 font-semibold">{maxSisaBulan} Bulan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Visual Section: Progress Bar Tabungan + Widget Tagihan Minggu Ini */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Bar Target Tabungan */}
        <div className="lg:col-span-2 bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-600" />
                Progress Target Tabungan
              </h3>
              <p className="text-xs text-slate-500">Pencapaian akumulasi seluruh target tabungan keluarga</p>
            </div>
            <button
              onClick={() => onOpenModal('savings')}
              className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-lg text-xs font-semibold transition-colors"
            >
              + Target Baru
            </button>
          </div>

          <div className="space-y-4">
            {savings.map((sav) => {
              const pct = sav.nominalTarget > 0 ? Math.min(100, Math.round((sav.terkumpul / sav.nominalTarget) * 100)) : 0;
              return (
                <div key={sav.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800 mb-1.5">
                    <span className="flex items-center gap-2">
                      {sav.namaTarget}
                      {sav.status === 'Tercapai' && (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] rounded-full border border-emerald-200 font-bold">
                          Tercapai 🎉
                        </span>
                      )}
                    </span>
                    <span className="text-slate-500">
                      <strong className="text-slate-900">{formatRp(sav.terkumpul)}</strong> / {formatRp(sav.nominalTarget)} ({pct}%)
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        pct >= 100
                          ? 'bg-emerald-600'
                          : 'bg-blue-600'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Widget Tagihan Minggu Ini */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-600" />
                Tagihan Minggu Ini
              </h3>
              <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 text-xs font-bold rounded-full border border-amber-200">
                {activeDebts.length} Tagihan
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">Pengingat cicilan yang harus dibayar bulan ini</p>

            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {activeDebts.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs">Tidak ada tagihan cicilan aktif saat ini.</div>
              ) : (
                activeDebts.map((d) => (
                  <div
                    key={d.id}
                    className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900">{d.namaHutang}</div>
                      <div className="text-[11px] text-amber-800 font-semibold">
                        {formatRp(d.cicilanPerBulan)} / bulan
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 bg-amber-100 text-amber-900 rounded-md border border-amber-200">
                        Sisa {d.sisaBulan} Bln
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>Total Cicilan Rutin:</span>
            <span className="font-bold text-amber-700">{formatRp(totalCicilan)}</span>
          </div>
        </div>
      </div>

      {/* Charts Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Grafik Pengeluaran per Kategori */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
            <PieIcon className="w-5 h-5 text-rose-600" />
            Pengeluaran per Kategori
          </h3>
          <div className="space-y-3">
            {categoryData.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">Belum ada transaksi pengeluaran.</div>
            ) : (
              categoryData.map(([kat, amount]) => {
                const pct = totalPengeluaran > 0 ? Math.round((amount / totalPengeluaran) * 100) : 0;
                return (
                  <div key={kat} className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-700">
                      <span className="font-semibold">{kat}</span>
                      <span className="text-slate-500 font-semibold">
                        {formatRp(amount)} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-rose-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Visual Bar Pemasukan vs Pengeluaran & Cicilan */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
              <BarChart2 className="w-5 h-5 text-blue-600" />
              Arus Kas: Pemasukan vs Beban
            </h3>

            <div className="space-y-5">
              {/* Pemasukan Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-emerald-700">Total Pemasukan</span>
                  <span className="font-bold text-slate-900">{formatRp(totalPemasukan)}</span>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '100%' }} />
                </div>
              </div>

              {/* Pengeluaran Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-rose-700">Pengeluaran Rutin</span>
                  <span className="font-bold text-slate-900">
                    {formatRp(totalPengeluaran)} ({totalPemasukan > 0 ? Math.round((totalPengeluaran / totalPemasukan) * 100) : 0}%)
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                  <div
                    className="bg-rose-500 h-full rounded-full"
                    style={{
                      width: `${totalPemasukan > 0 ? Math.min(100, (totalPengeluaran / totalPemasukan) * 100) : 0}%`,
                    }}
                  />
                </div>
              </div>

              {/* Cicilan Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-amber-700">Cicilan Hutang</span>
                  <span className="font-bold text-slate-900">
                    {formatRp(totalCicilan)} ({totalPemasukan > 0 ? Math.round((totalCicilan / totalPemasukan) * 100) : 0}%)
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-500 h-full rounded-full"
                    style={{
                      width: `${totalPemasukan > 0 ? Math.min(100, (totalCicilan / totalPemasukan) * 100) : 0}%`,
                    }}
                  />
                </div>
              </div>

              {/* Sisa Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-blue-700">Sisa Bersih Tabungan</span>
                  <span className="font-bold text-slate-900">
                    {formatRp(sisaUang)} ({totalPemasukan > 0 ? Math.round((sisaUang / totalPemasukan) * 100) : 0}%)
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${sisaUang >= 0 ? 'bg-blue-600' : 'bg-rose-600'}`}
                    style={{
                      width: `${totalPemasukan > 0 ? Math.max(0, Math.min(100, (sisaUang / totalPemasukan) * 100)) : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 text-center">
            💡 Formula otomatis terhubung dengan Google Sheets
          </div>
        </div>
      </div>
    </div>
  );
};
