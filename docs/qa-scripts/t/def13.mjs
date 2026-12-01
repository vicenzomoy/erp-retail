export default async ({ login, go, shot, text, page }) => {
  await login('finance');
  await go('/accounting/journal-entries?search=POS%2F0366');
  await shot('DEF-13_jurnal_penutupan_sesi_ganda');
  await go('/accounting/journal-entries?search=POS-ORD-2395');
  await shot('DEF-13_jurnal_penjualan_pos');
};
