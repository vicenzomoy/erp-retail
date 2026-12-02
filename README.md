# Bara Wear ERP — PT Bara Ritel Nusantara

Simulasi ERP berbasis web untuk ritel fashion omnichannel PT Bara Ritel Nusantara (merek **Bara Wear**). Alur bisnis, aturan, dan struktur UI meniru **Odoo Web 17.0**: App Switcher, tampilan List/Kanban/Form, status bar, dan smart button.

Sistem ini menghubungkan Sales/CRM, Inventory, Purchase, Accounting/Invoicing, Point of Sale, serta Dashboard Owner/Auditor dalam satu database PostgreSQL.

| Dokumen | Isi |
| :--- | :--- |
| [docs/01_Decision_Log.md](docs/01_Decision_Log.md) | Seluruh konflik SR-01..SR-24 dalam format *Decision Defense* + keputusan implementasi |
| [docs/02_Hasil_Pengujian_T01-T40.md](docs/02_Hasil_Pengujian_T01-T40.md) | Expected vs actual, pass/fail, dan evidence T-01 s.d. T-40 |
| [docs/03_Defect_Log.md](docs/03_Defect_Log.md) | Daftar defect hasil pengujian |
| [docs/04_AI_Tool_Usage_Note.md](docs/04_AI_Tool_Usage_Note.md) | Catatan penggunaan AI tools |
| [docs/05_Role_Assignment_Sheet.md](docs/05_Role_Assignment_Sheet.md) | Pembagian peran anggota tim |
| [docs/06_Team_Agreement.md](docs/06_Team_Agreement.md) | Kesepakatan kerja tim |
| [docs/07_Kontribusi_dan_Riwayat_Commit.md](docs/07_Kontribusi_dan_Riwayat_Commit.md) | Tabel kontribusi dan riwayat commit seluruh anggota |
| [spesifikasi_fitur_dan_skenario_pengujian.md](spesifikasi_fitur_dan_skenario_pengujian.md) | Spesifikasi F-01..F-25, layar S-01..S-20, skenario T-01..T-40 |
| [PRD.md](PRD.md) · [AGENTS.md](AGENTS.md) | Kebutuhan produk dan aturan arsitektur/vibe coding |

## Tim & kepemilikan modul

| Peran (handout) | Anggota | Modul |
| :--- | :--- | :--- |
| M1 · Product Owner / PM / Business Analyst | Antonius898 | Sales, CRM, Decision Log |
| M2 · Lead AI Developer | Vicenzo | Purchase, Inventory (lead), dataset |
| M3 · UI/UX & Frontend Lead | Jrtrz | Accounting, Invoicing |
| M4 · QA & Deployment Lead | GilbertChandra | Point of Sale, Inventory (co-owner), pengujian |

**Perubahan kepemilikan/peran** (wajib dicatat di README menurut handout §1): deployment Railway **dialihkan resmi dari M4 ke M2 (Vicenzo)**, M4 tetap menguji ulang setelah deploy; Beranda App Switcher (F-01) dibuat M3 (Jrtrz); beberapa perbaikan Accounting (nota kredit, laporan pajak) dan Purchase (persetujuan PO) dikerjakan M4 (GilbertChandra). Rincian di [docs/05_Role_Assignment_Sheet.md](docs/05_Role_Assignment_Sheet.md). Pemetaan anggota → M1–M4 sudah dikonfirmasi tim (1-12-2026).

---

## 1. Tech Stack

| Lapisan | Teknologi |
| :--- | :--- |
| Backend | Laravel 13 (PHP 8.4), Service Pattern (`app/Services/*`), `DB::transaction()` untuk setiap aksi multi-tabel |
| Frontend | React 18 + Inertia.js 2 + Tailwind CSS 3 (build dengan Vite 7) |
| Database | PostgreSQL (lokal: Laragon PostgreSQL 18; produksi: **Neon** PostgreSQL) |
| Deployment | **Railway** (aplikasi) + **Neon** (database; pooler untuk operasi harian, koneksi *direct* untuk reset database) |

---

## 2. Cara Menjalankan

### 2.1 Lokal (Windows + Laragon)

