import { useEffect, useState, type RefObject } from 'react'

export function useIsInView(ref: RefObject<Element | null>, threshold: number) {
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, threshold])

  return isInView
}
