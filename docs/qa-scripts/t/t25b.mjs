export default async ({ login, go, shot, text, page }) => {
  await login('finance');
  await go('/accounting/payments/create?document_id=INV%2F2026%2F12%2F0001&document_type=customer_invoice');
  await page.waitForTimeout(500);
  const amt = page.locator('input').nth(0);
  await amt.click({ clickCount: 3 });
  await page.keyboard.type('200000');
  console.log('AMT', await amt.inputValue());
  await shot('T-25a_form_pembayaran_200rb');
  await page.locator('button', { hasText: 'Konfirmasi Terima Pembayaran' }).click();
  await page.waitForTimeout(600);
  const c = page.locator('button', { hasText: /^Ya|Konfirmasi$/ });
  if (await c.count()) { console.log('confirm'); await c.last().click(); }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('URL', page.url());
  console.log('PAY', (await text('main')).slice(0, 1200));
  await shot('T-25b_pembayaran_tercatat');
  await go('/accounting/invoices/INV/2026/12/0001');
  console.log('INV', (await text('main')).split('\n').filter(l => /Dibayar|Sisa|Rp/.test(l)).slice(-6).join(' | '));
  await shot('T-25c_invoice_sisa_piutang');
  await go('/accounting/payments/create?document_type=customer_invoice');
  console.log('BANK', (await page.$$eval('option', els => els.map(e => e.text).filter(t => /Bank|Kas/.test(t)))).join(' | '));
};
