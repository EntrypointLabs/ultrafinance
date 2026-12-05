import { Fragment, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useHasEnteredView } from '../../hooks/useHasEnteredView'
import { useVisibleTabInterval } from '../../hooks/useVisibleTabInterval'
import { classNames } from '../../lib/classNames'
import { useIsRevealArmed } from '../common/RevealArmingContext'

const MARKET_WORDS = ['Market', 'Stock', 'Commodity', 'Forex Pair', 'Index', 'Perp', 'Spot Market']
const ROTATE_EVERY_MS = 1000
const WORD_STAGGER_SECONDS = 0.06

function useRotatingWord() {
  const [index, setIndex] = useState(0)
  useVisibleTabInterval(() => setIndex((current) => (current + 1) % MARKET_WORDS.length), ROTATE_EVERY_MS)
  return MARKET_WORDS[index]
}

export function HeroHeadline() {
  const ref = useRef<HTMLHeadingElement>(null)
  const hasEntered = useHasEnteredView(ref)
  const isArmed = useIsRevealArmed()
  const word = useRotatingWord()

  const rotator = (
    <span className="hero-rot">
      <span key={word}>{word}</span>
    </span>
  )
  const parts: ReactNode[] = ['Every', <>{rotator}.</>, 'One', 'API.']

  return (
    <h1 ref={ref} aria-label="Every market. One API." className={classNames(isArmed && 'rv-split', isArmed && hasEntered && 'in')}>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          {isArmed ? (
            <span className="rvw" aria-hidden="true">
              <span style={{ '--d': index * WORD_STAGGER_SECONDS + 's' } as CSSProperties}>{part}</span>
            </span>
          ) : (
            <span aria-hidden="true">{part}</span>
          )}
        </Fragment>
      ))}
    </h1>
  )
}
