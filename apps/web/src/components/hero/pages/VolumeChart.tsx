import { Fragment } from 'react'
import { createSeededRandom } from '../../../lib/seededRandom'

const DAYS = 30
const WIDTH = 600
const HEIGHT = 118
const BAR_SLOT_WIDTH = WIDTH / DAYS

function createVolumeBars() {
  const random = createSeededRandom(19)
  return Array.from({ length: DAYS }, (_, day) => {
    const perpsHeight = 40 + random() * 45 + day * 0.6
    const spotHeight = 10 + random() * 22
    return { x: day * BAR_SLOT_WIDTH + BAR_SLOT_WIDTH * 0.18, width: BAR_SLOT_WIDTH * 0.64, perpsHeight, spotHeight }
  })
}

const VOLUME_BARS = createVolumeBars()

export function VolumeChart() {
  return (
    <svg className="chart" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
      {VOLUME_BARS.map((bar) => (
        <Fragment key={bar.x}>
          <rect x={bar.x} y={HEIGHT - bar.perpsHeight} width={bar.width} height={bar.perpsHeight} fill="#dcdcd9" />
          <rect x={bar.x} y={HEIGHT - bar.perpsHeight - bar.spotHeight} width={bar.width} height={bar.spotHeight} fill="#3b6ff6" />
        </Fragment>
      ))}
    </svg>
  )
}
