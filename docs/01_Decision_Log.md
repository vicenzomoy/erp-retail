# Decision Log — Konflik Pemangku Kepentingan & Keputusan Desain

**Sumber:** *Student Scenario Handout — PT Bara Ritel Nusantara* (24SI2 Group 06 Retail), §2 tabel SR-01..SR-24, §6 fitur, §7 skenario, §10 format *Decision Defense*.
**Format (wajib, handout §10):** Problem/conflict (SR) → Options considered → Decision + F/S → Trade-off & who is worse off (+ mitigasi) → Evidence (T). Ditambah *risiko bila pilihan dibalik* (presentasi §4).
**Status:** Diterapkan = sudah ada di kode dan terbukti T-xx · Revisi = keputusan benar tetapi implementasi belum sesuai (lihat defect) · Open = perlu keputusan tim.
**Penanggung jawab Decision Log (A/R):** M1 — PO/BA (lihat [05_Role_Assignment_Sheet.md](05_Role_Assignment_Sheet.md)).

Bagian A berisi konflik antar-pemangku kepentingan dari SR. Bagian B berisi keputusan implementasi yang menyimpang dari atau menafsirkan handout.

---

## A. Konflik pemangku kepentingan (SR)

### Ringkasan

| ID | Konflik (SR) | Keputusan | Pihak dirugikan | Bukti | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| DL-01 | SR-01 vs SR-02: kapan invoice dibuat | Invoice berbasis *delivered-not-yet-invoiced* | Rizal (Manajer Sales) | T-17 ✅, T-18 ✅ | Diterapkan |
| DL-02 | SR-03 vs SR-04: POS jual saat stok 0 | Blokir; Available tidak boleh negatif | Laila (Kepala Toko) | T-32 ✅ | Diterapkan |
| DL-03 | SR-05 vs SR-06: bayar PO penuh di muka | Bayar hanya atas Vendor Bill dari accepted receipt | Agus (Manajer Purchase), vendor | T-20 ✅, T-24 ✅, T-26 ✅ | Diterapkan |
| DL-04 | SR-07 vs SR-08 (+SR-01): harga terkunci vs promo diskon | Diskon ≤10% oleh Sales sebelum konfirmasi; >10% *discount hold* sampai Owner menyetujui; setelah konfirmasi harga & diskon terkunci | Rizal/Sales, pelanggan (menunggu approval) | T-11 ✅, T-12 ✅ | Diterapkan (perbaiki label 20%) |
| DL-05 | SR-11 vs SR-01/SR-08: target penjualan vs plafon kredit | Konfirmasi ditahan bila exposure > limit; dilepas lewat pelunasan atau ubah limit oleh Finance/Owner | Sales, pelanggan B2B | T-12 ✅ | Revisi (DEF-02) |
| DL-06 | SR-09 vs kecepatan Sales: reservasi stok | Available per SKU-lokasi = On Hand − Reserved; reservasi otomatis saat konfirmasi dan ditolak bila melebihi Available | Sales (order ditolak) | T-13 ✅, T-14 ❌ | **Revisi (DEF-16)** |
| DL-07 | SR-16 vs SR-03: toko butuh stok vs alokasi pelanggan | Transfer hanya dari Available lokasi asal; total perusahaan tetap | Laila (toko) | T-35 ✅, T-36 ✅ | Diterapkan |
| DL-08 | SR-14 vs pelayanan pelanggan: batas retur | Retur ≤14 hari dari invoice asal, maks qty belum diretur, restock hanya saleable, Credit Note tertaut | Pelanggan & Sales (retur >14 hari) | T-33 ✅, T-34 ✅ | Open (jalur otorisasi Owner) |
| DL-09 | SR-15 vs kelancaran kasir: rekonsiliasi kas | Sesi menyimpan float, sales cash, expected, counted, variance; selisih ditinjau Finance | Kasir (selisih jadi piutang karyawan) | T-29 ✅, T-30 ❌, T-31 ❌ | **Revisi (DEF-12, DEF-13) + Open (DEF-14)** |
| DL-10 | SR-17 vs kebiasaan klik ganda | Semua aksi kritis idempoten; ulangan = no-op + audit DUPLICATE | — (sedikit latensi) | T-10, T-16, T-26, T-28, T-40 ✅ | Diterapkan |
| DL-11 | SR-18 vs SR-19: keamanan vs transparansi | RBAC di server + audit; tile tetap tampil; Audit Trail hanya Auditor | Owner (tidak membuka audit trail langsung) | T-02, T-03, T-04, T-39 ✅ | Diterapkan |
| DL-12 | SR-20 vs kemudahan pelanggan: cicilan & lebih bayar | Partial payment boleh; overpayment ditolak | Pelanggan yang ingin deposit | T-25 ✅, T-26 ✅ | Diterapkan |
| DL-13 | SR-22: tarif formal 12% vs efektif 11% | PPN = 11% × DPP per baris, dibulatkan ke rupiah | — | T-11, T-17, T-23, T-33 ✅ | Diterapkan |
| DL-14 | SR-23 vs model Odoo (COGS saat invoice): waktu pengakuan biaya | COGS diakui saat Delivery Done (standard cost), dibalik saat retur | — (simplifikasi sesuai handout) | T-15, T-16, T-27, T-33 ✅ | Diterapkan |
| DL-15 | SR-12/SR-24 vs stok bersih: barang ditolak | Accepted & rejected dipisah; rejected tidak menambah stok tetapi tetap tercatat outstanding | Gudang (input lebih rinci) | T-21 ✅, T-22 ✅ | Diterapkan |
| DL-16 | SR-21 vs kemudahan master data: varian | Satu SKU per kombinasi produk-ukuran-warna; stok & biaya per SKU | — | T-07 ✅, T-08 ✅ | Diterapkan |
| DL-17 | SR-10 vs SR-01: kirim parsial vs tagih penuh | Delivery boleh divalidasi sebagian; sisa otomatis jadi Backorder dengan qty tepat; invoice hanya atas qty terkirim | Gudang (dokumen backorder tambahan), Rizal (tagihan bertahap) | T-15 ✅, T-16 ✅ | Diterapkan |
| DL-18 | SR-13 vs SR-05: tagihan vendor sampai satuan vs bayar cepat | Three-way match PO–Receipt–Bill; billed qty ≤ accepted − sudah ditagih; kelebihan ditolak sebelum posting | Agus & vendor (bill harus dikoreksi) | T-23 ✅, T-24 ✅ | Diterapkan |

