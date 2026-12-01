export default async ({ login, go, shot, text, page, api }) => {
  await login('sales');
  await go('/sales/returns/create');
  await page.waitForTimeout(500);
  await page.locator('select').first().selectOption('INV/2026/12/0001');
  await page.waitForTimeout(500);
  await page.locator('textarea').first().fill('Retur diajukan setelah 21 hari, tanpa otorisasi Owner');
  console.log('HEAD', (await text('main')).slice(0, 500));
  await shot('T-34a_form_retur_lewat_14_hari');
  await page.locator('button', { hasText: 'Kirim Permintaan Retur ke Gudang' }).click();
  await page.waitForTimeout(1500);
  console.log('URL', page.url());
  console.log('AFTER', (await text('main')).slice(0, 700));
  await shot('T-34b_retur_ditolak');
  const r = await api('POST', '/sales/returns', {
    customer_invoice_id: 'INV/2026/12/0001', reason: 'API langsung > 14 hari',
    lines: [{ variant_sku: 'TSP-M-BLK', qty_requested: 1 }],
  });
  console.log('API', r.status, r.body.slice(0, 400));
};
