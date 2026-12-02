# Role Assignment Sheet

**Acuan:** Student Scenario Handout §1 "Peran dan tanggung jawab kelompok" (M1–M4) dan Matriks RACI.
**Pemetaan anggota → M1–M4** disusun dengan mencocokkan modul di handout dengan modul yang dibangun tiap anggota menurut riwayat commit. Status: **pemetaan dikonfirmasi tim (1-12-2026)**; nama lengkap diisi tim (2-12-2026), termasuk NIM.

## 1. Anggota, peran, dan modul

| Peran handout | Anggota (akun Git) | Nama lengkap / NIM | Peran fungsional | Kepemilikan modul | Tanggung jawab dominan | F (handout) | T (handout) |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **M1** | Antonius898 | Antonius Tanoto / 03081240008 | Product Owner + Project Manager + Business Analyst | Sales; CRM | Prioritas SR/F, konflik, scope, flow, **Decision Log**, demo Sales | SR-01–SR-11; F-03, F-05–F-07, F-11 | T-05–T-06, T-09–T-12 |
| **M2** | Vicenzo | Vicenzo / 03081240005 | Lead AI Developer | Purchase; Inventory (lead) | Integrasi data, reservasi, penerimaan, transfer, review logika AI | F-04, F-08, F-09, F-12, F-13, F-20 | T-07–T-08, T-13–T-16, T-19–T-22, T-35–T-36 |
| **M3** | Jrtrz | Joseph Tanamal / 03081240009 | UI/UX dan Frontend Lead | Accounting; Invoicing | Struktur Odoo, invoice, bill, payment, ledger, akses | F-10, F-14–F-16, F-19, F-23 | T-17–T-18, T-23–T-28, T-33–T-34 |
| **M4** | GilbertChandra | Gilbert Chandra / 03081240007 | QA dan Deployment Lead | Point of Sale; Inventory (co-owner) | Kasir, closing, dashboard, audit, pengujian end-to-end, link publik | F-01, F-02, F-17, F-18, F-21, F-22, F-24 | T-01–T-04, T-29–T-32, T-37–T-40 |

Dasar pemetaan dari commit: Antonius898 membuat modul Sales & CRM (`ca8843c`, `ccea161`). Vicenzo membuat Inventory & Purchase serta dataset (`e2c2698`, `d6777f7`, `1dc851b`). Jrtrz membuat Beranda & Accounting (`835f9a5`, `5da2be4`). GilbertChandra membuat POS, Dashboard Owner, dan menjalankan pengujian T-01..T-40 (`5d1fcbe`, `64cf6ca`).

## 2. Perubahan kepemilikan/peran yang perlu dicatat (handout: "catat perubahan kepemilikan/peran pada README")

| Area | Pemilik menurut handout | Dikerjakan nyata oleh (commit) | Catatan |
| :--- | :--- | :--- | :--- |
| Deployment (Railway + Neon) | M4 (A/R) | Vicenzo/M2: `7f23568`…`6634fc9` (Vercel → Railway, PHP 8.4, HTTPS); GilbertChandra/M4: `e2654e3` (koneksi direct Neon) | **Dialihkan resmi ke M2** (dikonfirmasi tim 2-12-2026); M4 tetap menguji ulang setelah deploy |
| Beranda App Switcher & RBAC (F-01, F-02) | M4 | Jrtrz/M3: `835f9a5`; GilbertChandra/M4: `8db8932`, `84ddcb8` (Super Admin, Auditor) | Kontribusi bersama |
| Nota Kredit / retur (F-19) | M3 | GilbertChandra/M4: `d9f909e` (perbaikan) | Bantuan lintas anggota |
| Laporan pajak (F-23) | M3 | GilbertChandra/M4: `3390e93` | Bantuan lintas anggota |
| Persetujuan PO (F-12) | M2 | GilbertChandra/M4: `34916a4` | Bantuan lintas anggota |
| Dashboard Owner (F-21) | M4 | GilbertChandra/M4: `64cf6ca` | Sesuai handout |
| Perbaikan lintas modul (Sales, CRM, Accounting, Auditor) | Pemilik masing-masing | Vicenzo/M2: "perbaikan …", `6a7faf6` (role Auditor) | Bantuan lintas anggota |

## 3. Matriks RACI (handout §1)

R = pelaksana · A = satu penanggung jawab keputusan · C = dimintai masukan · I = diberi informasi · A/R = pemegang A sekaligus pelaksana.

| Aktivitas | M1 PO/BA (Antonius898) | M2 AI Lead (Vicenzo) | M3 UI/UX (Jrtrz) | M4 QA/Deploy (GilbertChandra) |
| :--- | :---: | :---: | :---: | :---: |
| Analisis kebutuhan & acceptance | A/R | C | C | I |
| Data model & dataset | A | R | C | C |
| Implementasi wireframe | C | C | A/R | R |
| Pembangunan modul | A | R | R | R |
| Pengujian integrasi & aturan | C | R | R | A/R |
| Decision Log | A/R | C | C | C |
| Deployment | I | C | C | A/R |
| Demo video & presentasi | A/R | R | R | R |

## 4. Peran pengguna aplikasi (enam role wajib, §8) + tambahan

| Peran sistem | Akun uji | Modul |
| :--- | :--- | :--- |
| Sales | sales.demo | CRM, Sales; Inventory read-only |
| Warehouse | warehouse.demo | Inventory |
| Finance | finance.demo | Accounting/Invoicing, Settings |
| Cashier | cashier.demo | Point of Sale |
| Procurement | procurement.demo | Purchase; Inventory read-only |
| Owner | owner.demo | Semua modul + Dashboard Owner & persetujuan diskon |
| *Super Admin (tambahan, DI-03)* | superadmin.demo | Setara Owner + Manajemen User |
| *Auditor (tambahan, DI-03)* | auditor.demo | Audit Trail (read-only) |

## 5. Persetujuan

| Peran | Nama | Tanda tangan | Tanggal |
| :--- | :--- | :--- | :--- |
| M1 | | | |
| M2 | | | |
| M3 | | | |
| M4 | | | |
