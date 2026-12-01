export default async ({ login, go, shot, text, page }) => {
  await login('sales');
  await go('/sales/orders/create?lead_id=L0007');
  await page.waitForTimeout(500);
  await page.locator('button', { hasText: 'Simpan sebagai Draft' }).first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  console.log('URL', page.url());
  console.log('SO', (await text('main')).slice(0, 900));
  await shot('T-09d_quotation_tersimpan');
  await go('/crm/leads/L0007');
  console.log('LEAD', (await text('main')).slice(0, 900));
  await shot('T-09e_lead_L0007_terkualifikasi');
  await go('/crm/pipeline');
  await shot('T-09f_pipeline_sesudah');
};
