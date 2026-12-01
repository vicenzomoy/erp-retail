export default async ({ login, go, shot, text, page }) => {
  await login('procurement');
  await go('/purchase/orders/PO0008');
  await page.locator('button', { hasText: 'Konfirmasi Order (PO)' }).click();
  await page.waitForTimeout(600);
  const c = page.locator('button', { hasText: /^Ya|Konfirmasi$|Ya, / });
  if (await c.count()) { console.log('confirm dialog'); await c.last().click(); }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('PO', (await text('main')).slice(0, 1600));
  await shot('T-19c_po_dikonfirmasi');
};
