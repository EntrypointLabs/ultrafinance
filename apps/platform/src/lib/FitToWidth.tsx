import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

interface FitToWidthProps {
  className?: string
  designWidth: number
  children: ReactNode
}

export function FitToWidth({ className, designWidth, children }: FitToWidthProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(1)

  useLayoutEffect(() => {
    const parent = ref.current?.parentElement
    if (!parent) return
    const fit = () => {
      const style = getComputedStyle(parent)
      const room = parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      setZoom(Math.min(1, Math.max(0.4, room / designWidth)))
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [designWidth])

  return (
    <div ref={ref} className={className} style={{ width: designWidth, zoom }}>
      {children}
    </div>
  )
}
