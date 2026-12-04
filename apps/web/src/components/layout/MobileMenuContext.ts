import { createContext, useContext } from 'react'

export const CloseMobileMenuContext = createContext<() => void>(() => {})

export function useCloseMobileMenu() {
  return useContext(CloseMobileMenuContext)
}
