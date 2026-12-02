# Kontribusi Anggota & Riwayat Commit

Sumber data: `git log` branch `main` (62 commit, 28 Okt – 1 Des 2026). Statistik baris dihitung dengan `git log --author=<nama> --shortstat`. Angka ini ikut menghitung file hasil build dan seeder besar, jadi **bukan** ukuran tunggal bobot kerja.
Peran M1–M4 dan pembagian F/T mengikuti handout §1, dan pemetaan anggota → M sudah dikonfirmasi tim (lihat [05_Role_Assignment_Sheet.md](05_Role_Assignment_Sheet.md)). Nama lengkap dikonfirmasi tim (2-12-2026).

## 1. Tabel kontribusi (format handout §10: anggota, role, modul, F dibuat, T diuji, commit kunci)

| Anggota | Role | Modul | F dibuat | T diuji (tanggung jawab handout) · hasil 1-12-2026 | Commit | +/− baris | Commit kunci |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **Antonius898** (Antonius Tanoto) | **M1** PO + PM + BA | Sales; CRM | F-03, F-05, F-06, F-07, F-11 | T-05 ✅, T-06 ❌, T-09 ❌, T-10 ✅, T-11 ✅, T-12 ✅ | 2 | +7.116 / −9 | `ca8843c` modul Sales · `ccea161` modul CRM |
| **Vicenzo** (Vicenzo) | **M2** Lead AI Developer | Purchase; Inventory (lead) · dataset & seeder · deployment Railway (lihat perubahan kepemilikan) | F-04, F-08, F-09, F-12, F-13, F-20 (+ role Auditor, F-22) | T-07 ✅, T-08 ✅, T-13 ✅, T-14 ❌, T-15 ✅, T-16 ✅, T-19 ✅, T-20 ✅, T-21 ✅, T-22 ✅, T-35 ✅, T-36 ✅ | 39 | +66.632 / −9.216 | `cc96b06` Initial commit · `1dc851b` tabel & seeder dataset awal · `e2c2698` modul Inventory · `d6777f7` modul Purchase · `a9a3127` alur RFQ → konfirmasi · `e3189ac` riwayat pergerakan stok · `6a7faf6` role Auditor · `2f5e1b0`/`540f930` PHP 8.4 & HTTPS untuk Railway |
| **Jrtrz** (Joseph Tanamal) | **M3** UI/UX & Frontend Lead | Accounting; Invoicing · Beranda App Switcher | F-10, F-14, F-15, F-16, F-19, F-23 (+ F-01 beranda) | T-17 ✅, T-18 ✅, T-23 ✅, T-24 ✅, T-25 ✅, T-26 ✅, T-27 ✅, T-28 ✅, T-33 ✅, T-34 ✅ | 2 | +8.566 / −198 | `835f9a5` Beranda App Switcher · `5da2be4` modul Accounting |
| **GilbertChandra** (Gilbert Chandra) | **M4** QA & Deployment Lead | Point of Sale; Inventory (co-owner) · Dashboard Owner · analitik · Super Admin/Auditor · Reset Database | F-01 (RBAC tambahan), F-02, F-17, F-18, F-21, F-22, F-24 (+ bantuan F-12 persetujuan PO, F-19 nota kredit, F-23 laporan pajak) | T-01 ✅, T-02 ✅, T-03 ✅, T-04 ✅, T-29 ✅, T-30 ❌, T-31 ❌, T-32 ✅, T-37 ✅, T-38 ❌, T-39 ✅, T-40 ✅ · **eksekusi seluruh T-01..T-40 (dibantu AI)** | 20 | +18.454 / −743 (tanpa commit dokumentasi `3de7ba4`) | `5d1fcbe` membuat POS · `64cf6ca` dashboard Owner · `3390e93` lapor pajak · `9005cfc` data penjualan 1 tahun & analisis musiman · `34916a4` persetujuan PO · `7f8c705` selisih POS · `a73b866` stok tidak boleh minus · `d9f909e` nota kredit · `8db8932` user superadmin · `77c692e` reset database · `e2654e3` koneksi direct Neon |

