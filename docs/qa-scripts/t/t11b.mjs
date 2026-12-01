export default async ({ login, go, shot, text, page }) => {
  await login('sales');
  await go('/sales/orders/SO0009');
  await page.locator('button', { hasText: 'Konfirmasi Order' }).first().click();
  await page.waitForTimeout(500);
  await page.locator('button', { hasText: 'Ya, Konfirmasi' }).first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('SO', (await text('main')).slice(0, 1500));
  await shot('T-11d_sales_order_dikonfirmasi');
};
