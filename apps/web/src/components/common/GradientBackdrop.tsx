import type { CSSProperties, Ref } from 'react'
import { classNames } from '../../lib/classNames'

export type BackdropPalette = 'p1' | 'p2' | 'p3' | 'p4' | 'p5'

interface GradientBackdropProps {
  palette: BackdropPalette
  cutoutIcon?: string
  ref?: Ref<HTMLDivElement>
}

export function GradientBackdrop({ palette, cutoutIcon, ref }: GradientBackdropProps) {
  const style = cutoutIcon ? ({ '--ico': cutoutIcon } as CSSProperties) : undefined
  return <div ref={ref} className={classNames('dz', palette, cutoutIcon && 'cut')} style={style} />
}
