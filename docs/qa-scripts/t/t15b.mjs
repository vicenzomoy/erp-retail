export default async ({ login, go, shot, text, page }) => {
  await login('warehouse');
  await go('/inventory/deliveries/' + encodeURIComponent('WH-PKU/OUT/0002'));
  await page.locator('input[type=number]').first().fill('2');
  await shot('T-15b_isi_done_2_dari_4');
  await page.locator('button', { hasText: 'Validasi Pengiriman' }).first().click();
  await page.waitForTimeout(800);
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  console.log('MODAL', (await text('body')).slice(-900));
  await shot('T-15c_dialog_backorder');
};
