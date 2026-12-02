# Team Agreement

> **Status: Disepakati tim (2 Desember 2026).** Isi diselaraskan dengan cara kerja yang terlihat di repo (satu branch `main`, commit berbahasa Indonesia, aturan [AGENTS.md](../AGENTS.md)). Berlaku setelah ditandatangani seluruh anggota pada §8.

**Proyek:** Bara Wear ERP — PT Bara Ritel Nusantara
**Anggota:** M1 Antonius898 (PO/PM/BA) · M2 Vicenzo (Lead AI Developer) · M3 Jrtrz (UI/UX & Frontend) · M4 GilbertChandra (QA & Deployment)
**Berlaku:** 28 Oktober 2026 (commit pertama repo) s.d. pengumpulan akhir

## 1. Tujuan bersama

1. Aplikasi ERP yang lulus skenario T-01..T-40 tanpa defect Critical/Major terbuka.
2. Semua aturan bisnis SR-xx diimplementasikan di **service layer** dan dibuktikan dengan evidence.
3. Dokumentasi (README, Decision Log, hasil uji, defect log, catatan AI, kontribusi) lengkap dan jujur.

## 2. Komunikasi

| Hal              | Kesepakatan                                                                                 |
| :--------------- | :------------------------------------------------------------------------------------------ |
| Kanal utama      | Grup WhatsApp kelompok                                                                      |
| Waktu respons    | Maksimal 12 jam pada hari kerja                                                             |
| Rapat rutin      | 2× seminggu, 30 menit, untuk progres, blocker, dan rencana                                  |
| Keputusan desain | Dicatat di [01_Decision_Log.md](01_Decision_Log.md) paling lambat 1 hari setelah disepakati |

## 3a. Prosedur approval (mengikuti RACI handout)

| Keputusan                                    | Pengusul              | Penyetuju (A)                               | Bukti                                             |
| :------------------------------------------- | :-------------------- | :------------------------------------------ | :------------------------------------------------ |
| Scope, prioritas F, acceptance criteria      | Siapa pun             | M1                                          | Catatan rapat / issue                             |
| Konflik SR & entri Decision Log              | Pemilik modul terkait | M1                                          | Entri di [01_Decision_Log.md](01_Decision_Log.md) |
| Perubahan data model / seeder                | M2 atau pemilik modul | M1 (A), dikerjakan M2                       | Migration + commit                                |
| Struktur layar / wireframe                   | Pemilik modul         | M3                                          | Screenshot / wireframe                            |
| Merge ke `main` untuk perubahan lintas modul | Pembuat perubahan     | Pemilik modul terdampak + M4 setelah retest | Commit + hasil T-xx                               |
| Deployment ke Railway                        | M2                    | M2 (dialihkan dari M4), retest oleh M4      | URL publik & akun uji tetap jalan                 |
| Reset database produksi (fitur Danger Zone)  | Siapa pun             | M4 + konfirmasi di grup                     | Catatan waktu reset                               |

## 3. Cara kerja kode

1. **Kepemilikan modul** mengikuti [05_Role_Assignment_Sheet.md](05_Role_Assignment_Sheet.md). Perubahan di modul orang lain dikabarkan dulu ke pemiliknya.
2. **Aturan arsitektur** mengikuti AGENTS.md: logika bisnis di `app/Services`, `DB::transaction()` untuk aksi multi-tabel, idempotensi aksi kritis, `decimal` untuk uang/qty, PPN per baris dibulatkan ke rupiah.
3. **Git:**
    - `git pull` sebelum mulai kerja; commit kecil dan sering.
    - Pesan commit dalam Bahasa Indonesia, menjelaskan _apa_ yang berubah (mis. "perbaiki nota kredit").
    - Perubahan besar atau lintas modul dibuat di branch `fitur/<nama>` lalu digabung setelah dicek satu anggota lain.
    - Jangan commit `.env`, kredensial, atau `DATABASE_URL`.
4. **Definition of Done** sebuah fitur:
    - Skenario T terkait dijalankan (normal & edge) dan hasilnya dicatat di dokumen hasil uji.
    - Tidak ada error di `npm run build`.
    - Perubahan skema disertai migration (bukan edit manual DB).
    - Keputusan yang menyimpang dari spesifikasi dicatat di Decision Log.

## 4. Penggunaan AI

1. AI boleh dipakai untuk kode, UI, seeder, pengujian, dan dokumentasi.
2. Setiap anggota mencatat penggunaannya di [04_AI_Tool_Usage_Note.md](04_AI_Tool_Usage_Note.md).
3. Output AI dibaca dan dipahami sebelum di-commit. Anggota yang meng-commit bertanggung jawab atas isinya.
4. Jangan menempelkan kredensial produksi atau data pribadi ke AI.

## 5. Pengujian & defect

1. Pengujian dijalankan di database terpisah (bukan database kerja/produksi).
2. Defect dicatat di [03_Defect_Log.md](03_Defect_Log.md) dengan ID, severity, langkah, evidence, dan PIC.
3. Defect Critical/Major diperbaiki oleh pemilik modul dalam 3 hari, lalu skenario terkait diuji ulang.

## 6. Pembagian beban & tenggat

| Milestone | Isi                                                                                                | Tenggat | PIC    |
| :-------- | :------------------------------------------------------------------------------------------------- | :------ | :----- |
| Minggu 1  | Scope, SR, dataset, wireframe; Role Assignment Sheet; Team Agreement; matriks SR–F–S–T             | 4 Nov 2026  | M1     |
| Minggu 2  | Sales/CRM, Purchase/Inventory, urutan dokumen, reservasi; commit dari keempat anggota; demo sprint | 11 Nov 2026 | M1, M2 |
| Minggu 3  | Accounting/Invoicing, POS, retur, integrasi; draft Decision Log; retest lintas modul               | 21 Nov 2026 | M3, M4 |
| Minggu 4  | Run T-01..T-40, defect log, URL publik, akun uji, repository, video, presentasi                    | 1 Des 2026  | M4     |

(Milestone mengikuti handout §9.)

## 7. Penyelesaian konflik

1. Perbedaan teknis dibahas dulu dengan pemilik modul. Bila belum sepakat, diputuskan di rapat rutin dengan voting mayoritas. Jika seri, keputusan diambil oleh M1 (pemegang A untuk Decision Log dan kebutuhan).
2. Anggota yang tidak memenuhi tenggat memberi kabar sebelum tenggat. Pekerjaan bisa dialihkan dengan persetujuan tim, dan pengalihan dicatat di tabel kontribusi.
3. Kontribusi dinilai dari commit, modul, skenario yang diuji, dan dokumen ([07_Kontribusi_dan_Riwayat_Commit.md](07_Kontribusi_dan_Riwayat_Commit.md)).

## 8. Tanda tangan

| Nama  | Tanda tangan | Tanggal |
| :---- | :----------- | :------ |
| Antonius Tanoto |              |         |
| Vicenzo |              |         |
| Joseph Tanamal |              |         |
| Gilbert Chandra |              |         |
