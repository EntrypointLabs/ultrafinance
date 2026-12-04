import { createSeededRandom, hashString } from '../../lib/seededRandom'

/**
 * A seeded random walk of `length` points that ends exactly at `endPrice`.
 * Roughly one step in twenty gets an extra shock to produce occasional spikes.
 */
export function generatePriceSeries(
  seedKey: string,
  length: number,
  endPrice: number,
  volatility: number,
  drift: number,
): number[] {
  const random = createSeededRandom(hashString(seedKey))
  const relativeLevels: number[] = []
  let level = 1
  for (let index = 0; index < length; index++) {
    let change = (random() - 0.5) * volatility * 2
    if (random() < 0.05) change += (random() - 0.5) * volatility * 7
    level = level * (1 + change + drift)
    relativeLevels.push(level)
  }
  const scale = endPrice / relativeLevels[relativeLevels.length - 1]
  return relativeLevels.map(function (relativeLevel) {
    return relativeLevel * scale
  })
}

export interface SparklinePath {
  xy: [x: number, y: number][]
  line: string
  area: string
}

export function buildSparklinePath(values: number[], width: number, height: number, padding: number): SparklinePath {
  const min = Math.min.apply(null, values)
  const max = Math.max.apply(null, values)
  const range = max - min || 1
  const points = values.map(function (value, index): [number, number] {
    return [(index / (values.length - 1)) * width, padding + (1 - (value - min) / range) * (height - 2 * padding)]
  })
  const line =
    'M' +
    points
      .map(function (point) {
        return point[0].toFixed(2) + ' ' + point[1].toFixed(2)
      })
      .join(' L')
  return {
    xy: points,
    line,
    area: line + ' L' + width + ' ' + height + ' L0 ' + height + ' Z',
  }
}
