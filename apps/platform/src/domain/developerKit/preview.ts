import { renderKitBlock } from './blocks'
import { kitThemes, kitUpDownPalettes } from './catalog'
import type { KitPageOptions, KitPreviewOptions } from './catalog'
import { renderKitDesktopPage } from './desktopPage'
import { renderKitMobilePage } from './mobilePage'
import { normalizeHexColor, readableTextColorOn } from '../../lib/color'

export function renderKitPreview(options: KitPreviewOptions): string {
  const theme =
    kitThemes.filter(function (candidate) {
      return candidate.id === options.k
    })[0] || kitThemes[0]
  const mode = options.m || theme.mode
  const accent = normalizeHexColor(options.a) || theme.accent
  const [upColor, downColor] = kitUpDownPalettes[options.u || theme.ud] || [
    accent,
    mode === 'light' ? '#a3a3a3' : '#5c5c5c',
  ]
  const themeVariables =
    '--k-accent:' +
    accent +
    ';--k-on:' +
    readableTextColorOn(accent) +
    ';--k-up:' +
    upColor +
    ';--k-down:' +
    downColor +
    ';--k-r:' +
    (options.r == null ? theme.r : options.r) +
    'px'
  const pageOptions: KitPageOptions = {
    k: theme.id,
    d: options.d,
    v: options.v,
    x: options.x || 'pro',
    p: options.p || 'perps',
    o: options.o || theme.o,
  }
  const rootAttributes =
    ' data-kit="' +
    theme.id +
    '" data-mode="' +
    mode +
    '" data-den="' +
    (options.n || 'comfortable') +
    '" data-chart="' +
    (options.c || theme.chart) +
    '" data-x="' +
    pageOptions.x +
    '" data-o="' +
    pageOptions.o +
    '" data-ud="' +
    (options.u || theme.ud) +
    '" style="' +
    themeVariables +
    '"'
  if (options.d === 'm')
    return (
      '<div class="kt kt-m" data-w="320" data-h="660"' +
      rootAttributes +
      '>' +
      renderKitMobilePage(pageOptions) +
      '</div>'
    )
  if (String(options.v).indexOf('b-') === 0)
    return '<div class="kt kt-b kt-' + options.v + '"' + rootAttributes + '>' + renderKitBlock(pageOptions) + '</div>'
  return (
    '<div class="kt kt-d" data-w="1120" data-h="700"' +
    rootAttributes +
    '>' +
    renderKitDesktopPage(pageOptions) +
    '</div>'
  )
}
