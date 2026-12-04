import type { PlatformControllerInstance } from '../platformController'

export const toastDurationMs = 3600

export type ToastHost = Pick<PlatformControllerInstance, 'setState' | 'toastDismissTimer'>

/** Shows `text` in the toast and (re)starts its dismissal timer, so a newer toast always gets the full duration. */
export function showToast(host: ToastHost, text: string): void {
  host.setState({ toast: { text, id: Date.now() } })
  clearTimeout(host.toastDismissTimer)
  host.toastDismissTimer = setTimeout(() => {
    host.setState({ toast: null })
  }, toastDurationMs)
}
