import type { CarModel, GarageCondition } from '@/types/car';
import { formatUSD } from './cars';

export interface GarageSummaryRow {
  car: CarModel;
  condition: GarageCondition;
  quantity: number;
  unitValue: number;
  subtotal: number;
}

export function buildGarageShareText(
  rows: GarageSummaryRow[],
  totalCount: number,
  portfolioValue: number
): string {
  const cardedCount = rows
    .filter((r) => r.condition === 'carded')
    .reduce((s, r) => s + r.quantity, 0);
  const looseCount = totalCount - cardedCount;

  const lines = [
    `My 1:64 Diecast Garage — ${formatUSD(portfolioValue)} est. value`,
    `${totalCount} cars owned (${cardedCount} carded / ${looseCount} loose)`,
  ];

  const top3 = rows.slice(0, 3);
  if (top3.length > 0) {
    lines.push('', 'Top Grails:');
    top3.forEach((row, idx) => {
      lines.push(
        `${idx + 1}. ${row.car.year} ${row.car.modelName} (${row.car.series}, ${row.condition}) — ${formatUSD(row.unitValue)}`
      );
    });
  }

  lines.push('', 'Track yours free at https://diecastpricecheck.com/my-garage');
  return lines.join('\n');
}

function truncateToWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  if (maxWidth <= 0) return '…';
  if (ctx.measureText(text).width <= maxWidth) return text;

  const ellipsis = '…';
  let trimmed = text;
  while (
    trimmed.length > 0 &&
    ctx.measureText(trimmed + ellipsis).width > maxWidth
  ) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed.trimEnd() + ellipsis;
}

export function downloadGarageShareCardPng(
  rows: GarageSummaryRow[],
  totalCount: number,
  portfolioValue: number
): void {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Dark motorsport background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#090d16');
  bg.addColorStop(0.6, '#0f172a');
  bg.addColorStop(1, '#1e293b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle top accent bar
  const bar = ctx.createLinearGradient(0, 0, width, 0);
  bar.addColorStop(0, '#f59e0b');
  bar.addColorStop(0.5, '#e11d48');
  bar.addColorStop(1, '#0284c7');
  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, width, 10);

  // Brand wordmark
  ctx.font = '900 40px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('Diecast', 64, 86);
  const diecastW = ctx.measureText('Diecast').width;
  ctx.fillStyle = '#fbbf24';
  ctx.fillText('PriceCheck', 64 + diecastW, 86);
  const pcW = ctx.measureText('PriceCheck').width;
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('.com', 64 + diecastW + pcW, 86);

  ctx.font = '700 20px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('MY 1:64 COLLECTOR PORTFOLIO SNAPSHOT', 64, 122);

  // KPI cards
  const cardedCount = rows
    .filter((r) => r.condition === 'carded')
    .reduce((s, r) => s + r.quantity, 0);
  const looseCount = totalCount - cardedCount;

  // Portfolio Value Card
  ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
  ctx.fillRect(64, 165, 560, 150);
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(64, 165, 560, 150);

  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#6ee7b7';
  ctx.fillText('ESTIMATED PORTFOLIO VALUE', 96, 212);
  ctx.font = '900 72px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#34d399';
  ctx.fillText(formatUSD(portfolioValue), 96, 288);

  // Counts Card
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(654, 165, 482, 150);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.strokeRect(654, 165, 482, 150);

  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('TOTAL CARS OWNED', 686, 212);
  ctx.font = '900 68px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(String(totalCount), 686, 286);

  ctx.font = '600 22px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(`${cardedCount} Carded`, 880, 246);
  ctx.fillText(`${looseCount} Loose`, 880, 282);

  // Top 3 Grails
  ctx.font = '800 20px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#fbbf24';
  ctx.fillText('TOP GRAILS IN GARAGE', 64, 368);

  const top3 = rows.slice(0, 3);
  top3.forEach((row, i) => {
    const y = 392 + i * 56;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(64, y, 1072, 46);

    ctx.fillStyle = row.car.accentColor || '#f59e0b';
    ctx.beginPath();
    ctx.arc(92, y + 23, 9, 0, Math.PI * 2);
    ctx.fill();

    const priceText = formatUSD(row.unitValue);
    ctx.font = '800 22px system-ui, -apple-system, sans-serif';
    const priceWidth = ctx.measureText(priceText).width;

    const suffix = `  (${row.car.series} • ${row.condition.toUpperCase()})`;
    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    const suffixWidth = ctx.measureText(suffix).width;

    const maxRowRight = 1112 - priceWidth - 28;
    ctx.font = '800 22px system-ui, -apple-system, sans-serif';
    const maxTitleWidth = maxRowRight - 116 - suffixWidth;
    const rawTitle = `${row.car.year} ${row.car.modelName}`;
    const displayTitle = truncateToWidth(ctx, rawTitle, maxTitleWidth);

    ctx.fillStyle = '#f8fafc';
    ctx.fillText(displayTitle, 116, y + 31);
    const titleWidth = ctx.measureText(displayTitle).width;

    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(suffix, 116 + titleWidth, y + 30);

    ctx.font = '800 22px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(priceText, 1112, y + 31);
    ctx.textAlign = 'left';
  });

  // Footer
  ctx.font = '600 18px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(
    'Track your Hot Wheels STH, RLC & Chase collection free at diecastpricecheck.com/my-garage',
    64,
    594
  );

  const link = document.createElement('a');
  const today = new Date().toISOString().slice(0, 10);
  link.download = `diecastpricecheck-garage-card-${today}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
