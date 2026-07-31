import {
  Income,
  Expense,
  Debt,
  SavingsGoal,
  UserConfig,
  GoogleSheetInfo
} from '../types';

export const createGoogleSheet = async (
  accessToken: string,
  userDisplayName?: string
): Promise<GoogleSheetInfo> => {
  const sheetTitle = `Keuangan Keluarga - ${userDisplayName || 'Pribadi'}`;

  // 1. Create Spreadsheet with 7 worksheets
  const createRequestBody = {
    properties: {
      title: sheetTitle,
    },
    sheets: [
      { properties: { title: 'Dashboard', gridProperties: { rowCount: 30, columnCount: 10 } } },
      { properties: { title: 'Pemasukan', gridProperties: { rowCount: 100, columnCount: 6 } } },
      { properties: { title: 'Hutang', gridProperties: { rowCount: 50, columnCount: 8 } } },
      { properties: { title: 'Pengeluaran', gridProperties: { rowCount: 200, columnCount: 6 } } },
      { properties: { title: 'Target Tabungan', gridProperties: { rowCount: 30, columnCount: 6 } } },
      { properties: { title: 'Simulasi Keuangan', gridProperties: { rowCount: 40, columnCount: 8 } } },
      { properties: { title: 'Petunjuk Penggunaan', gridProperties: { rowCount: 50, columnCount: 6 } } },
    ],
  };

  const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(createRequestBody),
  });

  if (!createRes.ok) {
    const errText = await createRes.text();
    throw new Error(`Gagal membuat Google Sheet: ${errText}`);
  }

  const spreadsheetData = await createRes.json();
  const spreadsheetId = spreadsheetData.spreadsheetId;
  const spreadsheetUrl = spreadsheetData.spreadsheetUrl;

  // 2. Populate sheets with formatted headers and default formulas
  await populateSheetData(accessToken, spreadsheetId);

  return {
    spreadsheetId,
    spreadsheetUrl,
    title: sheetTitle,
    lastSynced: new Date().toISOString(),
  };
};

