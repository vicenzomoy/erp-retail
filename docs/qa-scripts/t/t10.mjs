export default async ({ login, go, shot, text, page, api }) => {
  await login('sales');
  // (a) Double click pada tombol Simpan di UI
  await go('/sales/orders/create?lead_id=L0007');
  await page.waitForTimeout(500);
  const btn = page.locator('button', { hasText: 'Simpan sebagai Draft' }).first();
  await btn.dblclick();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  console.log('URL after dblclick', page.url());
  // (b) Request langsung create-quotation dua kali dengan idempotency key sama
  const key = 'T10-L0007-' + Date.now();
  const r1 = await api('POST', '/crm/leads/L0007/create-quotation', {}, { 'X-Idempotency-Key': key });
  const r2 = await api('POST', '/crm/leads/L0007/create-quotation', {}, { 'X-Idempotency-Key': key });
  console.log('API1', r1.status, r1.location, r1.body.slice(0, 200));
  console.log('API2', r2.status, r2.location, r2.body.slice(0, 200));
  await go('/crm/leads/L0007');
  console.log('LEAD', (await text('main')).slice(0, 1400));
  await shot('T-10a_lead_L0007_relasi_quotation');
  await page.setContent(`<pre style="font:14px monospace;padding:20px;white-space:pre-wrap">T-10 Double request create-quotation (sales.demo)\nIdempotency-Key: ${key}\n\nPOST #1 /crm/leads/L0007/create-quotation => HTTP ${r1.status} -> ${r1.location}\nPOST #2 /crm/leads/L0007/create-quotation => HTTP ${r2.status} -> ${r2.location}\n</pre>`);
  await shot('T-10b_double_request_api');
};
