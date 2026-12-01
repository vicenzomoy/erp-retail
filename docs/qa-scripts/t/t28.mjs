export default async ({ login, go, shot, text, page, api }) => {
  await login('finance');
  await go('/accounting/invoices/' + 'INV/2026/12/0001');
  const id = encodeURIComponent('INV/2026/12/0001');
  const r1 = await api('POST', `/accounting/invoices/${id}/post`, {});
  const r2 = await api('POST', `/accounting/invoices/INV/2026/12/0001/post`, {});
  console.log('R1', r1.status, r1.location, r1.body.slice(0, 300));
  console.log('R2', r2.status, r2.location, r2.body.slice(0, 300));
  await go('/accounting/invoices/INV/2026/12/0001');
  console.log('FLASH', (await text('main')).slice(0, 200));
  await page.setContent(`<pre style="font:14px monospace;padding:20px;white-space:pre-wrap">T-28 Post ulang Customer Invoice yang sudah Posted (finance.demo)\n\nPOST /accounting/invoices/${id}/post => HTTP ${r1.status} -> ${r1.location ?? ''}\nPOST /accounting/invoices/INV/2026/12/0001/post => HTTP ${r2.status} -> ${r2.location ?? ''}\n</pre>`);
  await shot('T-28a_post_ulang_api');
};
