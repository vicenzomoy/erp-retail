export default async ({ login, go, shot, text, page, api }) => {
  await login('finance');
  await go('/settings/roles');
  console.log('T03', (await text('body')).slice(0, 2500));
  await shot('T-03_matriks_hak_akses_finance');
  await login('cashier');
  await go('/home');
  const r = await api('PUT', '/sales/customers/C001', { credit_limit: 10000000 });
  console.log('T04 PUT sales', r.status, r.body.slice(0, 200));
  const r2 = await api('PUT', '/crm/customers/C001', { credit_limit: 10000000 });
  console.log('T04 PUT crm', r2.status, r2.body.slice(0, 200));
  await page.setContent(`<pre style="font:14px monospace;padding:20px;white-space:pre-wrap">T-04 Direct API request sebagai cashier.demo\n\nPUT /sales/customers/C001 {credit_limit:10000000}\n=> HTTP ${r.status}\n${r.body.slice(0,200)}\n\nPUT /crm/customers/C001 {credit_limit:10000000}\n=> HTTP ${r2.status}\n${r2.body.slice(0,200)}</pre>`);
  await shot('T-04a_cashier_api_ditolak');
};
