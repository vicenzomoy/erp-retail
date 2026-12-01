export default async ({ login, go, shot, text, page, api }) => {
  await login('finance');
  await go('/accounting/invoices/create');
  await page.waitForTimeout(400);
  console.log('HEAD', (await text('main')).slice(0, 400));
  await page.locator('select').first().selectOption('SO0009');
  await page.waitForTimeout(800);
  console.log('SEL', (await text('main')).slice(0, 1500));
  const btn = page.locator('button', { hasText: 'Simpan sebagai Draft' }).first();
  console.log('SAVE DISABLED', await btn.isDisabled().catch(() => 'n/a'));
  await shot('T-18a_invoice_SO_belum_dikirim');
  const r = await api('POST', '/accounting/invoices', {
    sales_order_id: 'SO0009', lines: [{ variant_sku: 'TSP-M-BLK', qty_invoiced: 4 }],
  });
  console.log('API', r.status, r.location, r.body.slice(0, 500));
  await page.setContent(`<pre style="font:14px monospace;padding:20px;white-space:pre-wrap">T-18 Invoice 4 unit untuk SO0009 (Confirmed, Delivered Qty = 0) — finance.demo\n\nPOST /accounting/invoices {sales_order_id: SO0009, lines:[{TSP-M-BLK, qty_invoiced: 4}]}\n=> HTTP ${r.status} ${r.location ?? ''}\n${r.body.slice(0, 500)}</pre>`);
  await shot('T-18b_invoice_api_ditolak');
};
