import { useRef, useState } from 'react'
import { AVATARS } from '../../content/avatars'
import { useIsInView } from '../../hooks/useIsInView'
import { useVisibleTabInterval } from '../../hooks/useVisibleTabInterval'
import { classNames } from '../../lib/classNames'
import type { Wire } from './ConnectorWires'
import { ConnectorWires } from './ConnectorWires'
import { boxRelativeTo, useConnectorLayout } from './useConnectorLayout'

const OPEN_SEATS = ['Trading engineer', 'Infra engineer', 'Security engineer', 'Compliance lead']
const HIRING_STAGES = [
  { status: 'Open role', tone: 'mute' },
  { status: 'Interviewing', tone: 'up' },
  { status: 'Offer declined', tone: 'down' },
  { status: 'Reopened', tone: 'mute' },
]
const HIRING_CYCLE_LENGTH = 5
const HIRING_STEP_MS = 1700
const SAME_COLUMN_TOLERANCE_PX = 4

function seatStateAt(hiringStep: number, seatIndex: number) {
  const phase = (hiringStep + seatIndex) % HIRING_CYCLE_LENGTH
  if (phase === 0) return { ...HIRING_STAGES[0], candidateAvatar: undefined, hasCandidate: false }
  return {
    ...HIRING_STAGES[Math.min(phase, 3)],
    candidateAvatar: AVATARS[(hiringStep * 3 + seatIndex * 2) % AVATARS.length],
    hasCandidate: phase === 1 || phase === 2,
  }
}

function routeTeamToSeats(container: HTMLElement, containerRect: DOMRect): Wire[] {
  const team = boxRelativeTo(container.querySelector('.app')!, containerRect)
  const seats = [...container.querySelectorAll('.role')].map((seat) => boxRelativeTo(seat, containerRect))
  const busY = (team.bottom + seats[0].top) / 2
  const isSingleColumn = Math.abs(seats[0].centerX - seats[1].centerX) < SAME_COLUMN_TOLERANCE_PX
  const wires: Wire[] = [{ path: `M${team.centerX} ${team.bottom} V${busY}` }]

  if (isSingleColumn) {
    wires.push({ path: `M${team.centerX} ${busY} V${seats[0].top}` })
    seats.forEach((seat, index) => {
      if (index) wires.push({ path: `M${seat.centerX} ${seats[index - 1].bottom} V${seat.top}`, isDashed: true, isFlowing: true })
    })
    return wires
  }

  wires.push({ path: `M${seats[0].centerX} ${busY} H${seats[1].centerX}` })
  seats.forEach((seat, index) => {
    if (index < 2) wires.push({ path: `M${seat.centerX} ${busY} V${seat.top}` })
    else wires.push({ path: `M${seat.centerX} ${seats[index - 2].bottom} V${seat.top}`, isDashed: true, isFlowing: true })
  })
  return wires
}

export function UnfilledRolesDiagram() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useIsInView(ref, 0.25)
  const { isCompact, canvas } = useConnectorLayout(ref, 460, routeTeamToSeats)
  const [hiringStep, setHiringStep] = useState(1)
  useVisibleTabInterval(() => setHiringStep((step) => step + 1), HIRING_STEP_MS, isInView)

  return (
    <div ref={ref} className={classNames('dg2', isCompact && 'compact', isInView && 'play')} id="dg3">
      {canvas && <ConnectorWires canvas={canvas} />}
      <span className="n app team" style={{ left: '50%', top: 26, transform: 'translateX(-50%)' }}>
        <span className="stk3">
          {AVATARS.slice(0, 3).map((avatar) => (
            <img key={avatar} src={avatar} alt="" />
          ))}
        </span>
        Your team
      </span>
      <div className="rgrid">
        {OPEN_SEATS.map((seat, seatIndex) => {
          const state = seatStateAt(hiringStep, seatIndex)
          return (
            <span key={seat} className={classNames('role', state.hasCandidate && 'has')} data-k={seatIndex} data-s={state.tone}>
              <span className="slot">
                <img src={state.candidateAvatar} alt="" />
              </span>
              <span>
                <b>{seat}</b>
                <small>
                  <span className="stt">{state.status}</span>
                </small>
              </span>
            </span>
          )
        })}
      </div>
    </div>
  )
}
