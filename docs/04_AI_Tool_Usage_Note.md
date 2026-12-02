# AI-Tool Usage Note

Proyek ini dibangun dengan pendekatan _vibe coding_. AI coding agent diberi konteks lewat [AGENTS.md](../AGENTS.md) (peran "Senior Full-Stack Developer Laravel/React/Inertia/ERP", aturan Service Pattern, `DB::transaction()`, idempotensi, presisi decimal, dan daftar "traps" ERP) serta [PRD.md](../PRD.md).

Handout §13 menyatakan penggunaan AI diharapkan dalam pendekatan vibe coding dan **setiap tool yang digunakan wajib disebutkan**. Catatan ini memisahkan **apa yang dihasilkan AI** dan **apa yang menjadi tanggung jawab tim**. Isi tabel §1 dan §3 dikonfirmasi tim pada 2-12-2026.

## 1. Alat yang dipakai

| Alat                                         | Dipakai oleh                                                             | Untuk                                               | Periode              |
| :------------------------------------------- | :----------------------------------------------------------------------- | :-------------------------------------------------- | :------------------- |
| Claude Code (desktop, model Claude Opus 5.5) | GilbertChandra                                                           | Fitur Reset Database, koneksi direct Neon           | 28 Okt - 21 Nov 2026 |
| Antigravity (model Gemini)                   | Semua anggota: Antonius Tanoto, Vicenzo, Joseph Tanamal, Gilbert Chandra | Kode, UI, dan seeder modul masing-masing (lihat §3) | 28 Okt – 21 Nov 2026 |
| Claude Sonnet                                | Sebagian anggota (pelengkap Antigravity/Gemini)                          | Kode dan UI modul masing-masing                     | 28 Okt – 21 Nov 2026 |

## 2. Rincian penggunaan yang tercatat (sesi Claude Code, 1 Desember 2026)

|  #  | Permintaan anggota                                                                                             | Output AI                                                                                                                                                                                                                        | Verifikasi oleh manusia                                         | Commit terkait                                                                            |
| :-: | :------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
|  1  | Tombol merah **Reset Database** di Dashboard Owner dengan peringatan dan wajib mengetik "CONFIRM"              | `DatabaseResetService` (`migrate:fresh --seed`, lock file-cache), method `resetDatabase` + route `POST /owner/reset-database` (Owner/Super Admin saja, validasi "CONFIRM" di server), modal Danger Zone di `Owner/Dashboard.jsx` | Build `npm run build` berhasil; dibaca & di-commit oleh anggota | `77c692e` "owner hapus database"                                                          |
|  2  | Reset memakai `DATABASE_URL_DIRECT` (Neon tanpa pooler), aktivitas lain tetap pooler                           | Koneksi `pgsql_direct` di `config/database.php`, perpindahan koneksi default sementara selama reset                                                                                                                              | Lint PHP & konfigurasi dicek; **belum diuji ke Neon produksi**  | `e2654e3`                                                                                 |
|  3  | Menjalankan & men-screenshot T-01..T-40                                                                        | Database QA terpisah `db_erpretail_qa`, skrip Playwright ([qa-scripts/](qa-scripts/)), 130+ screenshot di [evidence/](evidence/), pengecekan silang ke database                                                                  | Hasil wajib ditinjau ulang tim (lihat §4)                       | `3de7ba4` "update readme, decision log, hasil test" (skrip `docs/qa-scripts/` + evidence) |
|  4  | Menyusun README, Decision Log, hasil uji, defect log, catatan AI, role sheet, team agreement, tabel kontribusi | Dokumen di folder `docs/` dan `README.md`                                                                                                                                                                                        | Dilengkapi tim 2-12-2026                                        | `3de7ba4` "update readme, decision log, hasil test"                                       |

**Batasan yang dicatat AI selama sesi:**

- Satu percobaan T-25 salah input (nominal masuk ke kolom tanggal). Hasilnya tidak dipakai sebagai evidence T-25, tetapi dilaporkan sebagai temuan **DEF-08**.
- Handout skenario baru diberikan setelah pengujian selesai. Decision Log kemudian disusun ulang mengikuti SR-01..SR-24 dan format _Decision Defense_ handout.
- Peran M1–M4 diambil dari handout, tetapi pemetaan anggota ke M1–M4 awalnya disimpulkan dari riwayat commit, lalu **dikonfirmasi tim** pada 1-12-2026.

## 3. Penggunaan AI per anggota (diisi masing-masing)

