const P = process.env.TP || 'T-37';
export default async ({ login, go, shot, text, page }) => {
  await login('owner');
  await go('/inventory/products/stock-by-location');
  const t = await text('main');
  console.log('SBL', t.split('\n').filter(l => /PCS|Rp 2/.test(l)).slice(0, 6).join(' | '));
  await shot(`${P}d_nilai_stok_drilldown`);
  await go('/owner/reports/receivables');
  console.log('AR', (await text('main')).split('\n').filter(l => /INV|Rp/.test(l)).slice(0, 5).join(' | '));
  await shot(`${P}e_drilldown_piutang`);
  await go('/owner/reports/cash-bank');
  console.log('CASH', (await text('main')).split('\n').filter(l => /Kas|Bank|POS|Rp/.test(l)).slice(0, 10).join(' | '));
  await shot(`${P}f_drilldown_kas_bank`);
};
