export default async ({ login, go, shot, text, page }) => {
  await login('sales');
  await go('/sales/returns/create');
  await page.waitForTimeout(500);
  await page.locator('textarea').first().fill('Salah ukuran, barang masih layak jual (saleable)');
  console.log('LINES', (await text('main')).split('\n').filter(l => /TSP|Rp|Qty|QTY/.test(l)).join(' | '));
  await shot('T-33a_form_retur_1_kaos');
  await page.locator('button', { hasText: 'Kirim Permintaan Retur ke Gudang' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  console.log('URL', page.url());
  console.log('RET', (await text('main')).slice(0, 1200));
  await shot('T-33b_retur_diajukan');
};
