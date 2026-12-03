// Revenue and dealer-profit series for the Overview chart, built from the
// scoped total revenue (deterministic, as in the prototype).

const MONTH_WEIGHTS = [0.6, 0.8, 1.1, 0.7, 0.9, 1.2, 1.35, 1.5, 1.0, 1.15, 1.3, 1.05];
const YEAR_FACTORS = [0.42, 0.61, 0.78, 1.0];
const DAY_COUNT = 14;

// "day": last 14 days, "month": trailing 12 months, "year": last 4 years.
export function buildRevenueSeries(total, scale) {
  if (scale === 'day') {
    const now = new Date();
    const daily = total / 30;
    const out = [];
    for (let i = DAY_COUNT - 1; i >= 0; i -= 1) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const weight = 0.55 + 0.9 * Math.abs(Math.sin((d.getDate() + d.getMonth() * 3) * 1.3));
      out.push({
        label: d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' }),
        revenue: Math.round(daily * weight),
      });
    }
    return out;
  }
  if (scale === 'year') {
    const thisYear = new Date().getFullYear();
    const annual = total * 12;
    return YEAR_FACTORS.map((factor, i) => ({
      label: String(thisYear - (YEAR_FACTORS.length - 1) + i),
      revenue: Math.round(annual * factor),
      current: i === YEAR_FACTORS.length - 1,
    }));
  }
  const weightSum = MONTH_WEIGHTS.reduce((a, b) => a + b, 0);
  const now = new Date();
  return MONTH_WEIGHTS.map((weight, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (11 - i), 1);
    return {
      label: d.toLocaleDateString('en-US', { month: 'short' }),
      revenue: Math.round((total * weight) / weightSum),
      current: i === 11,
    };
  });
}

// Adds each point's dealer profit: margin varies 30-38% by position.
export function withProfit(series) {
  return series.map((point, i) => {
    const margin = 0.3 + 0.08 * (((i * 37) % 10) / 10);
    return { ...point, profit: Math.round(point.revenue * margin), margin };
  });
}

// Axis step: about five ticks, rounded to 1, 2, 2.5, 5 or 10 × a power of ten.
export function tickStep(max) {
  const raw = Math.max(max, 1) / 5;
  const power = 10 ** Math.floor(Math.log10(raw));
  const m = raw / power;
  let step = 10;
  if (m <= 1) step = 1;
  else if (m <= 2) step = 2;
  else if (m <= 2.5) step = 2.5;
  else if (m <= 5) step = 5;
  return step * power;
}