Catatan:
- Kolom "T diuji" memakai pembagian tanggung jawab dari handout. Eksekusi aktual T-01..T-40 tanggal 1-12-2026 dilakukan sekali untuk seluruh skenario lewat sesi AI yang diminta GilbertChandra (M4, QA Lead). Setiap pemilik modul **wajib meninjau ulang** hasil skenario miliknya, terutama yang ❌ (lihat [02_Hasil_Pengujian_T01-T40.md](02_Hasil_Pengujian_T01-T40.md)).
- Antonius898 dan Jrtrz masing-masing hanya memiliki 2 commit. Handout §11 menyebut nilai individu dapat disesuaikan berdasarkan commit history. Pastikan kontribusi lain (analisis, Decision Log, wireframe, pengujian) didokumentasikan atau di-commit atas nama masing-masing.
- Banyak modul awal kemudian diperbaiki anggota lain dalam commit "perbaikan …". Rinciannya ada di §2 Role Assignment Sheet.

## 2. Ringkasan commit per anggota

| Anggota | Jumlah commit | Commit pertama | Commit terakhir |
| :--- | :---: | :--- | :--- |
| Vicenzo | 39 | 2026-10-28 | 2026-11-21 |
| GilbertChandra | 20 | 2026-11-04 | 2026-12-01 |
| Antonius898 | 2 | 2026-11-04 | 2026-11-05 |
| Jrtrz | 2 | 2026-11-05 | 2026-11-05 |
| **Total** | **63** | | |

## 3. Riwayat commit lengkap (kronologis)

Regenerasi tabel ini dengan perintah:

```powershell
git log --reverse --date=short --format="%h | %ad | %an | %s"
```

