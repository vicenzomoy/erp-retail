export default async ({ login, go, shot, text, page }) => {
  await login('cashier');
  await go('/pos');
  await page.locator('button, a', { hasText: 'Buka Sesi Baru' }).first().click();
  await page.waitForTimeout(500);
  const f = page.locator('input[type=text]').first();
  await f.click();
  await page.keyboard.type('500000');
  console.log('FLOAT', await f.inputValue());
  await shot('T-29a_buka_sesi_float_500rb');
  await page.locator('button', { hasText: /^Buka Sesi$/ }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('URL', page.url());
  console.log('SES', (await text('main')).slice(0, 1200));
  await shot('T-29b_sesi_terbuka');
};
