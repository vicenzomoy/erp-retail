export default async ({ login, go, shot, text, page }) => {
  await login('auditor');
  await go('/auditor');
  const t = await text('main');
  console.log('AUD', t.slice(0, 2500));
  await shot('T-39d_audit_trail_auditor');
  const inp = page.locator('input[type=text], input[type=search]').first();
  if (await inp.count()) { await inp.fill('INV/2026/12/0001'); await page.keyboard.press('Enter'); await page.waitForTimeout(1200); await shot('T-39e_audit_trail_filter_invoice'); console.log('FILTER', (await text('main')).slice(0, 1500)); }
};
