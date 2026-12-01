export default async ({ login, go, shot, text, page }) => {
  await login('cashier');
  await go('/pos/orders/create');
  const tile = page.locator('button', { hasText: 'CAP-OS-BLK' }).first();
  await tile.click(); await page.waitForTimeout(150); await tile.click(); await page.waitForTimeout(400);
  await page.locator('button', { hasText: /^PAS$/ }).click();
  await page.waitForTimeout(300);
  page.on('response', async r => { if (r.request().method()==='POST') console.log('RESP', r.status(), r.url(), (await r.text().catch(()=>'')).slice(0,300)); }); page.on('console', m => console.log('CONSOLE', m.type(), m.text().slice(0,200)));
  await page.locator('button', { hasText: /^Bayar/ }).click();
  await page.waitForTimeout(800);
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim().replace(/\n/g,' ')).filter(Boolean).slice(-8));
  console.log('BTNS', JSON.stringify(btns));
  const body = await text('body');
  console.log('MODAL', body.slice(-700));
  await shot('T-31b_konfirmasi_pembayaran');
};
