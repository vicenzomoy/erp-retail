export default async ({ login, go, shot, text, page }) => {
  await login('procurement');
  await go('/purchase/orders/create');
  await page.locator('select').nth(0).selectOption('V03');
  await page.locator('select').nth(1).selectOption('NET30');
  await page.waitForTimeout(400);
  const add = page.locator('button', { hasText: /Tambah/ });
  console.log('ADD count', await add.count());
  if (await add.count()) { await add.first().click(); await page.waitForTimeout(400); }
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.tagName}|${e.type}|${e.value}|${[...(e.options||[])].map(o=>o.value+':'+o.text).slice(0,6).join(';')}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
};
