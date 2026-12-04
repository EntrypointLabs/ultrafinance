import { Fragment } from 'react'

export interface Wire {
  path: string
  isDashed?: boolean
  isFlowing?: boolean
  pulse?: { durationSeconds: number; delaySeconds: number }
}

export interface WireCanvas {
  width: number
  height: number
  wires: Wire[]
}

function TravellingPulse({ path, durationSeconds, delaySeconds }: { path: string; durationSeconds: number; delaySeconds: number }) {
  return (
    <circle r="4" fill="#6f97ff" opacity="0">
      <animateMotion dur={`${durationSeconds}s`} begin={`${delaySeconds}s`} repeatCount="indefinite" path={path} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur={`${durationSeconds}s`} begin={`${delaySeconds}s`} repeatCount="indefinite" />
    </circle>
  )
}

export function ConnectorWires({ canvas }: { canvas: WireCanvas }) {
  return (
    <svg className="w" viewBox={`0 0 ${canvas.width} ${canvas.height}`}>
      {canvas.wires.map((wire, index) => (
        <Fragment key={index}>
          <path
            className={wire.isFlowing ? 'flow' : ''}
            d={wire.path}
            fill="none"
            stroke="#4a4a4a"
            strokeWidth="1.5"
            strokeDasharray={wire.isDashed ? '4 5' : undefined}
            strokeLinecap="round"
          />
          {wire.pulse && <TravellingPulse path={wire.path} {...wire.pulse} />}
        </Fragment>
      ))}
    </svg>
  )
}
