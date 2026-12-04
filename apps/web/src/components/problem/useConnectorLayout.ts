import { useEffectEvent, useLayoutEffect, useState, type RefObject } from 'react'
import type { Wire, WireCanvas } from './ConnectorWires'

export interface RelativeBox {
  left: number
  top: number
  right: number
  bottom: number
  centerX: number
  centerY: number
}

export function boxRelativeTo(element: Element, containerRect: DOMRect): RelativeBox {
  const box = element.getBoundingClientRect()
  return {
    left: box.left - containerRect.left,
    top: box.top - containerRect.top,
    right: box.right - containerRect.left,
    bottom: box.bottom - containerRect.top,
    centerX: (box.left + box.right) / 2 - containerRect.left,
    centerY: (box.top + box.bottom) / 2 - containerRect.top,
  }
}

export function useConnectorLayout(
  containerRef: RefObject<HTMLElement | null>,
  compactBelowWidthPx: number,
  routeWires: (container: HTMLElement, containerRect: DOMRect) => Wire[],
) {
  const [isCompact, setIsCompact] = useState(false)
  const [layoutPass, setLayoutPass] = useState(0)
  const [canvas, setCanvas] = useState<WireCanvas | null>(null)
  const route = useEffectEvent(routeWires)

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    let isActive = true
    const requestLayout = () => {
      if (!isActive) return
      setIsCompact(container.clientWidth < compactBelowWidthPx)
      setLayoutPass((pass) => pass + 1)
    }
    requestLayout()
    window.addEventListener('resize', requestLayout)
    document.fonts?.ready.then(requestLayout)
    return () => {
      isActive = false
      window.removeEventListener('resize', requestLayout)
    }
  }, [containerRef, compactBelowWidthPx])

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container || layoutPass === 0) return
    const containerRect = container.getBoundingClientRect()
    setCanvas({ width: containerRect.width, height: containerRect.height, wires: route(container, containerRect) })
  }, [containerRef, layoutPass])

  return { isCompact, canvas }
}