### Rincian (format Decision Defense)

#### DL-01 · SR-01 vs SR-02 — Waktu penagihan
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-01 (Rizal, Sales): invoice 100% qty segera setelah SO dikonfirmasi. SR-02 (Maya, Finance): invoice maks *delivered-not-yet-invoiced*. Handout §1: "pengiriman parsial memicu invoice terlalu besar" | A. Invoice saat konfirmasi (SR-01) · B. Invoice berbasis pengiriman (SR-02) · C. B + invoice uang muka ke akun 2300 bila pelanggan setuju | **B.** F-06, F-10, F-23 · S-06, S-09. Form invoice hanya menampilkan qty "Siap Ditagih" = terkirim − sudah ditagih. Server menolak dengan error `delivery_policy` | Rizal: target tagihan lebih lambat. **Mitigasi:** invoice bisa dibuat segera setelah tiap pengiriman parsial; backorder menjaga sisa. Opsi C dicatat sebagai rekomendasi *Next*. **Risiko bila dibalik:** AR & pendapatan diakui atas barang belum diterima, PPN keluaran terlalu besar, audit unit gagal | T-17 PASS (2 dari 4 ditagih Rp352.980) · T-18 PASS (422, qty dapat ditagih 0) |

#### DL-02 · SR-03 vs SR-04 — Penjualan POS saat stok sistem tidak cukup
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-03 (Laila): kasir tetap bisa jual walau stok sistem 0. SR-04 (Dedi): POS/Delivery/Transfer dilarang membuat Available negatif | A. Izinkan negatif, koreksi belakangan · B. Blokir · C. Blokir + alur cepat koreksi stok/transfer dari gudang | **B (menuju C).** F-18 · S-16. UI membatasi qty sesuai stok gerai; server menolak "Stok tidak mencukupi … tersedia 12, diminta 13" | Laila & pelanggan gerai: transaksi tertunda bila stok sistem salah. **Mitigasi:** stok per tile terlihat di kasir; transfer WH→TOKO (F-20, T-35); rekomendasi: stock count/adjustment beraudit. **Risiko bila dibalik:** stok negatif, ATP palsu, COGS tanpa persediaan, laporan rusak (keluhan utama Dedi) | T-32 PASS (13 ditolak, stok tetap 12) |

