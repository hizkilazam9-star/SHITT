import React from 'react';
import { BookOpen, ShieldCheck, CheckCircle2, FileSpreadsheet, Code2, PlusCircle, ArrowRight, HelpCircle } from 'lucide-react';

interface PetunjukViewProps {
  onOpenAppsScript: () => void;
  onCreateSheet: () => void;
  hasSheet: boolean;
}

export const PetunjukView: React.FC<PetunjukViewProps> = ({
  onOpenAppsScript,
  onCreateSheet,
  hasSheet,
}) => {
  return (
    <div className="space-y-6 pb-20 md:pb-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs">
        <div className="flex items-center gap-2 text-xs text-blue-700 font-semibold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          Petunjuk Penggunaan & Panduan
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mt-1">Panduan Penggunaan Aplikasi Finansial</h2>
        <p className="text-xs text-slate-500 mt-1">
          Panduan langkah demi langkah untuk memaksimalkan penggunaan aplikasi dan Google Sheets
        </p>
      </div>

      {/* Quick Integration Banner */}
      <div className="p-5 bg-gradient-to-r from-emerald-50 via-white to-white border border-emerald-200 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            Integrasi Langsung dengan Google Sheets
          </h3>
          <p className="text-xs text-slate-600 mt-1">
            Tekan tombol "Buat Google Sheet" untuk otomatis membuat spreadsheet 7 sheet di Google Drive Anda.
          </p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          {!hasSheet && (
            <button
              onClick={onCreateSheet}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
            >
              + Buat Google Sheet
            </button>
          )}
          <button
            onClick={onOpenAppsScript}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Code2 className="w-4 h-4" />
            Kode Apps Script
          </button>
        </div>
      </div>

      {/* Structured Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Item 1 */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
            <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-bold">
              1
            </span>
            Cara Menambahkan & Mengelola Transaksi
          </div>
          <ul className="text-xs text-slate-600 space-y-2 leading-relaxed list-disc list-inside">
            <li>
              <strong>Pemasukan:</strong> Pilih tab <span className="text-emerald-700 font-semibold">Pemasukan</span> → Tekan tombol "+ Tambah Pemasukan" → Isi tanggal, jenis (Gaji/Freelance/Bonus/THR), dan nominal.
            </li>
            <li>
              <strong>Pengeluaran:</strong> Pilih tab <span className="text-rose-700 font-semibold">Pengeluaran</span> → Tekan tombol "+ Tambah Pengeluaran" → Pilih kategori (Makanan, Listrik, BPJS, dll).
            </li>
            <li>
              <strong>Hutang / Cicilan:</strong> Pilih tab <span className="text-amber-800 font-semibold">Hutang</span> → Isi nama hutang, cicilan/bulan, dan sisa tenor bulan.
            </li>
            <li>
              <strong>Hapus / Edit Data:</strong> Tekan ikon pensil (edit) atau tong sampah (hapus) di setiap baris tabel.
            </li>
          </ul>
        </div>

        {/* Item 2 */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-blue-900">
            <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">
              2
            </span>
            Cara Membaca Dashboard & Status
          </div>
          <ul className="text-xs text-slate-600 space-y-2 leading-relaxed list-disc list-inside">
            <li>
              <strong className="text-emerald-700">STATUS AMAN:</strong> Sisa uang bulan ini &gt; 30% dari total pemasukan. Kondisi sangat sehat.
            </li>
            <li>
              <strong className="text-amber-800">STATUS WASPADA:</strong> Pengeluaran + cicilan mencapai 70% atau lebih dari total pemasukan.
            </li>
            <li>
              <strong className="text-rose-700">STATUS BAHAYA:</strong> Total pengeluaran + cicilan melebihi total pemasukan (Defisit anggaran).
            </li>
          </ul>
        </div>

        {/* Item 3 */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-indigo-900">
            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-800 flex items-center justify-center text-xs font-bold">
              3
            </span>
            Memahami Simulasi & Progress Tabungan
          </div>
          <ul className="text-xs text-slate-600 space-y-2 leading-relaxed list-disc list-inside">
            <li>
              <strong>Progress Bar Tabungan:</strong> Menampilkan persentase pencapaian dari nominal target yang ditentukan.
            </li>
            <li>
              <strong>Simulasi Keuangan:</strong> Melihat akumulasi tabungan pada skenario 10%, 20%, 30%, atau 100% sisa uang setelah 6, 12, 24, hingga 60 bulan.
            </li>
          </ul>
        </div>

        {/* Item 4 */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
            <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold">
              4
            </span>
            Cara Memasang Google Apps Script
          </div>
          <ol className="text-xs text-slate-600 space-y-2 leading-relaxed list-decimal list-inside">
            <li>Buka Google Sheet yang terhubung.</li>
            <li>Pilih menu <strong>Extensions &gt; Apps Script</strong>.</li>
            <li>Salin seluruh kode script dari tombol <strong>"Apps Script"</strong> di atas.</li>
            <li>Tempelkan ke editor Apps Script lalu tekan <strong>Save (Ctrl + S)</strong>.</li>
            <li>Refresh Google Sheets Anda, menu khusus <strong>"Keuangan Saya"</strong> akan muncul!</li>
          </ol>
        </div>
      </div>
    </div>
  );
};
