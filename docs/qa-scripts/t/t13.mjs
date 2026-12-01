export default async ({ login, go, shot, text, page }) => {
  await login('warehouse');
  await go('/inventory/reporting/forecast');
  const t = await text('main');
  const i = t.indexOf('TSP-M-BLK');
  console.log('HEAD', t.slice(0, 900));
  console.log('ROW', t.slice(Math.max(0, i - 100), i + 500));
  await shot(process.env.SHOT || 'T-13b_forecast_sesudah_reservasi');
  await go('/inventory/products/TSP-M-BLK');
  const t2 = await text('main');
  const j = t2.indexOf('Kode Lokasi');
  console.log('PROD', t2.slice(j, j + 500));
};
