import { createSeededRandom, hashString } from '../../lib/seededRandom'

export const dailySeriesLength = 365

/**
 * One seeded value per day for the past year, ending exactly at `endValue`: exponential growth of `dailyGrowth`
 * per day overlaid with a random walk of step size `volatility`. With `withSpikes`, about one day in twenty is
 * multiplied by 1.6 to 3.4.
 */
export function generateDailySeries(
  seedKey: string,
  endValue: number,
  dailyGrowth: number,
  volatility: number,
  withSpikes?: boolean,
): number[] {
  const random = createSeededRandom(hashString(seedKey))
  const values = new Array<number>(dailySeriesLength)
  const walk: number[] = []
  let walkLevel = 0
  for (let day = 0; day < dailySeriesLength; day++) {
    walkLevel += (random() - 0.5) * volatility
    walk.push(walkLevel)
  }
  for (let day = 0; day < dailySeriesLength; day++) {
    const daysAgo = dailySeriesLength - 1 - day
    let factor = Math.exp(-daysAgo * dailyGrowth + walk[day] - walk[dailySeriesLength - 1])
    if (withSpikes && random() < 0.05) factor *= 1.6 + random() * 1.8
    values[day] = endValue * factor
  }
  values[dailySeriesLength - 1] = endValue
  return values
}