| Anggota                               | Modul                                                              | Bagian yang dibantu AI (kode/UI/seeder/dokumen)                                                                                   | Bagian yang ditulis/diubah manual                                                 | Cara verifikasi                                                       |
| :------------------------------------ | :----------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------- | :-------------------------------------------------------------------- |
| Antonius Tanoto · Antonius898 (M1)    | Sales, CRM                                                         | Kode & UI modul Sales dan CRM (`ca8843c`, `ccea161`) dengan Antigravity/Gemini                                                    | Penyesuaian dan review output AI sebelum commit                                   | Pengujian bersama tim: T-05, T-06, T-09..T-12                         |
| Vicenzo (M2, Lead AI Developer)       | Purchase, Inventory, dataset, deployment                           | Kode, UI, migration & seeder Inventory/Purchase/dataset, konfigurasi Railway, dengan Antigravity/Gemini                           | Penyesuaian dan review output AI sebelum commit; review logika AI sesuai peran M2 | Pengujian bersama tim: T-07, T-08, T-13..T-16, T-19..T-22, T-35, T-36 |
| Joseph Tanamal · Jrtrz (M3)           | Accounting, Invoicing, Beranda                                     | Kode & UI Beranda App Switcher dan modul Accounting (`835f9a5`, `5da2be4`) dengan Antigravity/Gemini                              | Penyesuaian dan review output AI sebelum commit                                   | Pengujian bersama tim: T-17, T-18, T-23..T-28, T-33, T-34             |
| Gilbert Chandra · GilbertChandra (M4) | POS, Dashboard Owner, laporan pajak, analitik, user management, QA | Kode & UI POS, Dashboard Owner, laporan pajak, analitik, user management dengan Antigravity/Gemini; + Claude Code sesuai tabel §2 | Penyesuaian dan review output AI sebelum commit                                   | Pengujian bersama tim: T-01..T-04, T-29..T-32, T-37..T-40             |

## 3a. Contoh untuk presentasi & Refleksi 2 (handout §10 poin 5, §12)

Handout meminta contoh keluaran AI yang **UI-nya meyakinkan tetapi aturan bisnisnya salah**. Temuan pengujian berikut cocok dipakai (verifikasi asal kodenya di riwayat commit/AI masing-masing):

| Layar terlihat benar                                  | Aturan yang dilanggar                                                             | Bukti        | Status retest              |
| :---------------------------------------------------- | :-------------------------------------------------------------------------------- | :----------- | :------------------------- |
| Form Edit Pelanggan menampilkan "berhasil diperbarui" | SR-11/F-03: limit negatif harus ditolak; nilai −100.000 tersimpan sebagai 100.000 | T-06, DEF-01 | Belum (menunggu perbaikan) |
| Sales Order "berhasil dikonfirmasi" dan forecast rapi | SR-09: Available menjadi −1                                                       | T-14, DEF-16 | Belum                      |
| Laporan penutupan sesi POS "variance 0"               | SR-15/SR-17: kas & pendapatan dijurnal dua kali (Kas 439.600)                     | T-30, DEF-13 | Belum                      |
| Tombol "PAS" di kasir tampak berfungsi                | SR-15: kasir tidak bisa menerima uang pas / menutup sesi (`step=1000`)            | T-31, DEF-12 | Belum                      |

## 4. Kontrol kualitas atas output AI

1. Tidak ada kode AI yang di-merge tanpa dibaca anggota yang meng-commit.
2. Aturan bisnis (SR-xx) diuji lewat skenario T-xx. Hasil uji AI **wajib** ditinjau ulang secara manual minimal untuk skenario FAIL dan defect Critical/Major ([03_Defect_Log.md](03_Defect_Log.md)).
3. Data sensitif (password produksi, `DATABASE_URL`, API key) tidak dikirim ke AI. Kredensial yang muncul hanya akun demo dari seeder.
4. Keputusan desain yang diambil AI dicatat di [01_Decision_Log.md](01_Decision_Log.md) dan memerlukan persetujuan tim.

## 5. Pernyataan

Kami menyatakan penggunaan AI di atas sesuai kenyataan. Tanggung jawab atas kebenaran kode, data, dan hasil pengujian tetap pada tim.

| Nama            | Tanda tangan | Tanggal |
| :-------------- | :----------- | :------ |
| Antonius Tanoto |              |         |
| Vicenzo         |              |         |
| Joseph Tanamal  |              |         |
| Gilbert Chandra |              |         |