const populateSheetData = async (accessToken: string, spreadsheetId: string) => {
  const dataPayload = [
    {
      range: "'Dashboard'!A1:D15",
      values: [
        ['📊 DASHBOARD KEUANGAN KELUARGA PRIBADI', '', '', ''],
        ['Metrik Finansial', 'Nilai (Rp / Stat)', 'Keterangan', 'Status Indikator'],
        ['Gaji Bulanan', 8500000, 'Gaji Pokok Terdaftar', 'STATUS KEUANGAN'],
        ['Gaji Aktual Bulan Ini', '=SUMIF(Pemasukan!C:C, "Gaji Tetap", Pemasukan!D:D)', 'Total diterima dari Pemasukan', '=IF((C7/C5)>0.3, "AMAN", IF((C6+C7)/C5>=0.7, "WASPADA", "BAHAYA"))'],
        ['Total Pemasukan Bulan Ini', '=SUM(Pemasukan!D2:D100)', 'Seluruh Pemasukan Masuk', ''],
        ['Total Pengeluaran Bulan Ini', '=SUM(Pengeluaran!D2:D200)', 'Seluruh Pengeluaran Rutin', 'REKOMENDASI:'],
        ['Total Cicilan Bulan Ini', '=SUM(Hutang!C2:C50)', 'Beban Cicilan Bulanan', '=IF((C6+C7)/C5>0.7, "⚠️ Kurangi pengeluaran sekunder & lunasi cicilan bunga tinggi!", "✅ Keuangan dalam kondisi sangat aman!")'],
        ['Sisa Uang Bulan Ini', '=C5-C6-C7', 'Dana Bersih Tersisa', ''],
        ['Total Hutang Tersisa', '=SUMPRODUCT(Hutang!C2:C50, Hutang!E2:E50)', 'Estimasi Kewajiban Hutang', 'PROGRESS TABUNGAN'],
        ['Target Tabungan / Bulan', 2000000, 'Alokasi Tabungan Ideal', '=C11/C10'],
        ['Total Tabungan Terkumpul', '=SUM(\'Target Tabungan\'!C2:C30)', 'Realisasi Tabungan Saat Ini', ''],
      ],
    },
    {
      range: "'Pemasukan'!A1:D6",
      values: [
        ['Tanggal', 'Keterangan', 'Jenis', 'Nominal'],
        ['2026-07-01', 'Gaji Bulanan Utama', 'Gaji Tetap', 8500000],
        ['2026-07-10', 'Project Desain Web Freelance', 'Freelance', 2500000],
        ['2026-07-15', 'Bonus Kinerja Perusahaan', 'Bonus', 1000000],
      ],
    },
    {
      range: "'Hutang'!A1:F5",
      values: [
        ['Nama Hutang', 'Total Hutang', 'Cicilan/Bulan', 'Tanggal Mulai', 'Sisa Bulan', 'Status'],
        ['Cicilan Motor Honda', 18000000, 750000, '2025-01-10', 12, '=IF(E2=0,"Lunas",IF(E2<=2,"Hampir Lunas","Aktif"))'],
        ['KPR Rumah Type 36', 150000000, 2100000, '2024-06-01', 48, '=IF(E3=0,"Lunas",IF(E3<=2,"Hampir Lunas","Aktif"))'],
        ['Laptop Kerja (0% 12x)', 6000000, 1000000, '2026-02-15', 2, '=IF(E4=0,"Lunas",IF(E4<=2,"Hampir Lunas","Aktif"))'],
      ],
    },
    {
      range: "'Pengeluaran'!A1:D8",
      values: [
        ['Tanggal', 'Kategori', 'Keterangan', 'Nominal'],
        ['2026-07-02', 'Keperluan Rumah', 'Belanja Bulanan Supermarket', 1200000],
        ['2026-07-03', 'Listrik', 'Token Listrik PLN 2200VA', 350000],
        ['2026-07-05', 'Pulsa & Internet', 'Paket WiFi Rumah IndiHome', 380000],
        ['2026-07-07', 'Makanan', 'Makan Harian & Kopi Kerja', 850000],
        ['2026-07-12', 'BPJS', 'BPJS Kesehatan Keluarga', 300000],
        ['2026-07-18', 'Transportasi', 'Bensin Motor & Service', 250000],
      ],
    },
    {
      range: "'Target Tabungan'!A1:D5",
      values: [
        ['Nama Target', 'Nominal Target', 'Jumlah Terkumpul', 'Status'],
        ['Dana Darurat 6 Bulan', 30000000, 18500000, 'Dalam Proses'],
        ['Beli Laptop Baru', 15000000, 10000000, 'Dalam Proses'],
        ['Liburan Akhir Tahun', 8000000, 8000000, 'Tercapai'],
      ],
    },
    {
      range: "'Simulasi Keuangan'!A1:E6",
      values: [
        ['Alokasi Tabungan', 'Setelah 6 Bulan', 'Setelah 12 Bulan', 'Setelah 24 Bulan', 'Setelah 60 Bulan'],
        ['10% dari Pemasukan', '=0.1*Dashboard!C5*6', '=0.1*Dashboard!C5*12', '=0.1*Dashboard!C5*24', '=0.1*Dashboard!C5*60'],
        ['20% dari Pemasukan', '=0.2*Dashboard!C5*6', '=0.2*Dashboard!C5*12', '=0.2*Dashboard!C5*24', '=0.2*Dashboard!C5*60'],
        ['30% dari Pemasukan', '=0.3*Dashboard!C5*6', '=0.3*Dashboard!C5*12', '=0.3*Dashboard!C5*24', '=0.3*Dashboard!C5*60'],
        ['100% Sisa Uang Bersih', '=Dashboard!C8*6', '=Dashboard!C8*12', '=Dashboard!C8*24', '=Dashboard!C8*60'],
      ],
    },
    {
      range: "'Petunjuk Penggunaan'!A1:B10",
      values: [
        ['📘 PETUNJUK PENGGUNAAN APPS KEUANGAN', ''],
        ['1. Menu khusus', 'Gunakan menu "Keuangan Saya" di Google Sheets untuk menambah transaksi via form dialog.'],
        ['2. Sheet Pemasukan', 'Catat Gaji, Bonus, Freelance, THR, dll.'],
        ['3. Sheet Pengeluaran', 'Pilih Kategori pengeluaran. Sistem memberikan notifikasi jika >80% dari pemasukan.'],
        ['4. Sheet Hutang', 'Status otomatis berubah menjadi "Hampir Lunas" jika sisa bulan <= 2.'],
        ['5. Target Tabungan', 'Pantau progress tabungan dan persentase pencapaian.'],
        ['6. Simulasi Keuangan', 'Melihat pertumbuhan aset finansial dalam 6, 12, 24, hingga 60 bulan.'],
        ['7. Apps Script', 'Buka Extensions > Apps Script untuk mengatur reminder email otomatis H-3.'],
      ],
    }
  ];

  await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchUpdate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      valueInputOption: 'USER_ENTERED',
      data: dataPayload,
    }),
  });
};

