import { Fragment } from 'react'
import { createSeededRandom } from '../../../lib/seededRandom'

const DAYS = 30
const WIDTH = 600
const HEIGHT = 118
const BAR_SLOT_WIDTH = WIDTH / DAYS

// ChartSeries is one stacked layer: its colour and how tall its bars run.
export interface ChartSeries {
  color: string
  base: number
  spread: number
  growth: number
}

// buildBars works out each day's stacked bar heights from a fixed seed so the chart never changes.
function buildBars(series: ChartSeries[], seed: number) {
  const random = createSeededRandom(seed)
  const scale = HEIGHT / series.reduce((total, layer) => total + layer.base + layer.spread + layer.growth * DAYS, 0)
  return Array.from({ length: DAYS }, (_, day) => {
    let top = HEIGHT
    const parts = series.map((layer) => {
      const height = (layer.base + random() * layer.spread + day * layer.growth) * scale
      top -= height
      return { y: top, height, color: layer.color }
    })
    return { x: day * BAR_SLOT_WIDTH + BAR_SLOT_WIDTH * 0.18, width: BAR_SLOT_WIDTH * 0.64, parts }
  })
}

// StackedBarChart draws thirty days of stacked volume bars.
export function StackedBarChart({ series, seed }: { series: ChartSeries[]; seed: number }) {
  const bars = buildBars(series, seed)
  return (
    <svg className="chart" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
      {bars.map((bar) => (
        <Fragment key={bar.x}>
          {bar.parts.map((part) => (
            <rect key={part.color} x={bar.x} y={part.y} width={bar.width} height={part.height} fill={part.color} />
          ))}
        </Fragment>
      ))}
    </svg>
  )
}