#### DL-03 · SR-05 vs SR-06 — Pembayaran vendor sebelum penerimaan
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-05 (Agus): bayar 100% PO saat disetujui. SR-06 (Maya): bayar hanya unit lolos QC dikurangi yang sudah ditagih | A. Prepayment penuh · B. Bayar hanya atas Vendor Bill hasil three-way match · C. B + uang muka terbatas berotorisasi Owner | **B.** F-12, F-14, F-15 · S-10, S-12, S-13. Pembayaran `document_type=purchase_order` ditolak; Bill hanya dari accepted receipt | Agus & vendor: pembayaran menunggu receipt + bill. **Mitigasi:** termin NET14/NET30 tetap dihormati; alur persetujuan PO mempercepat proses; opsi C sebagai *Later*. **Risiko bila dibalik:** membayar 10 unit padahal 2 rusak (kasus PO JNS-30-BLU), klaim balik ke vendor | T-20 PASS · T-24 PASS (bill 10 ditolak) · T-26 PASS |

#### DL-04 · SR-07 vs SR-08 (dan SR-01) — Harga terkunci vs promo diskon
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-07 (Rizal): harga tidak boleh berubah diam-diam. SR-08 (Bima): promo boleh, >10% butuh approval. Tekanan SR-01: Sales ingin cepat menutup penjualan | A. Diskon bebas oleh Sales · B. Diskon ≤10% bebas; >10% *discount hold* sampai Owner approve; setelah konfirmasi harga terkunci · C. Semua diskon butuh approval | **B.** F-07 · S-06. Konfirmasi *disabled* selama hold; approval/reject Owner diaudit (`SO_DISCOUNT_HOLD`, `SO_DISCOUNT_APPROVED`); `price_locked_at` diisi saat konfirmasi | Sales & pelanggan menunggu Owner. **Mitigasi:** antrean "Pusat Persetujuan Diskon" di Dashboard Owner. **Catatan:** label matriks Hak Akses menulis ">20%" (salah tulis, logika memakai 10%). **Risiko bila dibalik:** margin tergerus diam-diam, tidak ada jejak siapa yang memberi diskon | T-12 PASS (hold → approval → audit) · T-11 PASS |

#### DL-05 · SR-11 vs SR-01/SR-08 — Plafon kredit vs target penjualan
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-11 (Maya): exposure = AR terbuka + gross confirmed-unbilled + gross order baru ≤ limit. Sales ingin order besar dikonfirmasi | A. Peringatan saja · B. Tahan konfirmasi (`credit_hold`) sampai pelunasan atau penyesuaian limit resmi · C. Izinkan bila diskon menurunkan nilai | **B.** F-03, F-11 · S-03, S-06. Exposure C001 = 2.500.000 + 6.585.630 = 9.085.630 > 5.000.000 → ditahan, tanpa reservasi | Sales & pelanggan B2B. **Mitigasi:** Finance/Owner menaikkan limit secara resmi (diaudit) atau pelanggan membayar AR. **Perlu perbaikan:** Sales masih bisa mengubah Credit Limit sendiri (DEF-02) sehingga kontrol bisa dilewati. **Risiko bila dibalik:** piutang macet ke pelanggan yang sudah melewati plafon | T-12 PASS · T-06 FAIL (DEF-01/02) |

