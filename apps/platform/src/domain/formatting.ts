/** Price with precision that scales down as the magnitude grows (1 decimal above 10k, up to 12 for micro-prices). */
export function formatPrice(price: number): string {
  const magnitude = Math.abs(price)
  if (magnitude >= 1e4) return price.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  if (magnitude >= 1e3) return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  if (magnitude >= 100) return price.toFixed(3)
  if (magnitude >= 1) return price.toFixed(4)
  if (magnitude) return price.toFixed(Math.min(12, 3 - Math.floor(Math.log10(magnitude))))
  return '0'
}

export function formatUsd(amount: number): string {
  return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function formatFixed(value: number, fractionDigits?: number | null): string {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits ?? 2,
    maximumFractionDigits: fractionDigits ?? 2,
  })
}

/** 1.23B / 4.56M / 7.8K / 12 */
export function formatCompact(value: number): string {
  if (value >= 1e9) return (value / 1e9).toFixed(2) + 'B'
  if (value >= 1e6) return (value / 1e6).toFixed(2) + 'M'
  if (value >= 1e3) return (value / 1e3).toFixed(1) + 'K'
  return value.toFixed(0)
}

export function formatChangeArrow(percent: number): string {
  return (percent >= 0 ? '▲ ' : '▼ ') + Math.abs(percent).toFixed(2) + '%'
}

/** Parses labels such as `$1.72B`, `$812.4M` or `$860K` back into a number. */
export function parseCompactUsd(label: string): number {
  const amount = parseFloat(label.replace(/[$,]/g, ''))
  if (/B/.test(label)) return amount * 1e9
  if (/M/.test(label)) return amount * 1e6
  if (/K/.test(label)) return amount * 1e3
  return amount
}

export function formatQuantity(quantity: number): string {
  if (quantity >= 1e6) return (quantity / 1e6).toFixed(1) + 'M'
  if (quantity >= 1e3) return quantity.toLocaleString('en-US', { maximumFractionDigits: 0 })
  if (quantity >= 1) return String(Math.round(quantity * 1e4) / 1e4)
  return quantity.toFixed(4)
}

/** `+1.23%` / `-0.40%` */
export function formatSignedPercent(percent: number, fractionDigits: number): string {
  return (percent >= 0 ? '+' : '') + percent.toFixed(fractionDigits) + '%'
}

export function formatSignedUsd(amount: number): string {
  return (
    (amount >= 0 ? '+$' : '-$') +
    Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  )
}
