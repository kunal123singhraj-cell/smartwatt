// Slab-wise bill: each slab's rate applies only to units inside that slab.
function calcBill(units, tariff) {
  let left = units, prev = 0, energy = 0;
  const breakdown = [];
  for (const s of tariff.slabs) {
    const cap = s.upTo == null ? Infinity : s.upTo - prev;
    const used = Math.max(0, Math.min(left, cap));
    if (used > 0) breakdown.push({ from: prev, to: prev + used, units: used, rate: s.rate, amount: +(used * s.rate).toFixed(2) });
    energy += used * s.rate; left -= used; prev = s.upTo == null ? prev : s.upTo;
    if (left <= 0) break;
  }
  const total = energy + (tariff.fixedCharge || 0);
  return { units, energy: +energy.toFixed(2), fixedCharge: tariff.fixedCharge || 0, total: +total.toFixed(2), breakdown };
}

// "See every watt": kWh and share of the bill per appliance.
function applianceBreakdown(list, days, tariff) {
  const rows = list.map(a => ({ ...a, kwh: +((a.watts * a.hoursPerDay * (a.qty || 1) * days) / 1000).toFixed(2) }));
  const units = rows.reduce((t, r) => t + r.kwh, 0);
  const bill = calcBill(units, tariff);
  return {
    totalUnits: +units.toFixed(2), bill,
    appliances: rows.map(r => ({ ...r, sharePct: units ? +((r.kwh / units) * 100).toFixed(1) : 0,
      cost: units ? +((r.kwh / units) * bill.total).toFixed(2) : 0 })).sort((a, b) => b.kwh - a.kwh)
  };
}

// Mid-cycle forecast + warning about the next slab.
function predict(unitsSoFar, day, cycleDays, tariff) {
  const projected = (unitsSoFar / day) * cycleDays;
  const bill = calcBill(projected, tariff);
  const nextSlab = tariff.slabs.find(s => s.upTo != null && s.upTo > unitsSoFar);
  let warning = null;
  if (nextSlab && projected > nextSlab.upTo) {
    const crossDay = Math.ceil((nextSlab.upTo / unitsSoFar) * day);
    warning = `At this pace you cross ${nextSlab.upTo} units around day ${crossDay} and move into a higher-rate slab.`;
  }
  return { projectedUnits: +projected.toFixed(1), projectedBill: bill.total, warning };
}

module.exports = { calcBill, applianceBreakdown, predict };
