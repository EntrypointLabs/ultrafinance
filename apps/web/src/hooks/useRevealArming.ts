import { useLayoutEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motionPreferences'

export function useRevealArming() {
  const [isArmed, setIsArmed] = useState(false)

  useLayoutEffect(() => {
    if (prefersReducedMotion) return
    // Styles must resolve once in the visible state first, so content already on screen
    // transitions from where it is instead of popping out before it reveals.
    void document.body.getBoundingClientRect()
    document.documentElement.classList.add('rv-on')
    // oxlint-disable-next-line react/set-state-in-effect
    setIsArmed(true)
  }, [])

  return isArmed
}
