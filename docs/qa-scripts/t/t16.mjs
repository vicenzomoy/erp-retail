export default async ({ login, go, shot, text, page, api }) => {
  await login('warehouse');
  await go('/inventory/deliveries/' + encodeURIComponent('WH-PKU/OUT/0003'));
  await shot('T-16a_backorder_OUT0003_sebelum');
  await page.locator('button', { hasText: 'Validasi Pengiriman' }).first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('BO', (await text('main')).slice(0, 900));
  await shot('T-16b_backorder_tervalidasi');
  // Validasi ulang delivery lama (sudah done)
  const id = encodeURIComponent('WH-PKU/OUT/0002');
  const r1 = await api('POST', `/inventory/deliveries/${id}/validate`, { lines: [{ qty_done: 2 }] });
  const r2 = await api('POST', `/inventory/deliveries/WH-PKU/OUT/0002/validate`, {});
  console.log('R1', r1.status, r1.location, r1.body.slice(0, 300));
  console.log('R2', r2.status, r2.location, r2.body.slice(0, 300));
  await go('/inventory/deliveries/' + id);
  console.log('OLD', (await text('main')).slice(0, 400));
  await page.setContent(`<pre style="font:14px monospace;padding:20px;white-space:pre-wrap">T-16 Validasi ulang delivery lama WH-PKU/OUT/0002 (status done)\n\nPOST /inventory/deliveries/${id}/validate => HTTP ${r1.status} -> ${r1.location ?? ''}\n${r1.location ? '' : r1.body.slice(0,300)}\nPOST /inventory/deliveries/WH-PKU/OUT/0002/validate => HTTP ${r2.status} -> ${r2.location ?? ''}\n${r2.location ? '' : r2.body.slice(0,300)}</pre>`);
  await shot('T-16c_validasi_ulang_delivery_lama');
  await go('/inventory/reporting/moves');
  await shot('T-16d_riwayat_pergerakan');
};
