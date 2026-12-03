// Revenue & Dealer Profit chart: three KPI tiles (last period vs previous),
// a dual-axis line chart drawn in SVG at the plot's current width, and one
// hover zone per period that shows the crosshair and tooltip (hover only, as
// in the prototype; the values are also listed as visually hidden text).
import { formatMoney } from '../lib/format.js';
import { buildRevenueSeries, tickStep, withProfit } from '../lib/revenue-series.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const HEIGHT = 380;
const PAD_X = 56;
const TOP = 16;
const BASELINE = 336;
const LABEL_Y = 364;
const TICK_GAP = 7;
const TICK_BASELINE_SHIFT = 3.5;
const DOT_RADIUS = 4;
const DEFAULT_WIDTH = 900;
// Smallest space between two x labels before every other one is dropped.
const LABEL_GAP = 4;
// Tablet and mobile: the tooltip may reach into the panel padding but stays
// this far inside the panel.
const TOOLTIP_PANEL_INSET = 8;

function cssBreakpoint(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function widest(texts) {
  return Math.max(0, ...texts.map((text) => text.getComputedTextLength()));
}

function svgEl(tag, attrs = {}, className = '') {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([name, value]) => el.setAttribute(name, value));
  if (className) el.setAttribute('class', className);
  return el;
}

function percentChange(a, b) {
  return b ? Math.round((Math.abs(a - b) / b) * 100) : 0;
}

// Smooth cubic path through the points, control points at the midpoints.
function smoothPath(coords) {
  return coords.map(([px, py], i) => {
    if (i === 0) return `M${px},${py}`;
    const [qx, qy] = coords[i - 1];
    const c = (px - qx) / 2;
    return `C${qx + c},${qy} ${px - c},${py} ${px},${py}`;
  }).join(' ');
}

