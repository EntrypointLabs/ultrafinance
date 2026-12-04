import { useEffect, useEffectEvent } from 'react'

export function useInterval(onTick: () => void, intervalMs: number, isRunning = true, restartKey = 0) {
  const tick = useEffectEvent(onTick)

  useEffect(() => {
    if (!isRunning) return
    const intervalId = setInterval(() => tick(), intervalMs)
    return () => clearInterval(intervalId)
  }, [intervalMs, isRunning, restartKey])
}
