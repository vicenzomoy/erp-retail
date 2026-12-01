export default async ({ login, go, shot, text, page }) => {
  await login('sales');
  await go('/crm/leads/create');
  console.log('FORM', (await text('main')).slice(0, 900));
  const inputs = await page.$$eval('input,select,textarea', els => els.map((e, i) => `${i}|${e.type}|${e.value}|${[...(e.options||[])].map(o=>o.value).slice(0,8).join(';')}`));
  console.log('INPUTS', JSON.stringify(inputs));
  const btns = await page.$$eval('button', els => els.map(e => e.innerText.trim().replace(/\n/g,' ')).filter(Boolean));
  console.log('BTNS', JSON.stringify(btns));
};
