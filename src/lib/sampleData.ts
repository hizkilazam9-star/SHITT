import { Income, Expense, Debt, SavingsGoal, UserConfig } from '../types';

export const initialConfig: UserConfig = {
  gajiBulanan: 8500000,
  targetTabunganPerBulan: 2000000,
  bulanAktif: '2026-07',
};

export const initialIncomes: Income[] = [
  {
    id: 'inc-1',
    tanggal: '2026-07-01',
    keterangan: 'Gaji Pokok Terdaftar',
    jenis: 'Gaji Tetap',
    nominal: 8500000,
  },
  {
    id: 'inc-2',
    tanggal: '2026-07-10',
    keterangan: 'Project Desain Web Freelance',
    jenis: 'Freelance',
    nominal: 2500000,
  },
  {
    id: 'inc-3',
    tanggal: '2026-07-15',
    keterangan: 'Bonus Kinerja Triwulan',
    jenis: 'Bonus',
    nominal: 1200000,
  },
];

export const initialExpenses: Expense[] = [
  {
    id: 'exp-1',
    tanggal: '2026-07-02',
    kategori: 'Keperluan Rumah',
    keterangan: 'Belanja Bulanan Supermarket & Sembako',
    nominal: 1250000,
  },
  {
    id: 'exp-2',
    tanggal: '2026-07-03',
    kategori: 'Listrik',
    keterangan: 'Token Listrik PLN 2200 VA',
    nominal: 350000,
  },
  {
    id: 'exp-3',
    tanggal: '2026-07-05',
    kategori: 'Pulsa & Internet',
    keterangan: 'Tagihan WiFi IndiHome & Kuota HP',
    nominal: 420000,
  },
  {
    id: 'exp-4',
    tanggal: '2026-07-08',
    kategori: 'Makanan',
    keterangan: 'Makan Harian Kantor & Kopi Mingguan',
    nominal: 950000,
  },
  {
    id: 'exp-5',
    tanggal: '2026-07-12',
    kategori: 'BPJS',
    keterangan: 'BPJS Kesehatan Keluarga 3 Jiwa',
    nominal: 300000,
  },
  {
    id: 'exp-6',
    tanggal: '2026-07-15',
    kategori: 'Transportasi',
    keterangan: 'Bensin Motor & Saldo E-Money Tol',
    nominal: 320000,
  },
  {
    id: 'exp-7',
    tanggal: '2026-07-20',
    kategori: 'Pendidikan',
    keterangan: 'SPP Sekolah Anak & Buku Paket',
    nominal: 600000,
  },
  {
    id: 'exp-8',
    tanggal: '2026-07-22',
    kategori: 'Hiburan',
    keterangan: 'Nonton Bioskop & Makan Keluarga Weekend',
    nominal: 380000,
  },
  {
    id: 'exp-9',
    tanggal: '2026-07-25',
    kategori: 'Perawatan Kendaraan',
    keterangan: 'Ganti Oli Motor & Service Rutin',
    nominal: 180000,
  },
];

export const initialDebts: Debt[] = [
  {
    id: 'debt-1',
    namaHutang: 'Cicilan Motor Honda Vario',
    totalHutang: 18000000,
    cicilanPerBulan: 750000,
    tanggalMulai: '2025-01-10',
    sisaBulan: 12,
    jatuhTempoTanggal: 10,
    status: 'Aktif',
  },
  {
    id: 'debt-2',
    namaHutang: 'KPR Rumah Minimalis Type 36',
    totalHutang: 150000000,
    cicilanPerBulan: 2100000,
    tanggalMulai: '2024-06-01',
    sisaBulan: 48,
    jatuhTempoTanggal: 5,
    status: 'Aktif',
  },
  {
    id: 'debt-3',
    namaHutang: 'Cicilan Laptop Kerja (0% Promo)',
    totalHutang: 6000000,
    cicilanPerBulan: 1000000,
    tanggalMulai: '2026-02-15',
    sisaBulan: 2,
    jatuhTempoTanggal: 15,
    status: 'Hampir Lunas',
  },
];

export const initialSavingsGoals: SavingsGoal[] = [
  {
    id: 'sav-1',
    namaTarget: 'Dana Darurat (6x Pengeluaran)',
    nominalTarget: 30000000,
    terkumpul: 18500000,
    targetTercapaiPada: '2026-12-31',
    status: 'Dalam Proses',
  },
  {
    id: 'sav-2',
    namaTarget: 'Beli Laptop Kerja Baru',
    nominalTarget: 15000000,
    terkumpul: 11000000,
    targetTercapaiPada: '2026-10-15',
    status: 'Dalam Proses',
  },
  {
    id: 'sav-3',
    namaTarget: 'Liburan Akhir Tahun Keluarga',
    nominalTarget: 8000000,
    terkumpul: 8000000,
    targetTercapaiPada: '2026-06-01',
    status: 'Tercapai',
  },
  {
    id: 'sav-4',
    namaTarget: 'Renovasi Dapur Rumah',
    nominalTarget: 20000000,
    terkumpul: 4500000,
    targetTercapaiPada: '2027-05-30',
    status: 'Dalam Proses',
  },
];
