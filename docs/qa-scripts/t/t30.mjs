export default async ({ login, go, shot, text, page, api }) => {
  await login('cashier');
  await go('/pos/sessions/POS/0366');
  await page.locator('button', { hasText: 'Tutup Sesi' }).first().click();
  await page.waitForTimeout(600);
  const inputs = await page.$$eval('input,textarea', els => els.map((e, i) => `${i}|${e.type}|${e.value}|${e.step||''}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim().replace(/\n/g,' ')).filter(Boolean).slice(-6));
  console.log('BTNS', JSON.stringify(btns));
  const inp = page.locator('input').first();
  await inp.click();
  await inp.fill('');
  await page.keyboard.type('719780');
  await page.waitForTimeout(400);
  console.log('MODAL', (await text('body')).slice(-800));
  await shot('T-30a_tutup_sesi_hitungan_fisik');
};
