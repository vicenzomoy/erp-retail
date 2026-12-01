export default async ({ login, go, shot, text, page, api }) => {
  await login('sales');
  await go('/sales/orders/SO0009');
  const b = page.locator('button', { hasText: 'Konfirmasi Order' }).first();
  console.log('CONFIRM disabled?', await b.isDisabled());
  await b.click();
  await page.waitForTimeout(600);
  const y = page.locator('button', { hasText: 'Ya, Konfirmasi' });
  if (await y.count()) { await y.first().click(); }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  console.log('AFTER', (await text('main')).slice(0, 900));
  await shot('T-12c_konfirmasi_ditahan');
  // ubah diskon ke 0 lalu coba konfirmasi -> uji kredit saja
  const r = await api('POST', '/sales/orders/SO0009/approve-discount', {});
  console.log('SALES APPROVE DISC', r.status, r.location, r.body.slice(0, 200));
};
