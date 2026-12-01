export default async ({ login, go, shot, text, page }) => {
  await login('finance');
  await go('/accounting/invoices/create');
  await page.waitForTimeout(500);
  console.log('TOTALS', (await text('main')).split('\n').filter(l => /DPP|PPN|Total|Rp/.test(l)).slice(-12).join(' | '));
  await shot('T-17a_form_invoice_2_pcs');
  await page.locator('button', { hasText: 'Simpan sebagai Draft' }).first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  console.log('URL', page.url());
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  await shot('T-17b_invoice_draft');
  const post = page.locator('button', { hasText: /Posting|Post|Terbitkan|Konfirmasi/ }).first();
  await post.click();
  await page.waitForTimeout(700);
  const btns2 = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS2', JSON.stringify(btns2));
  const confirm = page.locator('button', { hasText: /^Ya|Posting Sekarang|Ya, / });
  if (await confirm.count()) { await confirm.first().click(); }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('INV', (await text('main')).slice(0, 1800));
  await shot('T-17c_invoice_posted');
};
