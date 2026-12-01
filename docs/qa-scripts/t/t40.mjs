export default async ({ login, go, shot, text, page, api }) => {
  await login('finance');
  await go('/accounting/invoices/create');
  await page.locator('select').first().selectOption('SO0009');
  await page.waitForTimeout(600);
  await page.locator('button', { hasText: 'Simpan sebagai Draft' }).first().click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  const url = page.url();
  console.log('DRAFT', url);
  await shot('T-40a_invoice_draft');
  // UI: klik Posting Faktur dua kali berturut-turut
  const postBtn = page.locator('button', { hasText: 'Posting Faktur' }).first();
  await postBtn.dblclick();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  console.log('AFTER UI', (await text('main')).slice(0, 300));
  await shot('T-40b_setelah_double_click_post');
  const invId = decodeURIComponent(url.split('/accounting/invoices/')[1]);
  const r1 = await api('POST', `/accounting/invoices/${invId}/post`, {});
  const r2 = await api('POST', `/accounting/invoices/${invId}/post`, {});
  console.log('API', r1.status, r2.status);
  await page.setContent(`<pre style="font:14px monospace;padding:20px;white-space:pre-wrap">T-40 Post ganda ${invId}\n\nUI: double-click "Posting Faktur"\nAPI #1 POST /accounting/invoices/${invId}/post => HTTP ${r1.status} -> ${r1.location ?? ''}\nAPI #2 POST /accounting/invoices/${invId}/post => HTTP ${r2.status} -> ${r2.location ?? ''}</pre>`);
  await shot('T-40c_post_ganda_api');
  console.log('INV', invId);
};
