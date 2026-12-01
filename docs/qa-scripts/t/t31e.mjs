export default async ({ login, go, shot, text, page }) => {
  await login('cashier');
  await go('/pos/orders/create');
  page.on('request', r => { if (r.method() === 'POST') console.log('REQ', r.url(), (r.postData()||'').slice(0, 300)); });
  page.on('response', r => { if (r.request().method() === 'POST') console.log('RESP', r.status(), r.headers()['location'] || ''); });
  const tile = page.locator('button', { hasText: 'CAP-OS-BLK' }).first();
  await tile.click(); await page.waitForTimeout(150); await tile.click(); await page.waitForTimeout(400);
  await page.locator('button', { hasText: /^PAS$/ }).click();
  await page.waitForTimeout(300);
  await page.locator('button[type=submit]').click();
  await page.waitForTimeout(3000);
  console.log('URL', page.url());
  console.log('TOP', (await text('main')).slice(0, 300));
};
