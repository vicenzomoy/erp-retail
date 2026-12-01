export default async ({ login, go, shot, text, page, api }) => {
  await login('sales');
  await go('/sales/customers/C001');
  await page.getByText('Edit Pelanggan').click();
  await page.waitForTimeout(500);
  const inputs = await page.$$eval('input,select', els => els.map(e => `${e.name||e.id}|${e.type}|${e.value}|${e.disabled}|${e.readOnly}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const ci = page.locator('input').nth(2); await ci.click({clickCount:3}); await page.keyboard.type('-100000'); console.log('VAL', await ci.inputValue());

  await shot('T-06a_input_limit_negatif');
  await page.locator('button', { hasText: 'Simpan' }).first().click();
  await page.waitForTimeout(1500);
  console.log('AFTER', (await text('body')).slice(0, 1500));
  await shot('T-06b_validasi_limit_negatif_ditolak');
  const r = await api('PUT', '/sales/customers/C001', { credit_limit: -100000 });
  console.log('API', r.status, r.body.slice(0, 300));
};
