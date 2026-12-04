import { useInterval } from './useInterval'

export function useVisibleTabInterval(onTick: () => void, intervalMs: number, isRunning = true) {
  useInterval(
    () => {
      if (!document.hidden) onTick()
    },
    intervalMs,
    isRunning,
  )
}
