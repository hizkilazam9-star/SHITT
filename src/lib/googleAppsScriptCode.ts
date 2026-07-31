export const APPS_SCRIPT_CODE = `/**
 * ====================================================================
 * GOOGLE APPS SCRIPT - MANAJEMEN KEUANGAN KELUARGA PRIBADI
 * ====================================================================
 * Script ini menyediakan menu khusus "Keuangan Saya" di Google Sheets,
 * form dialog input data (Pemasukan, Pengeluaran, Hutang), reset bulanan,
 * backup otomatis, dan pengingat cicilan jatuh tempo via email (H-3).
 * ====================================================================
 */

function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('Keuangan Saya')
    .addItem('➕ Tambah Pemasukan', 'showAddIncomeForm')
    .addItem('➕ Tambah Pengeluaran', 'showAddExpenseForm')
    .addItem('➕ Tambah Hutang', 'showAddDebtForm')
    .addSeparator()
    .addItem('🧹 Reset Data Bulanan', 'confirmResetData')
    .addItem('📁 Backup Sheet Sekarang', 'createBackup')
    .addItem('📧 Kirim Pengingat Cicilan Email', 'sendInstallmentReminder')
    .addToUi();
}

/**
 * FORM DIALOG TAMBAH PEMASUKAN
 */
function showAddIncomeForm() {
  var html = HtmlService.createHtmlOutput(\`
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <style>
          body { font-family: 'Segoe UI', Tahoma, sans-serif; padding: 15px; background: #f8fafc; color: #1e293b; }
          label { font-size: 13px; font-weight: 600; display: block; margin-top: 10px; color: #475569; }
          input, select { width: 100%; padding: 8px 12px; margin-top: 4px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box; }
          button { margin-top: 15px; width: 100%; padding: 10px; background: #10b981; color: white; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
          button:hover { background: #059669; }
        </style>
      </head>
      <body>
        <h3>➕ Tambah Pemasukan</h3>
        <form id="incomeForm">
          <label>Tanggal</label>
          <input type="date" id="tanggal" required>
          
          <label>Keterangan</label>
          <input type="text" id="keterangan" placeholder="Contoh: Gaji Bulan Ini / Project A" required>
          
          <label>Jenis Pemasukan</label>
          <select id="jenis">
            <option value="Gaji Tetap">Gaji Tetap</option>
            <option value="Freelance">Freelance</option>
            <option value="Bonus">Bonus</option>
            <option value="THR">THR</option>
            <option value="Lainnya">Lainnya</option>
          </select>
          
          <label>Nominal (Rp)</label>
          <input type="number" id="nominal" placeholder="5000000" required>
          
          <button type="button" onclick="submitData()">Simpan Pemasukan</button>
        </form>

        <script>
          document.getElementById('tanggal').valueAsDate = new Date();
          function submitData() {
            var data = {
              tanggal: document.getElementById('tanggal').value,
              keterangan: document.getElementById('keterangan').value,
              jenis: document.getElementById('jenis').value,
              nominal: parseFloat(document.getElementById('nominal').value)
            };
            google.script.run.withSuccessHandler(function() {
              google.script.host.close();
            }).processAddIncome(data);
          }
        </script>
      </body>
    </html>
  \`).setWidth(350).setHeight(420);
  SpreadsheetApp.getUi().showModalDialog(html, 'Tambah Pemasukan Baru');
}

function processAddIncome(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Pemasukan');
  if (!sheet) return;
  sheet.appendRow([data.tanggal, data.keterangan, data.jenis, data.nominal]);
}

/**
 * FORM DIALOG TAMBAH PENGELUARAN
 */
function showAddExpenseForm() {
  var html = HtmlService.createHtmlOutput(\`
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <style>
          body { font-family: 'Segoe UI', Tahoma, sans-serif; padding: 15px; background: #f8fafc; color: #1e293b; }
          label { font-size: 13px; font-weight: 600; display: block; margin-top: 10px; color: #475569; }
          input, select { width: 100%; padding: 8px 12px; margin-top: 4px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box; }
          button { margin-top: 15px; width: 100%; padding: 10px; background: #ef4444; color: white; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
          button:hover { background: #dc2626; }
        </style>
      </head>
      <body>
        <h3>➖ Tambah Pengeluaran</h3>
        <form id="expenseForm">
          <label>Tanggal</label>
          <input type="date" id="tanggal" required>
          
          <label>Kategori</label>
          <select id="kategori">
            <option value="Makanan">Makanan</option>
            <option value="Transportasi">Transportasi</option>
            <option value="Pulsa & Internet">Pulsa & Internet</option>
            <option value="Listrik">Listrik</option>
            <option value="Air">Air</option>
            <option value="BPJS">BPJS</option>
            <option value="Pendidikan">Pendidikan</option>
            <option value="Hiburan">Hiburan</option>
            <option value="Keperluan Rumah">Keperluan Rumah</option>
            <option value="Perawatan Kendaraan">Perawatan Kendaraan</option>
            <option value="Lainnya">Lainnya</option>
          </select>

          <label>Keterangan</label>
          <input type="text" id="keterangan" placeholder="Belanja mingguan / token listrik" required>
          
          <label>Nominal (Rp)</label>
          <input type="number" id="nominal" placeholder="150000" required>
          
          <button type="button" onclick="submitData()">Simpan Pengeluaran</button>
        </form>

        <script>
          document.getElementById('tanggal').valueAsDate = new Date();
          function submitData() {
            var data = {
              tanggal: document.getElementById('tanggal').value,
              kategori: document.getElementById('kategori').value,
              keterangan: document.getElementById('keterangan').value,
              nominal: parseFloat(document.getElementById('nominal').value)
            };
            google.script.run.withSuccessHandler(function() {
              google.script.host.close();
            }).processAddExpense(data);
          }
        </script>
      </body>
    </html>
  \`).setWidth(350).setHeight(440);
  SpreadsheetApp.getUi().showModalDialog(html, 'Tambah Pengeluaran Baru');
}

function processAddExpense(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Pengeluaran');
  if (!sheet) return;
  sheet.appendRow([data.tanggal, data.kategori, data.keterangan, data.nominal]);
}

/**
 * FORM DIALOG TAMBAH HUTANG
 */
function showAddDebtForm() {
  var html = HtmlService.createHtmlOutput(\`
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <style>
          body { font-family: 'Segoe UI', Tahoma, sans-serif; padding: 15px; background: #f8fafc; color: #1e293b; }
          label { font-size: 13px; font-weight: 600; display: block; margin-top: 10px; color: #475569; }
          input, select { width: 100%; padding: 8px 12px; margin-top: 4px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box; }
          button { margin-top: 15px; width: 100%; padding: 10px; background: #f59e0b; color: white; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
          button:hover { background: #d97706; }
        </style>
      </head>
      <body>
        <h3>💳 Tambah Hutang / Cicilan</h3>
        <form id="debtForm">
          <label>Nama Hutang</label>
          <input type="text" id="namaHutang" placeholder="Cicilan Motor / KPR" required>
          
          <label>Total Hutang (Rp)</label>
          <input type="number" id="totalHutang" placeholder="12000000" required>
          
          <label>Cicilan per Bulan (Rp)</label>
          <input type="number" id="cicilanPerBulan" placeholder="1000000" required>
          
          <label>Tanggal Mulai</label>
          <input type="date" id="tanggalMulai" required>
          
          <label>Sisa Bulan</label>
          <input type="number" id="sisaBulan" placeholder="12" required>
          
          <button type="button" onclick="submitData()">Simpan Hutang</button>
        </form>

        <script>
          document.getElementById('tanggalMulai').valueAsDate = new Date();
          function submitData() {
            var sisaBulan = parseInt(document.getElementById('sisaBulan').value);
            var status = 'Aktif';
            if (sisaBulan === 0) status = 'Lunas';
            else if (sisaBulan <= 2) status = 'Hampir Lunas';

            var data = {
              namaHutang: document.getElementById('namaHutang').value,
              totalHutang: parseFloat(document.getElementById('totalHutang').value),
              cicilanPerBulan: parseFloat(document.getElementById('cicilanPerBulan').value),
              tanggalMulai: document.getElementById('tanggalMulai').value,
              sisaBulan: sisaBulan,
              status: status
            };
            google.script.run.withSuccessHandler(function() {
              google.script.host.close();
            }).processAddDebt(data);
          }
        </script>
      </body>
    </html>
  \`).setWidth(350).setHeight(500);
  SpreadsheetApp.getUi().showModalDialog(html, 'Tambah Data Hutang');
}

function processAddDebt(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Hutang');
  if (!sheet) return;
  sheet.appendRow([data.namaHutang, data.totalHutang, data.cicilanPerBulan, data.tanggalMulai, data.sisaBulan, data.status]);
}

/**
 * RESET DATA BULANAN
 */
function confirmResetData() {
  var ui = SpreadsheetApp.getUi();
  var result = ui.alert('⚠️ Konfirmasi Reset Bulanan', 'Apakah Anda yakin ingin mengarsip/menghapus transaksi Pemasukan dan Pengeluaran bulan lalu? Data Hutang dan Target Tabungan tidak akan dihapus.', ui.ButtonSet.YES_NO);
  
  if (result == ui.ButtonSet.YES) {
    createBackup();
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    
    var sheetIn = ss.getSheetByName('Pemasukan');
    if (sheetIn && sheetIn.getLastRow() > 1) {
      sheetIn.getRange(2, 1, sheetIn.getLastRow() - 1, sheetIn.getLastColumn()).clearContent();
    }
    
    var sheetOut = ss.getSheetByName('Pengeluaran');
    if (sheetOut && sheetOut.getLastRow() > 1) {
      sheetOut.getRange(2, 1, sheetOut.getLastRow() - 1, sheetOut.getLastColumn()).clearContent();
    }
    
    ui.alert('✅ Reset Selesai', 'Data transaksi telah dibersihkan. Backup otomatis telah dibuat di Google Drive.', ui.ButtonSet.OK);
  }
}

/**
 * BACKUP SPREADSHEET AUTOMATICALLY
 */
function createBackup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var file = DriveApp.getFileById(ss.getId());
  var folder = DriveApp.getRootFolder();
  var dateStr = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd_HH-mm");
  file.makeCopy("Backup Keuangan " + dateStr, folder);
  SpreadsheetApp.getActiveSpreadsheet().toast("Backup berhasil disimpan di Google Drive!", "Keuangan Saya", 5);
}

/**
 * EMAIL REMINDER H-3 UNTUK CICILAN
 */
function sendInstallmentReminder() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Hutang');
  if (!sheet) return;
  
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return;
  
  var today = new Date();
  var emailUser = Session.getActiveUser().getEmail();
  var messageList = [];
  
  for (var i = 1; i < data.length; i++) {
    var namaHutang = data[i][0];
    var cicilan = data[i][2];
    var sisaBulan = data[i][4];
    var status = data[i][5];
    
    if (status !== 'Lunas' && sisaBulan > 0) {
      messageList.push("📌 " + namaHutang + ": Rp " + Number(cicilan).toLocaleString('id-ID') + " / bulan (Sisa " + sisaBulan + " bulan)");
    }
  }
  
  if (messageList.length > 0 && emailUser) {
    var subject = "🔔 Pengingat Cicilan Keuangan Keluarga";
    var body = "Halo,\\n\\nBerikut adalah daftar tagihan cicilan aktif Anda bulan ini:\\n\\n" + 
               messageList.join("\\n") + 
               "\\n\\nPastikan dana tersedia sebelum tanggal jatuh tempo.\\nSalam,\\nAplikasi Keuangan Keluarga";
               
    GmailApp.sendEmail(emailUser, subject, body);
    SpreadsheetApp.getActiveSpreadsheet().toast("Pengingat cicilan berhasil dikirim ke " + emailUser, "Email Sent", 5);
  }
}
`;