| No | Hash | Tanggal | Penulis | Pesan commit |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `cc96b06` | 2026-10-28 | Vicenzo | Initial commit |
| 2 | `1dc851b` | 2026-10-28 | Vicenzo | Menambahkan tabel dan seeder dataset awal |
| 3 | `6ce90fe` | 2026-10-30 | Vicenzo | setup database |
| 4 | `b370fc8` | 2026-11-03 | Vicenzo | Update database.php agar bisa connect ke PostgreSQL cloud |
| 5 | `e2c2698` | 2026-11-03 | Vicenzo | modul Inventory |
| 6 | `651cc4c` | 2026-11-04 | Vicenzo | Perbaikan modul inventory |
| 7 | `5d1fcbe` | 2026-11-04 | GilbertChandra | membuat POS |
| 8 | `ca8843c` | 2026-11-04 | Antonius898 | Menambahkan modul Sales |
| 9 | `835f9a5` | 2026-11-05 | Jrtrz | Beranda App Switcher |
| 10 | `5da2be4` | 2026-11-05 | Jrtrz | modul Accounting |
| 11 | `ccea161` | 2026-11-05 | Antonius898 | Menambahkan modul CRM |
| 12 | `d6777f7` | 2026-11-05 | Vicenzo | menambahkan modul Purchase |
| 13 | `e3189ac` | 2026-11-06 | Vicenzo | menambahkan riwayat pergerakan pada modul Inventaris |
| 14 | `03bb30a` | 2026-11-07 | Vicenzo | perbaikan dashboard modul Inventory |
| 15 | `e9797b4` | 2026-11-07 | Vicenzo | Perbaikan dataset awal & modul Inventory |
| 16 | `a9a3127` | 2026-11-07 | Vicenzo | perbaiki flow Purchase, harusnya buat RFQ dulu baru bisa konfirmasi |
| 17 | `3fa2874` | 2026-11-07 | Vicenzo | menambahkan menu 'Produk & Stok' pada modul Purchase |
| 18 | `9f4b187` | 2026-11-07 | Vicenzo | perbaikan minor modul Purchase |
| 19 | `dcbddad` | 2026-11-07 | Vicenzo | hilangkan button buat Penerimaan pada modul Inventory dan perbaikan pada Buat RFQ Baru pada modul Purchase |
| 20 | `bd47af5` | 2026-11-08 | Vicenzo | perbaiki menu samping modul Inventory |
| 21 | `87e366d` | 2026-11-11 | Vicenzo | Improvement |
| 22 | `e4b3a67` | 2026-11-11 | Vicenzo | hilangkan profile bawaan laravel |
| 23 | `823d9af` | 2026-11-11 | Vicenzo | hapus file yang tidak dipakai |
| 24 | `90f0dfb` | 2026-11-11 | Vicenzo | perbaikan minor |
| 25 | `64cf6ca` | 2026-11-11 | GilbertChandra | perbarui dashboard owner |
| 26 | `698ae7a` | 2026-11-13 | Vicenzo | perbaikan ui |
| 27 | `3390e93` | 2026-11-13 | GilbertChandra | lapor pajak |
| 28 | `135320a` | 2026-11-15 | GilbertChandra | peringatan stok menipis gerai TOKO-PKU di overview inventory |
| 29 | `1dac1bf` | 2026-11-15 | GilbertChandra | perbarui tampilan produk&stok di inventory |
| 30 | `9005cfc` | 2026-11-15 | GilbertChandra | buat data penjualan 1 tahun dan analisis penjualan per musim |
| 31 | `0621b18` | 2026-11-15 | Vicenzo | chore: update contributor graph |
| 32 | `14542c4` | 2026-11-15 | GilbertChandra | selaraskan data historis |
| 33 | `b789383` | 2026-11-15 | Vicenzo | chore: refresh repository stats |
| 34 | `1e0eea0` | 2026-11-15 | Vicenzo | perbaikan nama class seeder |
| 35 | `6a7faf6` | 2026-11-16 | Vicenzo | menambah role auditor dan perbaikan beberapa modul |
| 36 | `56c292d` | 2026-11-16 | Vicenzo | perbaikan |
| 37 | `bd29502` | 2026-11-18 | Vicenzo | perbaikan |
| 38 | `a416378` | 2026-11-18 | GilbertChandra | filter accounting |
| 39 | `435bca5` | 2026-11-18 | GilbertChandra | Merge branch 'main' of https://github.com/vicenzomoy/erp-retail |
| 40 | `34916a4` | 2026-11-19 | GilbertChandra | persetujuan PO dan notifikasi persetujuan PO |
| 41 | `50c1d32` | 2026-11-19 | GilbertChandra | cetak surat jalan |
| 42 | `7f8c705` | 2026-11-19 | GilbertChandra | selisih POS dan perkiraan |
| 43 | `a73b866` | 2026-11-19 | GilbertChandra | perbarui stok tidak boleh minus |
| 44 | `d9f909e` | 2026-11-19 | GilbertChandra | perbaiki nota kredit |
| 45 | `8db8932` | 2026-11-20 | GilbertChandra | tambah user "superadmin" |
| 46 | `84ddcb8` | 2026-11-20 | GilbertChandra | tambah auditor pada settings |
| 47 | `7f23568` | 2026-11-20 | Vicenzo | Add Vercel deployment configuration and API entry point |
| 48 | `cd6b6f0` | 2026-11-20 | Vicenzo | Update vercel.json |
| 49 | `1877cd8` | 2026-11-20 | Vicenzo | Update vercel.json |
| 50 | `b9febed` | 2026-11-20 | Vicenzo | Upgrade vercel-php runtime version to fix Node.js deprecated error |
| 51 | `e999367` | 2026-11-20 | Vicenzo | Update versi runtime vercel php |
| 52 | `e7a7b24` | 2026-11-20 | Vicenzo | Update database.php |
| 53 | `008c21d` | 2026-11-21 | Vicenzo | Update database.php |
| 54 | `11c591b` | 2026-11-21 | Vicenzo | hapus public/build dari gitignore |
| 55 | `f098c90` | 2026-11-21 | Vicenzo | update |
| 56 | `2f5e1b0` | 2026-11-21 | Vicenzo | Specify PHP 8.4 for Railway build |
| 57 | `3d58416` | 2026-11-21 | Vicenzo | Update PHP requirement to 8.4 in composer.json |
| 58 | `540f930` | 2026-11-21 | Vicenzo | Force HTTPS and trust proxies for Railway |
| 59 | `6634fc9` | 2026-11-21 | Vicenzo | update composer |
| 60 | `77c692e` | 2026-12-01 | GilbertChandra | owner hapus database |
| 61 | `9cb39e1` | 2026-12-01 | GilbertChandra | Merge branch 'main' of https://github.com/vicenzomoy/erp-retail |
| 62 | `e2654e3` | 2026-12-01 | GilbertChandra | menambahkan DATABASE_URL_DIRECT ke .env |
| 63 | `3de7ba4` | 2026-12-01 | GilbertChandra | update readme, decision log, hasil test |
