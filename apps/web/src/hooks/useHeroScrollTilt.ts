import { useLayoutEffect, type RefObject } from 'react'
import { prefersReducedMotion } from '../lib/motionPreferences'

const PROGRESS_EPSILON = 0.0005

export function useHeroScrollTilt(
  stageRef: RefObject<HTMLElement | null>,
  dashboardRef: RefObject<HTMLElement | null>,
  backdropRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const stage = stageRef.current
    const dashboard = dashboardRef.current
    const backdrop = backdropRef.current
    if (prefersReducedMotion || !stage || !dashboard) return

    dashboard.style.transformOrigin = '50% 0'
    dashboard.style.willChange = 'transform'
    if (backdrop) backdrop.style.willChange = 'transform'

    let lastProgress = -1
    let isFrameQueued = false

    const applyTilt = () => {
      isFrameQueued = false
      const viewportHeight = window.innerHeight
      const progress = Math.max(0, Math.min(1, (viewportHeight - stage.getBoundingClientRect().top) / (viewportHeight * 0.72)))
      if (Math.abs(progress - lastProgress) < PROGRESS_EPSILON) return
      lastProgress = progress
      const eased = 1 - Math.pow(1 - progress, 3)
      const remaining = 1 - eased
      dashboard.style.transform = `translateY(${(remaining * 110).toFixed(1)}px) scale(${(0.9 + 0.1 * eased).toFixed(4)}) rotateX(${(remaining * 24).toFixed(2)}deg)`
      if (backdrop) backdrop.style.transform = `translateY(${(remaining * -36).toFixed(1)}px) scale(${(1.08 - 0.08 * eased).toFixed(4)})`
    }

    const queueTilt = () => {
      if (isFrameQueued) return
      isFrameQueued = true
      requestAnimationFrame(applyTilt)
    }

    window.addEventListener('scroll', queueTilt, { passive: true })
    window.addEventListener('resize', applyTilt)
    applyTilt()
    return () => {
      window.removeEventListener('scroll', queueTilt)
      window.removeEventListener('resize', applyTilt)
    }
  }, [stageRef, dashboardRef, backdropRef])
}
