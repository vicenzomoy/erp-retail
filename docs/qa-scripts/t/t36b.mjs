const ID = process.env.TID || 'WH/INT/0001';
const P = process.env.TP || 'T-36';
export default async ({ login, go, shot, text, page, api }) => {
  await login('warehouse');
  await go('/inventory/transfers/' + ID);
  const inputs = await page.$$eval('input', els => els.map((e, i) => `${i}|${e.type}|${e.value}`));
  console.log('INPUTS', JSON.stringify(inputs));
  await page.locator('button', { hasText: 'Validasi Transfer' }).click();
  await page.waitForTimeout(600);
  const c = page.locator('button', { hasText: /^Ya|Konfirmasi$|Ya, / });
  if (await c.count()) { console.log('confirm'); await c.last().click(); }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  console.log('AFTER', (await text('main')).slice(0, 1200));
  await shot(`${P}c_hasil_validasi`);
};
