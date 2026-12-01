const QTY = process.env.QTY || '16';
const P = process.env.TP || 'T-36';
export default async ({ login, go, shot, text, page, api }) => {
  await login('warehouse');
  await go('/inventory/transfers/create');
  await page.locator('select').nth(2).selectOption('CAP-OS-BLK');
  await page.locator('input[type=number]').first().fill(QTY);
  await page.locator('input[type=text]').first().fill(`Transfer ${QTY} topi WH-PKU -> TOKO-PKU`);
  await shot(`${P}a_form_transfer_${QTY}_topi`);
  await page.locator('button', { hasText: 'Simpan Transfer' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('URL', page.url());
  console.log('AFTER', (await text('main')).slice(0, 900));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim().replace(/\n/g,' ')).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  await shot(`${P}b_transfer_setelah_simpan`);
};
