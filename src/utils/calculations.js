import { THUMB_RULES, PRICE_DB, QUALITY_MULT, MAT_META } from './constants';

export function calcBOQ(area, floors, type, quality) {
  const rules  = THUMB_RULES[type] || THUMB_RULES['Residential'];
  const prices = PRICE_DB[quality]  || PRICE_DB['Standard'];
  const qm     = QUALITY_MULT[quality] || 1.0;
  const totalArea = area * floors;   // total built-up area across all floors
  const items = [];
  
  for (const [mat, ruleQty] of Object.entries(rules)) {
    const meta  = MAT_META[mat];
    const price = prices[mat];
    // Quantity = totalArea × thumb-rule-per-sqft × quality multiplier (rounded)
    const qty       = Math.round(totalArea * ruleQty * qm);
    const totalCost = qty * price;
    const confAdj   = meta.conf + (Math.random() * 4 - 2);
    items.push({
      mat, label: meta.label, qty, unit: meta.unit,
      unitRate: price, totalCost, color: meta.color,
      conf: Math.round(confAdj),
      grade: confAdj >= 93 ? 'A' : confAdj >= 86 ? 'B' : confAdj >= 78 ? 'C' : 'D'
    });
  }
  return items;
}

export function calcDuration(floors, area) {
  const base  = 6 + (floors * 3);
  const extra = area > 5000 ? 3 : area > 2000 ? 1 : 0;
  return base + extra;
}
