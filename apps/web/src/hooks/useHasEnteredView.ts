import { useEffect, useState, type RefObject } from 'react'
import { prefersReducedMotion } from '../lib/motionPreferences'

const INITIAL_VISIBILITY_CHECK_DELAY_MS = 60

function isWithinViewport(element: Element) {
  const rect = element.getBoundingClientRect()
  return rect.top < window.innerHeight && rect.bottom > 0
}

export function useHasEnteredView(ref: RefObject<Element | null>) {
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setHasEntered(true)
        observer.disconnect()
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(element)
    const initialCheck = setTimeout(() => {
      if (isWithinViewport(element)) setHasEntered(true)
    }, INITIAL_VISIBILITY_CHECK_DELAY_MS)
    return () => {
      observer.disconnect()
      clearTimeout(initialCheck)
    }
  }, [ref])

  return hasEntered
}
