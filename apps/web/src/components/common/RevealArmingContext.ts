import { createContext, useContext } from 'react'

export const RevealArmingContext = createContext(false)

export function useIsRevealArmed() {
  return useContext(RevealArmingContext)
}
