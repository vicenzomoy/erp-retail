export default async ({ login, go, shot, text, page }) => {
  await login('cashier');
  await go('/pos/orders/create');
  console.log('CO', (await text('main')).slice(0, 1500));
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.name||e.id||e.placeholder}|${e.type}|${e.value}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim().replace(/\n/g, ' ')).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns.slice(0, 40)));
};
