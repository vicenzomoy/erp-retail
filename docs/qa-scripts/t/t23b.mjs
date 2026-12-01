export default async ({ login, go, shot, text, page }) => {
  await login('finance');
  await go('/accounting/bills/create?purchase_order_id=PO0008');
  await shot('T-23a_form_bill_8_unit');
  await page.locator('button', { hasText: 'Simpan & Posting Tagihan' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  console.log('URL', page.url());
  console.log('BILL', (await text('main')).slice(0, 1800));
  await shot('T-23b_vendor_bill_posted');
};
