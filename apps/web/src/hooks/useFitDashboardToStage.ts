import { useLayoutEffect, type RefObject } from 'react'

const DESKTOP_BREAKPOINT = 1200
const DESIGN_WIDTH = 1200
const DESIGN_HEIGHT = 660

export function useFitDashboardToStage(stageRef: RefObject<HTMLElement | null>, dashboardRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const stage = stageRef.current
    const dashboard = dashboardRef.current
    if (!stage || !dashboard) return

    const fit = () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        dashboard.style.removeProperty('width')
        dashboard.style.removeProperty('height')
        dashboard.style.removeProperty('zoom')
        stage.style.removeProperty('height')
        return
      }
      const style = getComputedStyle(stage)
      const room = stage.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      const zoom = Math.min(1, room / DESIGN_WIDTH)
      dashboard.style.width = `${DESIGN_WIDTH}px`
      dashboard.style.height = `${DESIGN_HEIGHT}px`
      dashboard.style.zoom = String(zoom)
      stage.style.height = `${Math.round(parseFloat(style.paddingTop) + DESIGN_HEIGHT * zoom)}px`
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(stage)
    window.addEventListener('resize', fit)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [stageRef, dashboardRef])
}
