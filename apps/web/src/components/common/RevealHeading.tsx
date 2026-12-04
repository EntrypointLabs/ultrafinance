import { useRef, type CSSProperties } from 'react'
import { useHasEnteredView } from '../../hooks/useHasEnteredView'
import { classNames } from '../../lib/classNames'
import { useIsRevealArmed } from './RevealArmingContext'

const WORD_STAGGER_SECONDS = 0.06

type HeadingToken = { kind: 'space'; text: string } | { kind: 'word'; text: string; wordIndex: number }

function tokenizeWords(text: string): HeadingToken[] {
  let wordIndex = 0
  return text
    .split(/(\s+)/)
    .filter(Boolean)
    .map((part) => (/^\s+$/.test(part) ? { kind: 'space', text: part } : { kind: 'word', text: part, wordIndex: wordIndex++ }))
}

interface RevealHeadingProps {
  as: 'h1' | 'h2'
  text: string
  className?: string
}

export function RevealHeading({ as: Tag, text, className }: RevealHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const hasEntered = useHasEnteredView(ref)
  const isArmed = useIsRevealArmed()

  if (!isArmed) {
    return (
      <Tag ref={ref} className={className}>
        {text}
      </Tag>
    )
  }

  return (
    <Tag ref={ref} className={classNames(className, 'rv-split', hasEntered && 'in')}>
      {tokenizeWords(text).map((token, index) =>
        token.kind === 'space' ? (
          token.text
        ) : (
          <span className="rvw" key={index}>
            <span style={{ '--d': token.wordIndex * WORD_STAGGER_SECONDS + 's' } as CSSProperties}>{token.text}</span>
          </span>
        ),
      )}
    </Tag>
  )
}
