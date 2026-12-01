export default async ({ login, go, shot, text, page, api }) => {
  await login('procurement');
  await go('/purchase/orders/PO0008');
  const r0 = await api('POST', '/purchase/orders/PO0008/create-bill', {});
  console.log('CREATE-BILL', r0.status, r0.location);
  await go('/purchase/orders/PO0008');
  await page.evaluate(() => 0);
  // trigger lewat UI: klik smart button Tagihan Vendor jika ada
  const sb = page.locator('button', { hasText: 'Tagihan Vendor' });
  if (await sb.count()) { await sb.first().click(); await page.waitForTimeout(1200); }
  console.log('PO PAGE', (await text('main')).slice(0, 500));
  await shot('T-20a_procurement_buat_tagihan_tanpa_receipt');
  const rp = await api('POST', '/accounting/payments', { document_type: 'purchase_order', document_id: 'PO0008', amount: 1864800, payment_method: 'bank_transfer', bank_account_code: '1020', idempotency_key: 'T20-PO0008-full' });
  console.log('PROC PAY', rp.status, rp.body.slice(0, 200));
  await login('finance');
  await go('/accounting/payments/create');
  const r1 = await api('POST', '/accounting/payments', { document_type: 'purchase_order', document_id: 'PO0008', amount: 1864800, payment_method: 'bank_transfer', bank_account_code: '1020', idempotency_key: 'T20-PO0008-full' });
  console.log('FIN PAY', r1.status, r1.location, r1.body.slice(0, 500));
  const r2 = await api('POST', '/accounting/bills', { purchase_order_id: 'PO0008', lines: [{ variant_sku: 'JNS-30-BLU', qty_billed: 10, unit_price: 168000 }] });
  console.log('FIN BILL', r2.status, r2.location, r2.body.slice(0, 500));
  await page.setContent(`<pre style="font:13px monospace;padding:20px;white-space:pre-wrap">T-20 Pembayaran / tagihan PO0008 tanpa accepted receipt\n\n[procurement] POST /purchase/orders/PO0008/create-bill => HTTP ${r0.status} -> ${r0.location}\n[procurement] POST /accounting/payments (PO0008, Rp1.864.800) => HTTP ${rp.status}\n${rp.body.slice(0,160)}\n\n[finance] POST /accounting/payments {document_type: purchase_order, PO0008, 1.864.800} => HTTP ${r1.status} ${r1.location ?? ''}\n${r1.body.slice(0,500)}\n\n[finance] POST /accounting/bills {PO0008, 10 x 168.000} => HTTP ${r2.status} ${r2.location ?? ''}\n${r2.body.slice(0,500)}</pre>`);
  await shot('T-20b_pembayaran_tanpa_receipt_ditolak');
};