#### DL-06 · SR-09 — Reservasi & ATP per lokasi
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-09 (Dedi): Available = On Hand − Reserved per SKU-lokasi (SO0008 sudah reservasi 3). Sales ingin semua order dikonfirmasi | A. Reservasi manual oleh gudang · B. Reservasi otomatis saat konfirmasi, ditolak bila > Available · C. Izinkan over-reservasi dengan peringatan | **B.** F-08 · S-07 | Sales: order 10 unit ditolak saat Available 9. **Mitigasi:** konfirmasi parsial/backorder, transfer dari TOKO. **Status Revisi:** jalur konfirmasi SO saat ini membuat Available −1 (DEF-16), padahal endpoint manual sudah menolak. **Risiko bila dibalik:** menjanjikan barang yang tidak ada (keluhan "tiga unit yang dipesan tidak tercermin") | T-13 PASS · **T-14 FAIL** |

#### DL-07 · SR-16 vs SR-03 — Transfer antar-lokasi
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-16 (Dedi): transfer hanya dari Available, total perusahaan tetap. Toko (SR-03) butuh stok cepat | A. Transfer dari On Hand (boleh menyapu reserved) · B. Transfer hanya dari Available, divalidasi saat Validate | **B.** F-20 · S-18. Draft boleh disimpan, validasi menolak 16 > 15 | Toko: tidak bisa menarik stok yang sudah dijanjikan ke pelanggan. **Mitigasi:** tampilkan "Available Asal (ATP)" di form. **Risiko bila dibalik:** SO pelanggan tidak bisa dikirim | T-35 PASS · T-36 PASS |

#### DL-08 · SR-14 — Retur 14 hari & kondisi barang
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-14 (Bima): retur ≤14 hari terhadap invoice asal, maks qty belum diretur, restock hanya saleable, Credit Note tertaut. T-34 menyebut "tanpa otorisasi Owner", artinya ada pengecualian berotorisasi | A. Tolak mutlak >14 hari · B. Tolak kecuali Owner mengotorisasi (kolom `credit_notes.authorized_by` sudah ada) | **Saat ini A** (UI & server menolak). F-19 · S-17 | Pelanggan & Sales. **Open:** putuskan apakah jalur B dibangun. Barang rusak tidak di-restock (akun 6500). **Risiko bila dibalik tanpa otorisasi:** retur fiktif, stok & pendapatan dimanipulasi | T-33 PASS · T-34 PASS (audit penolakan hilang, DEF-07) |

#### DL-09 · SR-15 — Rekonsiliasi kas POS
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-15 (Laila): sesi menyimpan float, sales cash, expected, counted, variance; selisih ditinjau. Glosarium: float **bukan** tambahan kas perusahaan | A. Closing tanpa jurnal · B. Penjualan dijurnal per transaksi; closing hanya mencatat variance (selisih kurang → piutang karyawan 1150, ditinjau Finance) · C. Pembulatan tunai Rp100 (akun 4200) | **B** diterapkan untuk variance & review (PosCashShortage). **C diterapkan tanpa dasar SR → Open (DEF-14).** F-17 · S-15 | Kasir menanggung selisih kurang sampai Finance menyelesaikan. **Revisi:** closing mendebit kas dan pendapatan lagi (DEF-13); input `step=1000` memblokir bayar pas & closing (DEF-12). **Risiko bila dibalik (tanpa variance):** kehilangan kas tidak terdeteksi | T-29 PASS · **T-30 FAIL** · **T-31 FAIL** (total 219.800 vs 219.780) |

#### DL-10 · SR-17 — Idempotensi & nomor unik
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-17 (Bima): klik ganda tidak boleh membukukan dua kali; tiap jurnal D=K | A. Hanya disable tombol di UI · B. Kunci idempoten di server (`idempotency_key`, cek status, `lockForUpdate`) + audit DUPLICATE | **B.** F-16, F-22, F-24 · S-14, S-20 | Tidak ada pihak yang dirugikan secara bisnis; biaya teknis berupa kolom & cek tambahan. Catatan minor: double-click pembayaran mencatat 2× SUCCESS di audit (DEF-10) | T-10, T-16, T-26, T-28, T-30 (close ulang), T-40 PASS |

