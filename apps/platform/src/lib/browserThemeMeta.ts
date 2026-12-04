function findOrCreateMeta(head: HTMLHeadElement, name: string, existing: Element | null): Element {
  if (existing) return existing
  const meta = document.createElement('meta')
  meta.setAttribute('name', name)
  head.appendChild(meta)
  return meta
}

/** Keeps the browser chrome (theme-color, color-scheme) in step with the app theme. */
export function syncBrowserThemeMeta(theme: string): void {
  if (typeof document > 'u') return
  try {
    const themeColor = theme === 'light' ? '#f2f2f0' : '#151515'
    const head = document.head
    const themeColorMetas = head.querySelectorAll('meta[name="theme-color"]')
    const themeColorMeta = findOrCreateMeta(head, 'theme-color', themeColorMetas[0] ?? null)
    for (let index = 1; index < themeColorMetas.length; index++)
      themeColorMetas[index].parentNode!.removeChild(themeColorMetas[index])
    themeColorMeta.removeAttribute('media')
    themeColorMeta.setAttribute('content', themeColor)
    const colorSchemeMeta = findOrCreateMeta(head, 'color-scheme', head.querySelector('meta[name="color-scheme"]'))
    colorSchemeMeta.setAttribute('content', theme === 'light' ? 'light' : 'dark')
    const viewportMeta = head.querySelector('meta[name="viewport"]')
    if (viewportMeta && (viewportMeta.getAttribute('content') || '').indexOf('interactive-widget') < 0)
      viewportMeta.setAttribute(
        'content',
        viewportMeta.getAttribute('content') + ', interactive-widget=resizes-content',
      )
  } catch {
    // Head manipulation is best-effort; a locked-down document must not break rendering.
  }
}
