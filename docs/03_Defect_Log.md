# Defect Log

Sumber: eksekusi T-01..T-40 tanggal 1 Desember 2026 (commit `e2654e3`, database QA `db_erpretail_qa`). Rincian hasil ada di [02_Hasil_Pengujian_T01-T40.md](02_Hasil_Pengujian_T01-T40.md).

**Severity:** Critical = data keuangan/stok salah atau kontrol utama jebol · Major = fungsi utama tidak bisa dipakai atau kontrol bisa dilewati · Minor = tampilan/log/konsistensi tanpa kerugian data langsung · Low = penyimpangan dari spesifikasi yang butuh keputusan.
**Status awal semua defect:** Open. **PIC perbaikan** = pemilik modul pada [05_Role_Assignment_Sheet.md](05_Role_Assignment_Sheet.md): POS (DEF-11, DEF-12, DEF-13, DEF-14) → GilbertChandra (M4); Sales/CRM (DEF-01, DEF-02, DEF-03, DEF-07, DEF-15) → Antonius898 (M1); Accounting (DEF-05, DEF-06, DEF-08, DEF-09, DEF-10) → Jrtrz (M3); Inventory/seeder (DEF-16, DEF-17) → Vicenzo (M2); lintas modul (DEF-04) → M4 sebagai koordinator retest. Untuk defect lintas modul (DEF-13, DEF-16), pemilik modul kedua ikut meninjau perbaikan.

## Ringkasan

| ID | Severity | Modul | Judul | Skenario | Status |
| :--- | :---: | :--- | :--- | :--- | :---: |
| DEF-13 | Critical | POS / Accounting | Jurnal penutupan sesi POS mencatat ulang kas & pendapatan (dobel) | T-30, T-38 | Open |
| DEF-16 | Critical | Sales / Inventory | Konfirmasi SO mereservasi stok melebihi ATP (Available jadi negatif) | T-14 | Open |
| DEF-12 | Major | POS | Input tunai & counted cash `step=1000` memblokir pembayaran pas dan penutupan sesi tanpa pesan | T-30, T-31 | Open |
| DEF-01 | Major | Sales | Form Credit Limit membuang tanda minus, nilai negatif tersimpan sebagai positif | T-06 | Open |
| DEF-02 | Major | Sales / RBAC | Peran Sales dapat mengubah Credit Limit (bertentangan dengan matriks hak akses) | T-06 | Open |
| DEF-08 | Major | Accounting | Tanggal pembayaran tanpa batas bawah (`0001-01-20` diterima) | T-25 (percobaan 1) | Open |
| DEF-11 | Major | POS | `POST /pos/orders` tanpa `customer_id` menghasilkan HTTP 500 | T-32 | Open |
| DEF-17 | Major | Accounting / Seeder | Jurnal saldo pembuka tidak sesuai handout (Kas Rp0 vs Rp30.000.000; Modal & PPN berpecahan sen) | T-37, T-38 | Open |
| DEF-03 | Minor | CRM | Expected Revenue lead ditimpa grand total termasuk PPN | T-09 | Open |
| DEF-04 | Minor | Lintas modul | Zona waktu tidak konsisten (UTC vs WIB); audit trail "6 hours from now" | T-09, T-28, T-39 | Open |
| DEF-05 | Minor | Accounting | Dropdown SO di form invoice melabeli SO historis yang sudah lunas "Belum Dikirim Gudang" | T-17 | Open |
| DEF-06 | Minor | Accounting | Credit Note dicatat sebagai "Telah Dibayar" (`amount_paid`) pada invoice | T-33 | Open |
| DEF-07 | Minor | Sales / Audit | Audit penolakan retur >14 hari hilang (ikut ter-rollback) | T-34 | Open |
| DEF-09 | Minor | Accounting | Simpan invoice yang ditolak server tidak menampilkan pesan error di UI | T-18 | Open |
| DEF-10 | Minor | Accounting / Audit | Double-click bayar mencatat 2× `REGISTER_PAYMENT SUCCESS` untuk 1 pembayaran | T-26 | Open |
| DEF-15 | Minor | Sales | Kartu "Informasi Kredit" di halaman SO menampilkan AR Rp0 untuk pelanggan ber-AR | T-12 | Open |
| DEF-14 | Low | POS | Pembulatan tunai ke Rp100 tidak ada di spesifikasi (total 219.800 vs 219.780) | T-30, T-31, T-38 | Butuh keputusan (DL-09) |

