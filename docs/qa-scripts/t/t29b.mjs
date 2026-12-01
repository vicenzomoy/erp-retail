export default async ({ login, go, shot, text, page }) => {
  await login('cashier');
  await go('/pos');
  await page.locator('button, a', { hasText: 'Buka Sesi Baru' }).first().click();
  await page.waitForTimeout(800);
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.name||e.id}|${e.type}|${e.value}|${[...(e.options||[])].map(o=>o.value).join(';')}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  console.log('URL', page.url());
  await shot('_t29_probe');
};
