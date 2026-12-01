export default async ({ login, go, shot, text, page }) => {
  await login('warehouse');
  await go('/inventory/deliveries/' + encodeURIComponent('WH-PKU/OUT/0002'));
  console.log('URL', page.url());
  console.log('DO', (await text('main')).slice(0, 1500));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim()).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.name||e.id}|${e.type}|${e.value}`));
  console.log('INPUTS', JSON.stringify(inputs));
  await shot('T-15a_delivery_order_sebelum');
};
