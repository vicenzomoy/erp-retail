export default async ({ login, go, shot, text, page }) => {
  await login('cashier');
  await go('/pos/orders/create');
  const tile = page.locator('button', { hasText: 'CAP-OS-BLK' }).first();
  await tile.click(); await page.waitForTimeout(150); await tile.click(); await page.waitForTimeout(400);
  await page.locator('button', { hasText: /^PAS$/ }).click();
  await page.waitForTimeout(300);
  const t = await text('main');
  const k = t.indexOf('Keranjang');
  console.log('CART', t.slice(k, k + 700));
  await shot('T-31a_keranjang_2_topi');
  await page.locator('button', { hasText: /^Bayar/ }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  console.log('URL', page.url());
  console.log('RCPT', (await text('main')).slice(0, 1500));
  await shot('T-31b_struk_pos');
};
