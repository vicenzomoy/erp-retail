export default async ({ login, go, shot, text, page }) => {
  await login('finance');
  await go('/accounting/credit-notes/CN-0001');
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  await shot('T-33f_credit_note_draft');
  await page.locator('button', { hasText: /Posting|Post|Validasi|Terbitkan/ }).first().click();
  await page.waitForTimeout(700);
  const confirm = page.locator('button', { hasText: /^Ya|Konfirmasi/ });
  if (await confirm.count()) { console.log('confirm dialog'); await confirm.last().click(); }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('CN', (await text('main')).slice(0, 1800));
  await shot('T-33g_credit_note_posted');
  await go('/accounting/invoices/INV/2026/12/0001');
  console.log('INV', (await text('main')).split('\n').filter(l => /Sisa|Dibayar|Kredit|Total|Rp/.test(l)).slice(0, 20).join(' | '));
  await shot('T-33h_invoice_setelah_credit_note');
};
