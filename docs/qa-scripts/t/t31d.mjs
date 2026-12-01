export default async ({ login, go, shot, text, page }) => {
  await login('cashier');
  await go('/pos/orders/create');
  const tile = page.locator('button', { hasText: 'CAP-OS-BLK' }).first();
  await tile.click(); await page.waitForTimeout(150); await tile.click(); await page.waitForTimeout(400);
  await page.locator('button', { hasText: /^PAS$/ }).click();
  await page.waitForTimeout(300);
  const b = page.locator('button[type=submit]');
  console.log('submit count', await b.count());
  for (let i = 0; i < await b.count(); i++) console.log(i, JSON.stringify(await b.nth(i).innerText()), await b.nth(i).isDisabled(), await b.nth(i).evaluate(e => !!e.closest('form')));
};
