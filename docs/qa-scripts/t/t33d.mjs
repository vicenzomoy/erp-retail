export default async ({ login, go, shot, text, page }) => {
  await login('warehouse');
  await go('/inventory/returns/RET-0001');
  await page.locator('button', { hasText: 'Validasi Stok Retur (QC Selesai)' }).click();
  await page.waitForTimeout(700);
  const confirm = page.locator('button', { hasText: /^Ya|Konfirmasi|Validasi Sekarang/ });
  if (await confirm.count()) { console.log('confirm dialog'); await confirm.last().click(); }
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  console.log('AFTER', (await text('main')).slice(0, 1200));
  await shot('T-33d_inspeksi_tervalidasi');
  await login('finance');
  await go('/accounting/credit-notes');
  console.log('CN LIST', (await text('main')).slice(0, 1200));
  await shot('T-33e_daftar_credit_note');
};
