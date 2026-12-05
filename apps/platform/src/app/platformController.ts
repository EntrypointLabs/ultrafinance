/*
 * Props the platform console accepts and the controller shape behind it.
 * The props arrive JSON-encoded in the URL hash so tests and previews can open a given state.
 */

// TimerHandle is the handle returned by setTimeout.
export type TimerHandle = ReturnType<typeof setTimeout>

// ToastMessage is the text shown in the toast and when it was raised.
export interface ToastMessage {
  text: string
  id: number
}

// PlatformState is the console state the controller keeps.
export interface PlatformState {
  theme: string
  now: number
  vw?: number
  vh?: number
  toast?: ToastMessage | null
  [key: string]: unknown
}

// SetPlatformState merges a partial update into the console state.
export type SetPlatformState = (update: Partial<PlatformState> | ((state: PlatformState) => Partial<PlatformState>)) => void

// PlatformAppProps are the options the console can be opened with.
export interface PlatformAppProps {
  initialTheme?: string
  initialPlatformAuth?: boolean
  initialAuthStep?: string
  initialAuthMode?: string
  initialState?: Partial<PlatformState>
}

// PlatformControllerInstance is the controller surface shared helpers may use.
export interface PlatformControllerInstance {
  props: PlatformAppProps
  readonly state: PlatformState
  setState: SetPlatformState
  toastDismissTimer?: TimerHandle
}