export const fetchSheetData = async (accessToken: string, spreadsheetId: string) => {
  const ranges = [
    "'Pemasukan'!A2:D100",
    "'Pengeluaran'!A2:D200",
    "'Hutang'!A2:F50",
    "'Target Tabungan'!A2:D30",
  ];

  const queryParams = ranges.map(r => `ranges=${encodeURIComponent(r)}`).join('&');
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchGet?${queryParams}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari Google Sheets.');
  }

  const result = await res.json();
  const valueRanges = result.valueRanges || [];

  const incomes: Income[] = (valueRanges[0]?.values || []).map((row: any[], index: number) => ({
    id: `inc-${index + 1}`,
    tanggal: row[0] || '',
    keterangan: row[1] || '',
    jenis: row[2] || 'Lainnya',
    nominal: parseFloat(row[3]) || 0,
  }));

  const expenses: Expense[] = (valueRanges[1]?.values || []).map((row: any[], index: number) => ({
    id: `exp-${index + 1}`,
    tanggal: row[0] || '',
    kategori: row[1] || 'Lainnya',
    keterangan: row[2] || '',
    nominal: parseFloat(row[3]) || 0,
  }));

  const debts: Debt[] = (valueRanges[2]?.values || []).map((row: any[], index: number) => {
    const sisaBulan = parseInt(row[4]) || 0;
    let status: Debt['status'] = 'Aktif';
    if (sisaBulan === 0) status = 'Lunas';
    else if (sisaBulan <= 2) status = 'Hampir Lunas';

    return {
      id: `debt-${index + 1}`,
      namaHutang: row[0] || '',
      totalHutang: parseFloat(row[1]) || 0,
      cicilanPerBulan: parseFloat(row[2]) || 0,
      tanggalMulai: row[3] || '',
      sisaBulan,
      status,
    };
  });

  const savings: SavingsGoal[] = (valueRanges[3]?.values || []).map((row: any[], index: number) => ({
    id: `sav-${index + 1}`,
    namaTarget: row[0] || '',
    nominalTarget: parseFloat(row[1]) || 0,
    terkumpul: parseFloat(row[2]) || 0,
    targetTercapaiPada: '2026-12-31',
    status: row[3] === 'Tercapai' ? 'Tercapai' : 'Dalam Proses',
  }));

  return { incomes, expenses, debts, savings };
};

export const appendSheetRow = async (
  accessToken: string,
  spreadsheetId: string,
  sheetName: string,
  rowValues: any[]
) => {
  const range = `'${sheetName}'!A:A`;
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [rowValues],
      }),
    }
  );

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gagal menyimpan ke Google Sheets: ${err}`);
  }
  return res.json();
};
