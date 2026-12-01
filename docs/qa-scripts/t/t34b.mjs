export default async ({ login, go, shot, text, page, api }) => {
  await login('sales');
  await go('/sales/returns/create');
  await page.locator('select').first().selectOption('INV/2026/12/0001');
  await page.waitForTimeout(400);
  const disabled = await page.locator('button', { hasText: 'Kirim Permintaan Retur ke Gudang' }).isDisabled();
  console.log('SUBMIT DISABLED', disabled);
  const r = await api('POST', '/sales/returns', {
    customer_invoice_id: 'INV/2026/12/0001', reason: 'API langsung > 14 hari',
    lines: [{ variant_sku: 'TSP-M-BLK', qty_requested: 1 }],
  });
  console.log('API', r.status, r.body.slice(0, 500));
  await page.setContent(`<pre style="font:14px monospace;padding:20px;white-space:pre-wrap">T-34 Retur > 14 hari (invoice_date INV/2026/12/0001 di-set 10/11/2026 = 21 hari)\n\nUI: tombol "Kirim Permintaan Retur ke Gudang" disabled = ${disabled}\n\nPOST /sales/returns (direct API, sales.demo)\n=> HTTP ${r.status}\n${r.body.slice(0, 500)}</pre>`);
  await shot('T-34b_retur_api_ditolak');
};