Prasyarat: PHP **8.4** (ekstensi `pdo_pgsql`), Composer, Node.js 20+, PostgreSQL.

1. Pasang dependensi:
   ```powershell
   composer install
   ```
   ```powershell
   npm install
   ```
2. Salin `.env.example` menjadi `.env`, lalu atur koneksi PostgreSQL:
   ```dotenv
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=db_erpretail
   DB_USERNAME=postgres
   DB_PASSWORD=...
   DB_SSLMODE=prefer   # lokal tanpa SSL
   SESSION_DRIVER=database
   CACHE_STORE=database
   QUEUE_CONNECTION=database
   ```
3. Buat key aplikasi, migrasi, dan seed baseline:
   ```powershell
   php artisan key:generate
   ```
   ```powershell
   php artisan migrate:fresh --seed
   ```
4. Build aset dan jalankan server:
   ```powershell
   npm run build
   ```
   ```powershell
   php artisan serve
   ```
   Untuk pengembangan dengan hot reload, pakai `composer run dev`. Perintah ini menjalankan `php artisan serve`, queue, log, dan Vite sekaligus.

> Pastikan `php -v` menunjukkan 8.4. Jika PATH masih menunjuk ke PHP 8.2, Composer akan menolak berjalan (*platform check*). Di Laragon, pilih PHP 8.4 lewat menu **PHP → Version**.

### 2.2 Akun demo (hasil seeder `AppInitialSeeder`)

Semua akun memakai password default seeder `password`. **Ganti password ini di lingkungan produksi.**

| Email | Nama | Peran |
| :--- | :--- | :--- |
| `owner.demo@barawear.com` | H. Bara Pratama | Owner |
| `sales.demo@barawear.com` | Siti Rahma | Sales |
| `warehouse.demo@barawear.com` | Budi Santoso | Warehouse |
| `finance.demo@barawear.com` | Doni Hendra | Finance |
| `cashier.demo@barawear.com` | Maya Sari | Cashier |
| `procurement.demo@barawear.com` | Ahmad Reza | Procurement |
| `superadmin.demo@barawear.com` | Super Admin | Super Admin (Owner + Manajemen User) |
| `auditor.demo@barawear.com` | Auditor | Auditor (read-only + Audit Trail) |

### 2.3 Deployment (Railway + Neon)

Variabel lingkungan minimum di Railway:

```dotenv
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:...
APP_URL=https://<domain-railway>
DB_CONNECTION=pgsql
DATABASE_URL=postgresql://...-pooler.../neondb?sslmode=require       # pooler: semua aktivitas harian
DATABASE_URL_DIRECT=postgresql://.../neondb?sslmode=require          # tanpa pooler: hanya untuk Reset Database
```

- Koneksi `pgsql` membaca `DATABASE_URL` (pooler Neon).
- Koneksi `pgsql_direct` di [config/database.php](config/database.php) membaca `DATABASE_URL_DIRECT`. Koneksi ini hanya dipakai oleh [DatabaseResetService](app/Services/Owner/DatabaseResetService.php) karena perintah DDL `migrate:fresh` tidak bisa berjalan lewat pooler.
- PHP 8.4 sudah dikunci di `composer.json`. HTTPS dan *trusted proxies* sudah diaktifkan untuk Railway.

### 2.4 Reset database ke data awal

Owner/Super Admin → **Dashboard Owner** → kotak merah **Danger Zone** di bagian paling bawah → **Reset Database** → ketik `CONFIRM`.

Perintah ini menjalankan `migrate:fresh --seed` lewat koneksi direct. Semua transaksi, jurnal, audit log, dan sesi login akan terhapus, lalu semua pengguna otomatis logout.

### 2.5 Menjalankan ulang pengujian T-01..T-40

