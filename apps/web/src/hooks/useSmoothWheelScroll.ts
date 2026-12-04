import { useEffect } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../lib/motionPreferences'
import { cancelSectionScroll } from '../lib/sectionScroll'

const EASING_FACTOR = 0.1
const SETTLE_DISTANCE_PX = 0.5
const LINE_HEIGHT_PX = 40

function wheelDeltaInPixels(event: WheelEvent) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return event.deltaY * LINE_HEIGHT_PX
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return event.deltaY * window.innerHeight
  return event.deltaY
}

function shouldUseNativeWheel(event: WheelEvent) {
  const target = event.target instanceof Element ? event.target : null
  return event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || Boolean(target?.closest('.mtabs'))
}

export function useSmoothWheelScroll() {
  useEffect(() => {
    if (prefersReducedMotion || !hasFinePointer) return
    let currentY = window.scrollY
    let targetY = window.scrollY
    let isAnimating = false
    const maxScrollY = () => document.documentElement.scrollHeight - window.innerHeight

    const glideTowardTarget = () => {
      currentY += (targetY - currentY) * EASING_FACTOR
      if (Math.abs(targetY - currentY) < SETTLE_DISTANCE_PX) {
        currentY = targetY
        isAnimating = false
      }
      window.scrollTo(0, currentY)
      if (isAnimating) requestAnimationFrame(glideTowardTarget)
    }

    const handleWheel = (event: WheelEvent) => {
      if (shouldUseNativeWheel(event)) return
      event.preventDefault()
      cancelSectionScroll()
      if (!isAnimating) {
        currentY = window.scrollY
        targetY = window.scrollY
      }
      targetY = Math.max(0, Math.min(maxScrollY(), targetY + wheelDeltaInPixels(event)))
      if (!isAnimating) {
        isAnimating = true
        requestAnimationFrame(glideTowardTarget)
      }
    }

    const syncWithNativeScroll = () => {
      if (!isAnimating) currentY = targetY = window.scrollY
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('scroll', syncWithNativeScroll, { passive: true })
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('scroll', syncWithNativeScroll)
    }
  }, [])
}
