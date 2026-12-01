export default async ({ login, go, shot, text, page, api }) => {
  await login('sales');
  await go('/');
  console.log('URL', page.url());
  console.log((await text('body')).slice(0, 1500));
  await shot('T-01_beranda_sales');
  await login('cashier');
  await go('/');
  console.log('CASHIER HOME:', (await text('body')).slice(0, 800));
  await go('/accounting/journal-entries');
  console.log('JOURNAL URL', page.url(), (await text('body')).slice(0, 600));
  await shot('T-02_cashier_akses_jurnal_ditolak');
  console.log('API', JSON.stringify(await api('GET', '/accounting/journal-entries')));
};
