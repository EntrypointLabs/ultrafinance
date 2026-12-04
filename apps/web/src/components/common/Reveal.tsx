import { useRef, type CSSProperties, type ReactNode, type Ref } from 'react'
import { useHasEnteredView } from '../../hooks/useHasEnteredView'
import { classNames } from '../../lib/classNames'
import { useIsRevealArmed } from './RevealArmingContext'

type RevealTag = 'div' | 'span' | 'p'
type RevealVariant = 'up' | 'card'

interface RevealProps {
  as?: RevealTag
  variant: RevealVariant
  className?: string
  delay?: string
  style?: CSSProperties
  children?: ReactNode
}

export function Reveal({ as: Tag = 'div', variant, className, delay, style, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const hasEntered = useHasEnteredView(ref)
  const isArmed = useIsRevealArmed()

  if (!isArmed) {
    return (
      <Tag ref={ref as Ref<never>} className={className} style={style}>
        {children}
      </Tag>
    )
  }

  const revealStyle = delay ? ({ ...style, '--d': delay } as CSSProperties) : style
  return (
    <Tag
      ref={ref as Ref<never>}
      className={classNames(className, `rv-${variant}`, hasEntered && 'in')}
      style={revealStyle}
    >
      {children}
    </Tag>
  )
}