---

## Rincian

### DEF-13 — Jurnal penutupan sesi POS mencatat ulang kas & pendapatan · Critical
- **Langkah:** buka sesi POS (float 500.000) → jual 2× CAP-OS-BLK tunai (POS-ORD-2395, Rp219.800) → tutup sesi (counted 719.800).
- **Expected:** penjualan dijurnal satu kali; penutupan hanya merekam selisih kas (bila ada).
- **Actual:** penjualan sudah dijurnal per transaksi (`JNL/POS/0806`: D1010 219.800 / K4010 198.000 / K2200 21.780 / K4200 20 + HPP). Penutupan membuat `JNL/POS-CLOSE/0807` **D1010 219.800 / K4010 219.800** lagi. Saldo Kas 1010 menjadi **Rp439.600** (seharusnya 219.800), pendapatan POS 4010 menjadi 417.800 (seharusnya 198.000), dan PPN ikut tercatat sebagai pendapatan.
- **Dampak:** kas, pendapatan, dan laba di dashboard/laporan keuangan menggelembung setiap kali sesi ditutup.
- **Evidence:** [DEF-13_jurnal_penutupan_sesi_ganda](evidence/DEF-13_jurnal_penutupan_sesi_ganda.png), [DEF-13_jurnal_penjualan_pos](evidence/DEF-13_jurnal_penjualan_pos.png), [DEF-13_accounting_kas_439600](evidence/DEF-13_accounting_kas_439600.png), [DEF-13_owner_dashboard_kas_ganda](evidence/DEF-13_owner_dashboard_kas_ganda.png)
- **Usulan perbaikan:** di `PosService` (penutupan sesi), hapus jurnal ringkasan kas/penjualan. Cukup jurnal selisih (`cash_variance` ≠ 0) ke akun selisih kas, atau jadikan penutupan sebagai rekap tanpa jurnal. Tambahkan tes: saldo 1010 setelah close = float + penjualan tunai.

### DEF-16 — Konfirmasi SO mereservasi stok melebihi ATP · Critical
- **Langkah:** baseline (WH-PKU TSP-M-BLK: On Hand 12, Reserved 3, Available 9) → quotation C002 10 unit → Konfirmasi Order.
- **Expected:** reservasi 10 unit ditolak karena Available hanya 9 (SR-09).
- **Actual:** "Sales Order SO0009 berhasil dikonfirmasi", reservasi aktif 10 unit, Reserved 13, **Available −1** ("Habis (OOS)"). Endpoint manual `POST /inventory/reporting/forecast/reserve` **menolak** dengan aturan ATP, jadi validasi hanya ada di jalur manual.
- **Evidence:** [T-14b](evidence/T-14b_konfirmasi_reservasi_ditolak_ATP.png), [T-14c](evidence/T-14c_forecast_setelah_percobaan.png), [T-14d](evidence/T-14d_ringkasan_reservasi_melebihi_ATP.png)
- **Usulan perbaikan:** konfirmasi SO memanggil validasi ATP yang sama dengan `StockReservationService` (dengan `lockForUpdate` pada baris stok/reservasi) dan membatalkan seluruh transaksi bila ada baris yang kurang.

### DEF-12 — Input `step=1000` memblokir pembayaran pas & penutupan sesi · Major
- **Langkah:** checkout 2× CAP-OS-BLK (total 219.800) → klik **PAS** → **Bayar**. Atau Tutup Sesi dengan counted 719.780 / 719.800.
- **Expected:** transaksi diproses; sesi bisa ditutup dengan uang fisik berapa pun.
- **Actual:** `<input type="number" step="1000">` membuat nilai yang bukan kelipatan 1.000 invalid. Browser memblokir submit ("Please enter a valid value. The two nearest valid values are 219000 and 220000"), tidak ada request terkirim, dan tidak ada pesan di UI. Kasir tidak bisa menerima uang pas dan tidak bisa menutup sesi dengan hitungan riil.
- **Evidence:** [DEF-12](evidence/DEF-12_pos_bayar_pas_diblokir_step1000.png), [T-30b](evidence/T-30b_tutup_sesi_ui_diblokir_step1000.png)
- **Usulan perbaikan:** ubah ke `step="1"` atau `step="any"` di `resources/js/Pages/Pos/Orders/Create.jsx` dan form tutup sesi.

