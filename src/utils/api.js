import { inr } from './constants';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export async function* generateInsightsStream(params, apiKey, demoMode) {
  const { name, type, area, floors, structure, location, quality, year, totalCost, boqData } = params;

  const boqSummary = boqData.map(i =>
    `- ${i.label}: ${i.qty.toLocaleString()} ${i.unit} × ₹${i.unitRate} = ${inr(i.totalCost)}`
  ).join('\n');

  const systemPrompt = `You are a senior civil engineer and construction cost analyst AI. Your role is to analyze Bill of Quantities (BOQ) data and provide expert construction insights, cost optimization advice, risk alerts, and material recommendations. Be specific, practical, and use Indian construction market knowledge. Format your response with clear sections using emoji headings. Be concise but authoritative.`;

  const userPrompt = `Analyze this BOQ and provide expert insights:

PROJECT: ${name}
TYPE: ${type} | AREA: ${area} sq.ft | FLOORS: ${floors} | STRUCTURE: ${structure || 'Framed'}
LOCATION: ${location} | QUALITY: ${quality} | YEAR: ${year || new Date().getFullYear()}
TOTAL ESTIMATED COST: ${inr(totalCost)}

MATERIAL QUANTITIES:
${boqSummary}

Provide:
1. 💰 Cost Optimization (2-3 specific money-saving suggestions with estimated savings)
2. 🏗️ Material Recommendations (quality upgrades or alternatives worth considering)
3. ⚠️ Risk Alerts (price volatility, supply chain, seasonal factors for ${location})
4. 📊 Market Intelligence (current price trends for steel, cement in ${location} region)
5. ✅ Summary Assessment (overall budget efficiency rating and key takeaway)

Be specific to ${location} and ${type} construction. Use INR for all amounts.`;

  if (demoMode || !apiKey) {
    const cementQty  = boqData.find(i => i.mat === 'cement')?.qty  || 0;
    const sandQty    = boqData.find(i => i.mat === 'sand')?.qty    || 0;
    const cementSave = inr(Math.round(cementQty * 22));
    const sandSave   = inr(Math.round(sandQty   * 5));
    const tileSave   = inr(Math.round((area * (floors||1)) * 0.85 * 28));
    const loc        = location || 'your region';
    const yr         = new Date().getFullYear();
    const costPerSqft = Math.round(totalCost / (area * (floors||1)));
    const benchmarks = quality === 'Budget' ? '₹1,600–2,000' : quality === 'Standard' ? '₹2,000–2,700' : '₹2,800–3,800';

    const demoText = `💰 Cost Optimization Opportunities\n\n• M-Sand vs River Sand: Switch from river sand to Manufactured Sand (M-Sand) — saves ₹4–6/cft. With ${sandQty.toLocaleString('en-IN')} cft required, estimated saving: ${sandSave}. No structural compromise; M-Sand is NGT-compliant and preferred in Karnataka.\n\n• Bulk Cement Procurement: Procure 3,000+ bags directly from ACC / UltraTech / Ambuja plants — saves ₹20–25/bag over distributor pricing. Estimated saving on your order: ${cementSave}.\n\n• Tile Sourcing (Morbi Cluster): Source vitrified tiles directly from Morbi, Gujarat manufacturers — saves ₹25–35/sqft vs. local Bangalore distributors. Estimated saving: ${tileSave}.\n\n🏗️ Material Recommendations\n\n• Upgrade to Fe500D / Fe550D TMT Steel: Only 4–5% cost premium over Fe415, but provides 10–12% better ductility and IS 1786:2008 seismic compliance. Recommended brands for ${loc}: TATA Tiscon, JSW Neosteel, SAIL TMT.\n\n• OPC 53 → PPC for Non-structural Work: Use OPC 53 (₹420–470/bag) for RCC and foundations. Switch to PPC Grade cement (₹380–410/bag) for masonry and plastering — saves ₹30–40/bag on ~30% of total cement volume.\n\n⚠️ Risk Alerts\n\n• Steel Price Volatility: TMT steel prices in ${loc} are trending upward (6–9% YoY in ${yr}). Recommend locking in ≥60% of your steel quantity via purchase order or forward contract within the next 30 days.\n\n📊 Market Intelligence (${loc}, ${yr})\n\n• OPC 53 Cement:          ₹410–470/bag (50 kg) | PPC: ₹380–420/bag\n• TMT Steel Fe500D:        ₹66–80/kg (₹66,000–80,000/MT) — upward trend\n\n✅ Summary Assessment\n\nBudget Efficiency: ${totalCost < 5000000 ? 'A+' : totalCost < 15000000 ? 'A' : 'B+'} (Top quartile for ${type} construction in ${loc})\n\nTotal Cost: ${inr(totalCost)} for ${(area * (floors||1)).toLocaleString('en-IN')} sqft effective area = ₹${costPerSqft.toLocaleString('en-IN')}/sqft constructed cost.\nMarket Benchmark for ${quality} ${type}: ${benchmarks}/sqft — your estimate is well-calibrated.\n\nKey Takeaway: Strong estimate — proceed with procurement.`;

    for (let i = 0; i < demoText.length; i += 3) {
      yield demoText.slice(i, i + 3);
      await delay(8);
    }
    return;
  }

  const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent?key=${apiKey}`;
  const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

  try {
    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: fullPrompt }] }],
        generationConfig: { maxOutputTokens: 1500, temperature: 0.7 }
      })
    });

    if (!response.ok) {
      let errMsg = 'Unknown error';
      try { const e = await response.json(); errMsg = e.error?.message || JSON.stringify(e); } catch {}
      throw new Error(`Gemini API Error (${response.status}): ${errMsg}\n\nTip: Check your API key at aistudio.google.com or switch to Demo Mode.`);
    }

    const reader  = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let rawBuffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      rawBuffer += decoder.decode(value, { stream: true });
      const matches = rawBuffer.matchAll(/"text":\s*"((?:[^"\\]|\\[\s\S])*)"/g);
      let lastIndex = 0;
      for (const m of matches) {
        const decoded = m[1].replace(/\\n/g,'\n').replace(/\\t/g,'\t').replace(/\\"/g,'"').replace(/\\\\/g,'\\');
        yield decoded;
        lastIndex = m.index + m[0].length;
      }
      if (lastIndex > 0) rawBuffer = rawBuffer.slice(lastIndex);
      if (rawBuffer.length > 4000) rawBuffer = '';
    }
  } catch (err) {
    throw err;
  }
}
