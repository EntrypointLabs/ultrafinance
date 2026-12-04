import { useEffect } from 'react'
import { cancelSectionScroll } from '../lib/sectionScroll'

export function useCancelSectionScrollOnUserInput() {
  useEffect(() => {
    const options = { passive: true }
    window.addEventListener('wheel', cancelSectionScroll, options)
    window.addEventListener('touchstart', cancelSectionScroll, options)
    return () => {
      window.removeEventListener('wheel', cancelSectionScroll)
      window.removeEventListener('touchstart', cancelSectionScroll)
    }
  }, [])
}
