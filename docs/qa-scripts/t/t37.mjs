const P = process.env.TP || 'T-37';
export default async ({ login, go, shot, text, page }) => {
  await login('owner');
  await go('/owner/dashboard');
  console.log('OWNER', (await text('main')).slice(0, 1300));
  await shot(`${P}a_owner_dashboard`);
  await go('/accounting');
  console.log('ACC', (await text('main')).slice(0, 1300));
  await shot(`${P}b_accounting_overview`);
  await go('/inventory');
  console.log('INV', (await text('main')).slice(0, 900));
  await shot(`${P}c_inventory_overview`);
};
