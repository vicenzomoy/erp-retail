export default async ({ login, go, shot, text, page }) => {
  await login('warehouse');
  await go('/inventory/products/TSP-M-BLK');
  console.log('T07 PRODUCT', (await text('body')).slice(0, 2000));
  await shot('T-07a_produk_TSP-M-BLK');
  await go('/inventory/products/stock-by-location');
  const t = await text('body');
  console.log('T07 SBL', t.slice(0, 600));
  const i = t.indexOf('TSP-M-BLK');
  console.log('T07 SBL row', t.slice(Math.max(0, i - 200), i + 600));
  await shot('T-07b_stock_by_location');
  await go('/inventory/products/TSP-L-BLK');
  console.log('T08 L', (await text('body')).slice(0, 1600));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
};
