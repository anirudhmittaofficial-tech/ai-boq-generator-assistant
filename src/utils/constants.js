// ── MATERIAL DATABASE ──
// CPWD / IS-code thumb rules (per sq.ft of built-up area) — updated May 2026
// cement: bags (50 kg), steel: kg, sand: cft, aggregate: cft,
// bricks: nos, tiles: sqft (finishing area ~85% of BUA), paint: Ltr, waterproof: kg
export const THUMB_RULES = {
  Residential: { cement:0.42, steel:4.2,  sand:1.85, aggregate:3.0,  bricks:8.5,  tiles:0.90, paint:0.28, waterproof:0.18 },
  Commercial:  { cement:0.50, steel:5.5,  sand:2.10, aggregate:3.7,  bricks:7.5,  tiles:1.05, paint:0.32, waterproof:0.22 },
  Industrial:  { cement:0.58, steel:8.0,  sand:2.50, aggregate:4.5,  bricks:5.0,  tiles:0.40, paint:0.14, waterproof:0.12 },
  'Mixed-Use': { cement:0.46, steel:4.9,  sand:2.00, aggregate:3.4,  bricks:8.0,  tiles:0.98, paint:0.30, waterproof:0.20 }
};

// Quality multipliers applied to quantities (affects grade/spec, not unit rate)
export const QUALITY_MULT = { Budget:0.88, Standard:1.00, Premium:1.18 };

// ── CURRENT MARKET PRICES (India, May 2026) ──
// cement per bag (50 kg) | steel per kg | sand per cft (M-Sand/river mix)
// aggregate per cft | bricks per piece | tiles per sqft | paint per Ltr | waterproof per kg
export const PRICE_DB = {
  Budget:   { cement:400, steel:66,  sand:26,  aggregate:20, bricks:8,   tiles:62,  paint:200, waterproof:120 },
  Standard: { cement:435, steel:72,  sand:30,  aggregate:24, bricks:10,  tiles:95,  paint:280, waterproof:180 },
  Premium:  { cement:470, steel:80,  sand:35,  aggregate:28, bricks:14,  tiles:155, paint:420, waterproof:260 }
};

export const MAT_META = {
  cement:    { label:'Cement (OPC 53 Grade)',   unit:'bags', color:'#F59E0B', conf:96 },
  steel:     { label:'TMT Steel Fe500D',         unit:'kg',   color:'#EF4444', conf:94 },
  sand:      { label:'M-Sand / River Sand',      unit:'cft',  color:'#F9A825', conf:91 },
  aggregate: { label:'Coarse Aggregate 20mm',    unit:'cft',  color:'#78909C', conf:93 },
  bricks:    { label:'Wire-Cut Bricks / Blocks', unit:'nos',  color:'#D84315', conf:88 },
  tiles:     { label:'Vitrified Tiles 2×2 ft',   unit:'sqft', color:'#3B82F6', conf:85 },
  paint:     { label:'Interior Emulsion Paint',  unit:'Ltr',  color:'#10B981', conf:82 },
  waterproof:{ label:'Waterproofing Compound',   unit:'kg',   color:'#8B5CF6', conf:87 }
};

export const GRADE_COLORS = { A:'#10B981', B:'#3B82F6', C:'#F59E0B', D:'#EF4444' };

export function inr(n) {
  if (n >= 10000000) return '₹' + (n/10000000).toFixed(2) + 'Cr';
  if (n >= 100000)   return '₹' + (n/100000).toFixed(2) + 'L';
  if (n >= 1000)     return '₹' + (n/1000).toFixed(1) + 'K';
  return '₹' + n.toLocaleString('en-IN');
}
