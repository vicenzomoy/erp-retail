export default async ({ login, go, shot, text, page }) => {
  await login('finance');
  await go('/accounting/invoices/create');
  await page.locator('select').first().selectOption('SO0009');
  await page.waitForTimeout(600);
  await page.locator('button', { hasText: 'Simpan sebagai Draft' }).first().click();
  await page.waitForTimeout(1500);
  console.log('URL', page.url());
  console.log('AFTER', (await text('main')).slice(0, 700));
  await shot('T-18c_invoice_ui_ditolak');
};