#### DL-11 · SR-18 vs SR-19 — Hak akses vs transparansi
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-18 (Maya): kasir tidak bisa mengubah jurnal/plafon; aksi sensitif diaudit. SR-19 (Bima): semua angka bisa ditelusuri. F-01 AC2: navigasi tidak menampilkan akses tidak sah | A. Sembunyikan tile terlarang · B. Tampilkan tile, tolak 403 di server + audit `access.denied` · C. Audit Trail untuk Owner/Finance (S-20) vs peran Auditor terpisah | **B + Auditor terpisah.** F-01, F-02, F-22 · S-01, S-02, S-20 | Owner tidak membuka Audit Trail langsung (pemisahan tugas). **Catatan:** F-01 AC2 lebih ketat ("tidak menampilkan"); bila penilai menuntut literal, sembunyikan tile tidak sah (effort kecil). **Risiko bila dibalik (kontrol hanya di UI):** request langsung lolos | T-02, T-03, T-04 PASS · T-39 PASS (Owner 403 di Audit Trail) |

#### DL-12 · SR-20 — Pembayaran parsial & lebih bayar
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-20 (Maya): cicilan boleh, sisa harus tepat; overpayment tanpa prosedur kredit ditolak | A. Terima lebih bayar sebagai deposit · B. Tolak nominal > residual | **B.** F-15 · S-13. `PaymentService` menolak nominal > residual dan dokumen lunas | Pelanggan yang ingin deposit. **Mitigasi:** akun 2300 Uang Muka Pelanggan tersedia untuk prosedur kredit di masa depan | T-25 PASS · T-26 PASS |

#### DL-13 · SR-22 — PPN
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| Tarif formal 12% × DPP 11/12 (efektif 11%); pembulatan per baris vs per dokumen | A. Per dokumen · B. Per baris, rupiah terdekat | **B.** F-23 · S-09, S-12. `tax_rates` VAT-NONLUX 12% / 11/12 / 11% | Selisih pembulatan antar-baris dapat beberapa rupiah dibanding hitungan per dokumen | T-11, T-17, T-23, T-33 PASS. Catatan: jurnal saldo awal mengandung pecahan sen (DEF-17) |

#### DL-14 · SR-23 — Pengakuan COGS
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| Kebijakan simulasi: standard cost; Delivery Done → D COGS / K Inventory; dibalik pada retur. Odoo *anglo-saxon* mengakui saat invoice | A. Saat invoice · B. Saat delivery (sesuai handout) | **B.** F-09, F-16 · S-08, S-14 | Margin per invoice tidak selalu sejalan dengan waktu pengiriman | T-15, T-16 (kumulatif 352.000), T-27, T-33 (balik 88.000) PASS |

#### DL-15 · SR-12 & SR-24 — Barang ditolak QC
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-12: accepted + rejected ≤ PO remaining, rejected bukan stok jual. SR-24: selisih tetap terlihat | A. Catat accepted saja · B. Catat keduanya di baris receipt, PO menampilkan "Ditolak QC" | **B.** F-13 · S-11 | Gudang mengisi dua angka + alasan | T-21 PASS (9→17) · T-22 PASS (11 > 10 ditolak) |

#### DL-16 · SR-21 — Varian SKU
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| Ukuran M ≠ L walau model sama | A. Satu produk dengan atribut · B. Satu record per SKU varian | **B.** F-04 · S-04 | Master data lebih banyak baris | T-07 PASS · T-08 PASS |

