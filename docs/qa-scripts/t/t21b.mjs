export default async ({ login, go, shot, text, page, api }) => {
  await login('warehouse');
  const id = 'WH-PKU/IN/0002';
  await go('/inventory/receipts/' + encodeURIComponent(id));
  await page.locator('input[type=number]').nth(0).fill('8');
  await page.locator('input[type=number]').nth(1).fill('2');
  await page.locator('input[type=text]').first().fill('Jahitan rusak');
  await page.waitForTimeout(300);
  await shot('T-21a_receipt_8_accepted_2_rejected');
  await page.locator('button', { hasText: 'Validasi Penerimaan (QC)' }).click();
  await page.waitForTimeout(600);
  const c = page.locator('button', { hasText: /^Ya|Konfirmasi$|Ya, / });
  if (await c.count()) { console.log('confirm'); await c.last().click(); }
  await page.waitForTimeout(1500);
  console.log('AFTER', (await text('main')).slice(0, 700));
  await shot('T-21b_receipt_tervalidasi');
};