### DEF-01 — Credit Limit negatif tersimpan sebagai positif · Major
- **Langkah:** sales.demo → C001 → Edit Pelanggan → Credit Limit ketik `-100000` → Simpan.
- **Expected:** validasi menolak, limit tetap 5.000.000 (SR-11).
- **Actual:** formatter angka membuang "-" → tersimpan **100.000**, notifikasi sukses, headroom 0, utilisasi 2500%. Server sebenarnya menolak nilai negatif (422), tapi UI tidak pernah mengirim nilai negatif.
- **Evidence:** [T-06a](evidence/T-06a_input_limit_negatif.png), [T-06b](evidence/T-06b_validasi_limit_negatif_ditolak.png)
- **Usulan perbaikan:** formatter mempertahankan tanda minus agar validasi server berjalan, atau UI menolak eksplisit dengan pesan.

### DEF-02 — Sales dapat mengubah Credit Limit · Major
- **Expected:** matriks hak akses (S-02) menyatakan Sales "Mengubah Batas Kredit — **Tidak Diizinkan**".
- **Actual:** `SalesCustomerController@update` tidak memeriksa izin per aksi. Sales berhasil mengubah limit C001 (lihat DEF-01).
- **Usulan perbaikan:** cek `role_permissions` (`sales.edit_credit_limit`) di service/controller, tolak 403, dan rekam di audit.

### DEF-08 — Tanggal pembayaran tanpa batas bawah · Major
- **Actual:** pembayaran PAY-0001 tersimpan dengan `payment_date` **0001-01-20**. Validasi hanya `before_or_equal:today`.
- **Evidence:** [DEF-08_form](evidence/DEF-08_form_pembayaran_200rb.png), [DEF-08_tercatat](evidence/DEF-08_pembayaran_tercatat.png), [DEF-08_invoice](evidence/DEF-08_invoice_sisa_piutang.png)
- **Usulan perbaikan:** tambahkan `after_or_equal:<tanggal dokumen>` (atau batas periode akuntansi terbuka).

### DEF-11 — POS API 500 tanpa `customer_id` · Major
- **Actual:** `POST /pos/orders` tanpa field `customer_id` → **HTTP 500** "Undefined array key customer_id" (`PosController.php:510`), stack trace terlihat karena `APP_DEBUG=true` di lokal.
- **Evidence:** [DEF-11](evidence/DEF-11_pos_api_500_tanpa_customer_id.png)
- **Usulan perbaikan:** pakai `$validated['customer_id'] ?? null`. Pastikan `APP_DEBUG=false` di produksi.

### DEF-17 — Jurnal saldo pembuka tidak sesuai handout · Major
- **Acuan:** handout §4 `existing_documents` → Dr Kas 30.000.000; Dr Bank 50.000.000; Dr Piutang 2.500.000; Dr Persediaan 24.531.000; Cr Utang 5.000.000; Cr Modal 102.031.000. Total D = K = **Rp107.031.000**.
- **Actual (`JE/OPEN/0001` setelah `migrate:fresh --seed`):** D1020 50.000.000; D1100 2.500.000; D1200 24.531.000; **D1300 495.495,50**; K2100 5.000.000; **K2200 247.747,75**; **K3000 72.278.747,75**. **Tidak ada Kas 1010** (saldo 0). Ada pecahan sen di PPN dan Modal, padahal SR-22 mensyaratkan pembulatan rupiah.
- **Dampak:** KPI Kas & Bank baseline Rp50.000.000, bukan Rp80.000.000. Kenaikan kas T-38 dihitung dari 0, bukan dari 30.000.000. Neraca saldo awal tidak dapat direkonsiliasi ke handout.
- **Usulan perbaikan:** sesuaikan seeder jurnal pembuka persis dengan handout. Jika histori 12 bulan dipertahankan (DI-05), pastikan jurnal penutup histori menghasilkan saldo pembuka yang sama dan bernilai rupiah bulat.

