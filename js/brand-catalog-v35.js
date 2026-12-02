// Brand collections use the existing live Supabase catalog, not sample products.
const LB_BRANDS = Object.freeze({"guess": {"name": "Guess", "aliases": ["guess"]}, "chanel": {"name": "Chanel", "aliases": ["chanel", "chanelhobo"]}, "valentino": {"name": "Valentino", "aliases": ["valentino", "valentinogaravani"]}, "miu-miu": {"name": "Miu Miu", "aliases": ["miumiu"]}, "demellier": {"name": "DeMellier London", "aliases": ["demellier", "demellierlondon", "demeler", "demelerlondon", "demelier", "demelierlondon"]}, "lacoste": {"name": "Lacoste", "aliases": ["lacoste"]}, "fendi": {"name": "Fendi", "aliases": ["fendi"]}, "prada": {"name": "Prada", "aliases": ["prada"]}, "coach": {"name": "Coach", "aliases": ["coach", "coachnewyork"]}, "hermes": {"name": "Hermès", "aliases": ["hermes"]}, "gucci": {"name": "Gucci", "aliases": ["gucci"]}, "wallets": {"name": "Wallets", "aliases": ["wallet", "wallets"]}, "saint-laurent": {"name": "Saint Laurent", "aliases": ["saintlaurent", "ysl", "yvessaintlaurent", "saintlaurentparis"]}, "polene": {"name": "Polène", "aliases": ["polene", "poleneparis"]}, "louis-vuitton": {"name": "Louis Vuitton", "aliases": ["louisvuitton", "lv"]}, "chanel-hobo": {"name": "Chanel Hobo", "aliases": ["chanelhobo"]}});
const lbBrandKey = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function lbMatchesBrand(product, slug) {
  if (!Object.hasOwn(LB_BRANDS, slug)) return false;
  const b = lbBrandKey(product.brand);
  const name = String(product.name ?? '').toLowerCase();
  if (slug === 'wallets') return ['wallet','wallets'].includes(b) || (typeof inCategory==='function' && inCategory(product,'wallets')) || ['wallet','wallets'].includes(String(product.cat).toLowerCase()) || /\bwallets?\b|ארנק|محفظة|محافظ/i.test(name);
  if (slug === 'chanel-hobo') return b === 'chanelhobo' || (b === 'chanel' && /\bhobo\b|הובו/i.test(name));
  return LB_BRANDS[slug].aliases.includes(b);
}
function lbBrandName(slug) { return Object.hasOwn(LB_BRANDS,slug) ? LB_BRANDS[slug].name : ''; }