#### DL-17 · SR-10 vs SR-01 — Pengiriman parsial dan backorder
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-10 (Laila, Kepala Toko): pesanan separuh pun harus bisa dikirim asal sisa tidak hilang. SR-01 (Rizal, Sales): ingin menagih 100% saat konfirmasi | A. Kirim hanya bila semua qty tersedia · B. Validasi parsial + Backorder otomatis, invoice atas qty terkirim · C. Pecah SO manual menjadi dua pesanan | **B.** F-09, F-10 · S-07, S-09. Validasi Delivery membuat Backorder (`parent_delivery_id`) untuk sisa qty; COGS diakui per unit terkirim; validasi ulang delivery lama ditolak secara idempoten | Gudang mengelola dokumen backorder tambahan; Rizal menagih bertahap. **Mitigasi:** backorder tampil di smart button SO; invoice bisa dibuat setiap kali ada pengiriman. **Risiko bila dibalik:** pelanggan menunggu seluruh barang (opsi A) atau sisa pesanan hilang dan stok/COGS ganda (opsi C) | T-15 PASS (2/4 terkirim, backorder 2, COGS Rp176.000) · T-16 PASS (total 4, COGS Rp352.000, tanpa stock move ganda) |

#### DL-18 · SR-13 vs SR-05 — Three-way match tagihan vendor
| Problem (SR) | Options considered | Decision + F/S | Trade-off & who is worse off | Evidence (T) |
| :--- | :--- | :--- | :--- | :--- |
| SR-13 (Maya, Finance): tagihan harus cocok dengan PO dan barang masuk sampai satuan. SR-05 (Agus, Purchase): ingin vendor cepat dibayar sesuai PO | A. Bill mengikuti qty PO · B. Three-way match: billed ≤ accepted − billed sebelumnya · C. B dengan toleransi selisih kecil berotorisasi | **B.** F-14 · S-12. `VendorBillService` menolak kelebihan qty dengan error `three_way_match` sebelum posting | Agus & vendor: bill yang melebihi accepted harus diperbaiki dulu. **Mitigasi:** form bill menampilkan qty accepted yang masih bisa ditagih; opsi C sebagai *Later*. **Risiko bila dibalik:** perusahaan menagihkan dan membayar 2 unit rusak/tidak diterima (kasus PO V03 JNS-30-BLU) | T-23 PASS (bill 8 unit Rp1.491.840) · T-24 PASS (bill 10 unit ditolak, 422) |

---

## B. Keputusan implementasi / tafsir handout

| ID | Isu (sumber) | Keputusan | Alasan | Dampak | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| DI-01 | Flow 1 (§3) Lead → Opportunity → Quotation; T-11 "Quotation baru C002" | Quotation hanya dibuat dari Lead/Opportunity | Keterlacakan SR-19 | T-09, T-11, T-12, T-14 | Diterapkan |
| DI-02 | T-09 "ubah L0007 menjadi Opportunity" sebagai langkah tersendiri | Konversi terjadi saat "Buat Penawaran"; route `/convert` ada tetapi tidak dipakai UI | Mengurangi langkah ganda | T-09 (expected revenue tertimpa PPN, DEF-03) | Open: pertimbangkan tombol konversi terpisah |
| DI-03 | §8: enam peran aplikasi | Tambah Super Admin & Auditor tanpa mengubah 6 peran bisnis | Manajemen user & audit independen | T-03, T-39 | Diterapkan |
| DI-04 | §3 kode dokumen (S00007/PO00007, POS/0001) | Nomor unik berurutan setelah data historis: `SO0009`, `PO0008`, `POS/0366`, `INV/2026/12/0001` | Sequence unik lebih penting daripada angka contoh | Semua T | Diterapkan |
| DI-05 | §4 "setiap T dimulai dari seed baseline baru" vs seeder histori 12 bulan | Baseline + histori (ditutup jurnal penutup); KPI stok/AR/AP tetap sesuai | Analitik musiman | T-29 nomor sesi, T-37 | Revisi: saldo pembuka Kas ≠ handout (DEF-17) |
| DI-06 | Neon pooler vs DDL Reset Database | `DATABASE_URL` (pooler) untuk operasi harian, `DATABASE_URL_DIRECT` untuk reset | Pooler tidak mendukung DDL panjang | Deployment | Diterapkan (1-12-2026) |
| DI-07 | Fitur Reset Database (bukan dari handout) | Hanya Owner/Super Admin, wajib ketik "CONFIRM", lock anti-ganda | Memulihkan *baseline seed* sebelum tes (§4) | Pengujian | Diterapkan |