export function createRevenueChart(section) {
  const plot = section.querySelector('[data-chart-plot]');
  const svg = section.querySelector('[data-chart-svg]');
  const tooltip = section.querySelector('[data-chart-tooltip]');
  const tip = {
    title: tooltip.querySelector('[data-tooltip-title]'),
    revenue: tooltip.querySelector('[data-tooltip-revenue]'),
    profit: tooltip.querySelector('[data-tooltip-profit]'),
    margin: tooltip.querySelector('[data-tooltip-margin]'),
  };
  const kpi = (field, key) => section.querySelector(`[data-chart-kpi-${field}="${key}"]`);
  const values = section.querySelector('[data-chart-values]');

  let width = plot.clientWidth || DEFAULT_WIDTH;
  let points = [];
  let hover = null;
  let zones = [];
  // Axis margins: the prototype's 56px, narrowed on small charts (see drawSvg).
  let pads = { left: PAD_X, right: PAD_X };

  // From the prototype's 1280px minimum width up, hover zones keep the
  // prototype's full step width; below it they stay inside the plot so the
  // page never scrolls sideways.
  const fullWidthZones = window.matchMedia(`(min-width: ${cssBreakpoint('--breakpoint-desktop-min')})`);
  // Tablet and mobile keep the tooltip inside the panel; from 1024px up it is
  // centred on its point as in the prototype.
  const clampTooltip = window.matchMedia(`(max-width: ${cssBreakpoint('--breakpoint-tablet-max')})`);

  function geometry() {
    const n = points.length;
    const x0 = pads.left;
    const x1 = width - pads.right;
    const revTop = Math.max(...points.map((p) => p.revenue), 1);
    const profTop = Math.max(...points.map((p) => p.profit), 1);
    const revStep = tickStep(revTop);
    const profStep = tickStep(profTop);
    const revMax = Math.ceil(revTop / revStep) * revStep;
    const profMax = Math.ceil(profTop / profStep) * profStep;
    return {
      n,
      x0,
      x1,
      x: (i) => x0 + (i * (x1 - x0)) / (n - 1),
      yR: (v) => BASELINE - (v / revMax) * (BASELINE - TOP),
      yP: (v) => BASELINE - (v / profMax) * (BASELINE - TOP),
      revTicks: Array.from({ length: Math.round(revMax / revStep) + 1 }, (_, i) => i * revStep),
      profTicks: Array.from({ length: Math.round(profMax / profStep) + 1 }, (_, i) => i * profStep),
      stepPx: (x1 - x0) / (n - 1),
    };
  }

  function renderKpis() {
    const last = points[points.length - 1];
    const prev = points[points.length - 2] || last;
    const marginPts = Math.round((last.margin - prev.margin) * 100);
    const tiles = [
      { key: 'revenue', label: 'Revenue', value: formatMoney(last.revenue), up: last.revenue >= prev.revenue, delta: `${last.revenue >= prev.revenue ? '+' : '-'}${percentChange(last.revenue, prev.revenue)}%` },
      { key: 'profit', label: 'Dealer Profit', value: formatMoney(last.profit), up: last.profit >= prev.profit, delta: `${last.profit >= prev.profit ? '+' : '-'}${percentChange(last.profit, prev.profit)}%` },
      { key: 'margin', label: 'Margin', value: `${Math.round(last.margin * 100)}%`, up: marginPts >= 0, delta: `${marginPts >= 0 ? '+' : ''}${marginPts} pts` },
    ];
    tiles.forEach((tile) => {
      kpi('label', tile.key).textContent = `${tile.label} · ${last.label}`;
      kpi('value', tile.key).textContent = tile.value;
      const delta = kpi('delta', tile.key);
      delta.textContent = tile.delta;
      delta.classList.toggle('revenue-chart__kpi-delta--up', tile.up);
      delta.classList.toggle('revenue-chart__kpi-delta--down', !tile.up);
    });
  }

  // The plotted values as text for assistive technology.
  function renderValues() {
    values.replaceChildren(...points.map((p) => {
      const item = document.createElement('li');
      item.textContent = `${p.label}${p.current ? ' (current)' : ''}: ${formatMoney(p.revenue)} revenue, ${formatMoney(p.profit)} dealer profit, ${Math.round(p.margin * 100)}% margin`;
      return item;
    }));
  }

  // Draws at the prototype's 56px axis margins. If the x labels would then
  // need thinning, the margins first shrink to what the axis labels need,
  // and only then are labels thinned.
  function drawSvg() {
    pads = { left: PAD_X, right: PAD_X };
    let drawn = buildSvg();
    const labelSpace = widest(drawn.labels) + LABEL_GAP;
    if (labelSpace > geometry().stepPx) {
      const fit = {
        left: Math.min(PAD_X, Math.ceil(widest(drawn.leftTicks) + TICK_GAP)),
        right: Math.min(PAD_X, Math.ceil(widest(drawn.rightTicks) + TICK_GAP)),
      };
      if (fit.left < PAD_X || fit.right < PAD_X) {
        pads = fit;
        drawn = buildSvg();
      }
      thinLabels(drawn.labels, labelSpace);
    }
  }

  function buildSvg() {
    const g = geometry();
    svg.setAttribute('viewBox', `0 0 ${width} ${HEIGHT}`);
    const nodes = [];

    const grid = svgEl('g');
    g.revTicks.slice(1).forEach((t) => {
      grid.append(svgEl('line', { x1: g.x0, y1: g.yR(t), x2: g.x1, y2: g.yR(t) }, 'revenue-chart__gridline'));
    });
    nodes.push(grid, svgEl('line', { x1: g.x0, y1: BASELINE, x2: g.x1, y2: BASELINE }, 'revenue-chart__baseline'));

    const leftTicks = svgEl('g', {}, 'revenue-chart__ticks revenue-chart__ticks--left');
    const leftTexts = g.revTicks.map((t) => {
      const text = svgEl('text', { x: g.x0 - TICK_GAP, y: g.yR(t) + TICK_BASELINE_SHIFT });
      text.textContent = formatMoney(t);
      return text;
    });
    leftTicks.append(...leftTexts);
    const rightTicks = svgEl('g', {}, 'revenue-chart__ticks revenue-chart__ticks--right');
    const rightTexts = g.profTicks.map((t) => {
      const text = svgEl('text', { x: g.x1 + TICK_GAP, y: g.yP(t) + TICK_BASELINE_SHIFT });
      text.textContent = formatMoney(t);
      return text;
    });
    rightTicks.append(...rightTexts);
    nodes.push(leftTicks, rightTicks);

    if (hover != null) {
      nodes.push(svgEl('line', { x1: g.x(hover), y1: TOP, x2: g.x(hover), y2: BASELINE }, 'revenue-chart__crosshair'));
    }
    nodes.push(
      svgEl('path', { d: smoothPath(points.map((p, i) => [g.x(i), g.yR(p.revenue)])) }, 'revenue-chart__line revenue-chart__line--revenue'),
      svgEl('path', { d: smoothPath(points.map((p, i) => [g.x(i), g.yP(p.profit)])) }, 'revenue-chart__line revenue-chart__line--profit'),
    );

    // Dots on the hovered period, or on the last period at the right edge.
    const dotIndex = hover != null ? hover : g.n - 1;
    const dotX = hover != null ? g.x(hover) : g.x1;
    const dots = svgEl('g');
    dots.append(
      svgEl('circle', { cx: dotX, cy: g.yR(points[dotIndex].revenue), r: DOT_RADIUS }, 'revenue-chart__dot revenue-chart__dot--revenue'),
      svgEl('circle', { cx: dotX, cy: g.yP(points[dotIndex].profit), r: DOT_RADIUS }, 'revenue-chart__dot revenue-chart__dot--profit'),
    );
    nodes.push(dots);

    const labels = svgEl('g', {}, `revenue-chart__labels${g.n > 12 ? ' revenue-chart__labels--dense' : ''}`);
    const texts = points.map((p, i) => {
      const current = p.current || i === g.n - 1;
      const text = svgEl('text', { x: g.x(i), y: LABEL_Y }, current ? 'revenue-chart__label--current' : '');
      text.textContent = p.label;
      return text;
    });
    labels.append(...texts);
    nodes.push(labels);

    svg.replaceChildren(...nodes);
    return { labels: texts, leftTicks: leftTexts, rightTicks: rightTexts };
  }

  // Keeps every 2nd x label, or every 3rd when every 2nd still overlaps,
  // counting back from the current period, which is always shown.
  function thinLabels(texts, labelSpace) {
    const g = geometry();
    const every = Math.max(1, Math.ceil(labelSpace / g.stepPx));
    if (every === 1) return;
    texts.forEach((text, i) => {
      const current = points[i].current || i === g.n - 1;
      if (!current && (g.n - 1 - i) % every !== 0) text.remove();
    });
  }

  function renderTooltip() {
    if (hover == null) {
      tooltip.hidden = true;
      return;
    }
    const g = geometry();
    const p = points[hover];
    tip.title.textContent = `${p.label}${p.current ? ' · current' : ''}`;
    tip.revenue.textContent = formatMoney(p.revenue);
    tip.profit.textContent = formatMoney(p.profit);
    tip.margin.textContent = `profit · ${Math.round(p.margin * 100)}%`;
    tooltip.hidden = false;

    let center = g.x(hover);
    if (clampTooltip.matches) {
      // Kept inside the panel, 8px from its edges.
      const half = tooltip.offsetWidth / 2;
      const panel = getComputedStyle(section);
      const minCenter = half - (parseFloat(panel.paddingLeft) - TOOLTIP_PANEL_INSET);
      const maxCenter = width - half + (parseFloat(panel.paddingRight) - TOOLTIP_PANEL_INSET);
      center = Math.max(minCenter, Math.min(center, maxCenter));
    }
    tooltip.style.setProperty('--tooltip-left', `${center}px`);
  }

  function setHover(index) {
    if (hover === index) return;
    hover = index;
    drawSvg();
    renderTooltip();
  }

  function layoutZones() {
    const g = geometry();
    zones.forEach((zone) => zone.remove());
    zones = points.map((p, i) => {
      const zone = document.createElement('div');
      zone.className = 'revenue-chart__zone';
      let left = g.x(i) - g.stepPx / 2;
      let right = g.x(i) + g.stepPx / 2;
      if (!fullWidthZones.matches) {
        left = Math.max(0, left);
        right = Math.min(width, right);
      }
      zone.style.setProperty('--zone-left', `${left}px`);
      zone.style.setProperty('--zone-width', `${right - left}px`);
      zone.addEventListener('mouseenter', () => setHover(i));
      zone.addEventListener('mouseleave', () => setHover(null));
      return zone;
    });
    tooltip.before(...zones);
  }

  function render() {
    drawSvg();
    layoutZones();
    renderTooltip();
  }

  new ResizeObserver(() => {
    const next = plot.clientWidth || DEFAULT_WIDTH;
    if (next === width) return;
    width = next;
    if (points.length) render();
  }).observe(plot);

  return {
    update(totalRevenue, scale) {
      points = withProfit(buildRevenueSeries(totalRevenue, scale));
      hover = null;
      renderKpis();
      renderValues();
      render();
    },
  };
}