### DEF-03 — Expected Revenue lead ditimpa total termasuk PPN · Minor
- **Actual:** setelah quotation dibuat, `crm_leads.expected_revenue` L0007 berubah 318.000 → **352.980**. Spesifikasi T-09: Rp318.000 (nilai sebelum pajak).
- **Usulan perbaikan:** isi dengan `subtotal_before_tax`.

### DEF-04 — Zona waktu tidak konsisten · Minor
- **Actual:** sebagian kolom tersimpan UTC (mis. `sales_orders.created_at` 12:47), sebagian WIB (`audit_logs`, `journal_lines` 19:47/19:50). Audit trail menampilkan "6 hours from now".
- **Usulan perbaikan:** satukan `APP_TIMEZONE` (mis. `Asia/Jakarta`) dan hindari campuran `now()` PHP dengan `CURRENT_TIMESTAMP` DB.

### DEF-05 — Label SO historis menyesatkan di form invoice · Minor
- **Actual:** SO legacy yang sudah selesai & lunas (LSO/…) muncul sebagai "(Belum Dikirim Gudang)".
- **Usulan perbaikan:** saring SO yang sudah penuh ditagih, atau beri label "Sudah Ditagih".

### DEF-06 — Credit Note dicatat sebagai pembayaran · Minor
- **Actual:** setelah CN-0001, invoice menampilkan "Telah Dibayar Rp176.490" (`amount_paid`). Residual benar, tetapi pelunasan kas dan kredit retur tercampur.
- **Usulan perbaikan:** kolom `amount_credited` terpisah atau label "Dibayar/Dikreditkan".

### DEF-07 — Audit penolakan retur hilang · Minor
- **Actual:** `CustomerReturnService` mencatat `AuditLog` di dalam `DB::transaction()` lalu melempar `ValidationException`, sehingga log ikut ter-rollback. Tidak ada jejak percobaan retur yang ditolak.
- **Usulan perbaikan:** catat audit penolakan di luar transaksi (setelah rollback) atau gunakan koneksi terpisah.

### DEF-09 — Penolakan simpan invoice tanpa pesan · Minor
- **Actual:** pada SO tanpa pengiriman, klik "Simpan sebagai Draft" tidak memberi umpan balik (server menolak 422 `delivery_policy`).
- **Usulan perbaikan:** tampilkan `errors.delivery_policy` di form.

### DEF-10 — Audit dobel untuk satu pembayaran · Minor
- **Actual:** double-click "Konfirmasi Bayar Tagihan" → 1 pembayaran (idempoten via key), tetapi `audit_logs` berisi 2× `REGISTER_PAYMENT` SUCCESS dengan teks identik.
- **Usulan perbaikan:** saat replay idempoten, catat status `DUPLICATE`; nonaktifkan tombol saat `processing`.

### DEF-15 — Info kredit di halaman SO menampilkan AR 0 · Minor
- **Actual:** untuk C001 (AR terbuka 2.500.000), kartu "Informasi Kredit" di `/sales/orders/SO0009` menampilkan AR Rp0 / Headroom Rp5.000.000. Perhitungan credit hold di backend tetap benar (eksposur 9.085.630).
- **Usulan perbaikan:** pakai sumber AR yang sama dengan halaman pelanggan.

### DEF-14 — Pembulatan tunai Rp100 di luar spesifikasi · Low
- **Actual:** POS membulatkan total tunai ke Rp100 terdekat (+Rp20 ke akun 4200). Total T-31 menjadi 219.800 (spesifikasi 219.780), expected cash T-30 menjadi 719.800, dan kenaikan kas T-38 menjadi +219.800.
- **Tindak lanjut:** putuskan di **DL-09**: pertahankan pembulatan (perbarui spesifikasi & expected T-30/31/38) atau nonaktifkan.

## Observasi (bukan defect, perlu dicek tim)

- **OBS-01:** response JSON error menampilkan stack trace lengkap (path file server) karena `APP_DEBUG=true` di lokal. Pastikan `APP_DEBUG=false` di Railway.
- **OBS-02:** total buku besar Rp5.530.517.373,5 masih mengandung pecahan sen (berasal dari jurnal histori). Lihat juga DEF-17.
