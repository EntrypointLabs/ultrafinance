export function formatUsd(value: number) {
  return value.toLocaleString('en-US')
}

export function formatMarketPrice(price: number) {
  return price < 10
    ? price.toFixed(4)
    : price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function formatSignedPercent(change: number) {
  return `${change > 0 ? '+' : ''}${change.toFixed(2)}%`
}
