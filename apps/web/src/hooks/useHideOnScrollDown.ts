import { useEffect, useEffectEvent, useState } from 'react'

const REVEAL_ZONE_PX = 80

export function useHideOnScrollDown(isPinned: boolean) {
  const [isHidden, setIsHidden] = useState(false)

  const updateForScroll = useEffectEvent((scrollDelta: number, scrollY: number) => {
    if (scrollDelta > 0 && scrollY > REVEAL_ZONE_PX && !isPinned) setIsHidden(true)
    else if (scrollDelta < 0 || scrollY <= 0) setIsHidden(false)
  })

  useEffect(() => {
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      const scrollY = window.scrollY
      updateForScroll(scrollY - lastScrollY, scrollY)
      lastScrollY = scrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return isHidden
}