Skrip otomasi (Playwright + Microsoft Edge) yang dipakai untuk menghasilkan evidence ada di [docs/qa-scripts/](docs/qa-scripts/). Petunjuknya ada di [docs/02_Hasil_Pengujian_T01-T40.md](docs/02_Hasil_Pengujian_T01-T40.md#cara-menjalankan-ulang).

---

## 3. Arsitektur

```mermaid
flowchart LR
    subgraph Browser["Browser (React + Inertia.js)"]
        UI["Pages per modul<br/>Home · Sales · CRM · Inventory · Purchase<br/>Accounting/Invoicing · POS · Owner · Auditor · Settings"]
        CMP["Komponen Odoo-like<br/>StatusBar · SmartButton · List/Kanban/Form"]
    end

    subgraph Laravel["Laravel 13 (Railway)"]
        MW["Middleware<br/>auth · EnsureAppAccess (RBAC + audit 403)<br/>EnsureAuditorReadOnly"]
        CTRL["Controllers (tipis)<br/>validasi request → panggil service"]
        SVC["Services (logika bisnis, DB::transaction)<br/>SalesOrderService · CrmLeadService · CustomerReturnService<br/>DeliveryOrderService · ReceiptService · InternalTransferService<br/>StockService · StockReservationService<br/>PurchaseOrderService · VendorBillService · CustomerInvoiceService<br/>PaymentService · GeneralLedgerService · TaxCalculationService<br/>PosService · PosCashShortageService<br/>OwnerDashboardService · SalesAnalyticsService · DatabaseResetService"]
        MOD["Eloquent Models + AuditLog"]
    end

    subgraph Neon["Neon PostgreSQL"]
        POOL[("Pooler endpoint<br/>DATABASE_URL")]
        DIRECT[("Direct endpoint<br/>DATABASE_URL_DIRECT")]
    end

    UI -- "Inertia request (XHR + CSRF)" --> MW --> CTRL --> SVC --> MOD
    MOD -- "koneksi pgsql (operasi harian)" --> POOL
    SVC -. "pgsql_direct (Reset Database saja)" .-> DIRECT
    CTRL -- "Inertia::render(props)" --> UI
```

Prinsip yang dipegang (lihat [AGENTS.md](AGENTS.md)):

- **Service pattern**: controller hanya memvalidasi lalu memanggil service. Aturan ERP (ATP, three-way match, delivered-based invoicing, idempotensi, PPN per baris) ada di `app/Services`.
- **Transaksi atomik**: konfirmasi order, validasi pengiriman/penerimaan, posting faktur/tagihan, pembayaran, dan penutupan sesi POS dibungkus `DB::transaction()` dengan `lockForUpdate()` pada baris kritis.
- **Idempotensi**: kolom `idempotency_key` pada dokumen kritis. Aksi ulang dikembalikan sebagai *no-op* dan dicatat `DUPLICATE` di `audit_logs`.
- **Presisi**: semua nilai uang/qty memakai `decimal`. PPN 11% dihitung per baris dan dibulatkan ke rupiah.

### 3.1 Alur bisnis end-to-end

```mermaid
flowchart LR
    subgraph O2C["Order to Cash"]
        L[Lead CRM] --> Q[Quotation] -->|"konfirmasi: cek diskon di atas 10% dan credit limit"| SO[Sales Order]
        SO -->|"reservasi stok"| DO[Delivery Order] -->|"validasi parsial"| BO[Backorder]
        DO -->|"COGS D5000/K1200"| INV["Customer Invoice<br/>qty = delivered"] --> PAY1[Payment In]
    end
    subgraph P2P["Procure to Pay"]
        RFQ --> PO[Purchase Order] --> RC["Receipt + QC<br/>accepted/rejected"] --> VB["Vendor Bill<br/>3-way match"] --> PAY2[Payment Out]
    end
    subgraph POSFLOW["Point of Sale"]
        S1["Open Session + float"] --> CK["Checkout<br/>validasi stok gerai"] --> RCPT["Paid Receipt + jurnal"] --> S2["Close Session<br/>counted vs expected"]
    end
    subgraph RET["Return"]
        INV --> RT["Return Request maks 14 hari"] --> QC[Return Inspection] --> CN[Credit Note]
    end
```

---

## 4. Diagram Data (inti)

Diagram berikut diturunkan dari *foreign key* di database (hasil `migrate:fresh`). Tabel pendukung (`sessions`, `cache`, `jobs`, dll.) tidak ditampilkan.

```mermaid
erDiagram
    roles ||--o{ users : "role_id"
    roles ||--o{ role_permissions : ""
    roles ||--o{ role_app_access : ""
    users ||--o{ audit_logs : "actor_user_id"

    payment_terms ||--o{ contacts_customers : ""
    payment_terms ||--o{ contacts_vendors : ""
    contacts_vendors ||--o{ products : "default_vendor"
    contacts_vendors ||--o{ vendor_pricelist : ""
    products ||--o{ vendor_pricelist : "variant_sku"
    products ||--o{ opening_stock : ""
    warehouses_locations ||--o{ stock_ledger : "location_code"
    products ||--o{ stock_ledger : "variant_sku"
    products ||--o{ stock_reservations : ""

    contacts_customers ||--o{ crm_leads : ""
    crm_leads ||--o{ crm_lead_quotation_links : ""
    sales_orders ||--o{ crm_lead_quotation_links : ""
    contacts_customers ||--o{ sales_orders : ""
    sales_orders ||--|{ sales_order_lines : ""
    sales_order_lines ||--o{ stock_reservations : "so_line_id"
    sales_orders ||--o{ delivery_orders : ""
    delivery_orders ||--o{ delivery_orders : "parent_delivery_id (backorder)"
    delivery_orders ||--|{ delivery_order_lines : ""
    sales_orders ||--o{ customer_invoices : ""
    customer_invoices ||--|{ customer_invoice_lines : ""
    delivery_order_lines ||--o{ customer_invoice_lines : "delivery_order_line_id"
    customer_invoices ||--o{ customer_returns : ""
    customer_returns ||--|{ customer_return_lines : ""
    customer_returns ||--o{ credit_notes : ""
    credit_notes ||--|{ credit_note_lines : ""

    contacts_vendors ||--o{ purchase_orders : ""
    purchase_orders ||--|{ purchase_order_lines : ""
    purchase_orders ||--o{ receipts : ""
    receipts ||--|{ receipt_lines : ""
    purchase_order_lines ||--o{ receipt_lines : "po_line_id"
    purchase_orders ||--o{ vendor_bills : ""
    receipts ||--o{ vendor_bills : "receipt_id"
    vendor_bills ||--|{ vendor_bill_lines : ""
    receipt_lines ||--o{ vendor_bill_lines : "receipt_line_id"

    warehouses_locations ||--o{ pos_sessions : ""
    pos_sessions ||--o{ pos_orders : ""
    pos_orders ||--|{ pos_order_lines : ""

    warehouses_locations ||--o{ internal_transfers : "from / to"
    internal_transfers ||--|{ internal_transfer_lines : ""

    journal_entries ||--|{ journal_lines : ""
    chart_of_accounts ||--o{ journal_lines : "account_code"
    journal_entries ||--o{ customer_invoices : "journal_entry_id"
    journal_entries ||--o{ vendor_bills : ""
    journal_entries ||--o{ credit_notes : ""
    journal_entries ||--o{ payments : ""
    journal_entries ||--o{ pos_orders : ""
    journal_entries ||--o{ stock_ledger : ""
    payments ||--o{ payment_allocations : ""
    chart_of_accounts ||--o{ payments : "bank_account_code"
```

Akun GL utama: `1010` Kas · `1020` Bank · `1100` Piutang Usaha · `1200` Persediaan · `1300` PPN Masukan · `1400` Stock Interim Received · `2100` Utang Usaha · `2200` PPN Keluaran · `4000` Penjualan Grosir · `4010` Penjualan POS · `4200` Selisih Pembulatan POS · `5000` Beban Pokok Penjualan.

---

## 5. Struktur Folder Penting

```
app/Http/Controllers/<Modul>/   controller tipis per modul
app/Http/Middleware/            EnsureAppAccess (RBAC), EnsureAuditorReadOnly
app/Services/<Modul>/           logika bisnis & aturan SR-xx
database/migrations/            skema (decimal, FK ketat)
database/seeders/               RetailDatasetSeeder (baseline), AppInitialSeeder (peran/user/transaksi awal),
                                LegacySalesSeeder & LegacyAccountingSeeder (data historis 12 bulan)
resources/js/Pages/<Modul>/     halaman Inertia
docs/                           dokumentasi proyek, evidence pengujian, skrip QA
```
