import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useIsInView } from '../../hooks/useIsInView'
import { classNames } from '../../lib/classNames'

interface MarqueeProps {
  durationSeconds: number
  heightPx: number
  rows: ReactNode[]
}

export function Marquee({ durationSeconds, heightPx, rows }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useIsInView(ref, 0.1)
  const style = { '--mqd': durationSeconds + 's', '--mqh': heightPx + 'px' } as CSSProperties

  return (
    <div ref={ref} className={classNames('mqw', isInView && 'play')} style={style}>
      <div className="mq">
        {rows}
        {rows}
      </div>
    </div>
  )
}
