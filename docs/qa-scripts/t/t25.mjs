export default async ({ login, go, shot, text, page }) => {
  await login('finance');
  await go('/accounting/invoices/INV/2026/12/0001');
  await page.locator('text=Terima Pembayaran').first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  console.log('URL', page.url());
  console.log('FORM', (await text('main')).slice(0, 1500));
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.name||e.id}|${e.type}|${e.value}|${[...(e.options||[])].map(o=>o.value+':'+o.text).slice(0,5).join(';')}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
};
