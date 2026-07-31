export type FinancialStatus = 'AMAN' | 'WASPADA' | 'BAHAYA';

export type IncomeType = 'Gaji Tetap' | 'Freelance' | 'Bonus' | 'THR' | 'Lainnya';

export type ExpenseCategory =
  | 'Makanan'
  | 'Transportasi'
  | 'Pulsa & Internet'
  | 'Listrik'
  | 'Air'
  | 'BPJS'
  | 'Pendidikan'
  | 'Hiburan'
  | 'Keperluan Rumah'
  | 'Perawatan Kendaraan'
  | 'Lainnya';

export type DebtStatus = 'Aktif' | 'Hampir Lunas' | 'Lunas';

export interface Income {
  id: string;
  tanggal: string; // YYYY-MM-DD
  keterangan: string;
  jenis: IncomeType;
  nominal: number;
}

export interface Debt {
  id: string;
  namaHutang: string;
  totalHutang: number;
  cicilanPerBulan: number;
  tanggalMulai: string; // YYYY-MM-DD
  sisaBulan: number;
  jatuhTempoTanggal?: number; // e.g. 15 for 15th of each month
  status: DebtStatus;
}

export interface Expense {
  id: string;
  tanggal: string; // YYYY-MM-DD
  kategori: ExpenseCategory;
  keterangan: string;
  nominal: number;
}

export interface SavingsGoal {
  id: string;
  namaTarget: string;
  nominalTarget: number;
  terkumpul: number;
  targetTercapaiPada: string; // YYYY-MM-DD or description
  status: 'Dalam Proses' | 'Tercapai';
}

export interface UserConfig {
  gajiBulanan: number;
  targetTabunganPerBulan: number;
  bulanAktif: string; // e.g. '2026-07'
}

export interface GoogleSheetInfo {
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
  lastSynced?: string;
}
