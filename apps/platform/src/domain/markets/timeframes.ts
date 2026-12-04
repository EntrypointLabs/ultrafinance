export interface ChartTimeframe {
  id: string
  label: string
  aria: string
  /** Candle duration in milliseconds. */
  ms: number
  /** Number of candles generated for the chart. */
  n: number
  /** Per-candle volatility used when generating the series. */
  vol: number
  /** Phrase describing the span the chart covers, e.g. `in the past 24 hours`. */
  range: string
  /** Hover labels show the time of day rather than the year. */
  intra: boolean
}

export const chartTimeframes: ChartTimeframe[] = [
  {
    id: '15m',
    label: '15m',
    aria: '15 minute candles',
    ms: 9e5,
    n: 96,
    vol: 0.0018,
    range: 'in the past 24 hours',
    intra: true,
  },
  {
    id: '1H',
    label: '1H',
    aria: '1 hour candles',
    ms: 36e5,
    n: 96,
    vol: 0.0035,
    range: 'in the past 4 days',
    intra: true,
  },
  {
    id: '4H',
    label: '4H',
    aria: '4 hour candles',
    ms: 144e5,
    n: 90,
    vol: 0.007,
    range: 'in the past 15 days',
    intra: true,
  },
  {
    id: '1D',
    label: '1D',
    aria: '1 day candles',
    ms: 864e5,
    n: 90,
    vol: 0.018,
    range: 'in the past 3 months',
    intra: false,
  },
  {
    id: '1W',
    label: '1W',
    aria: '1 week candles',
    ms: 6048e5,
    n: 78,
    vol: 0.045,
    range: 'in the past 18 months',
    intra: false,
  },
]
