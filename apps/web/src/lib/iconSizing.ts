import type { CSSProperties } from 'react'

export function fixedIconSize(sizePx: number): CSSProperties {
  return { width: sizePx, height: sizePx, flex: 'none' }
}
