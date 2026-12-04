/** A ready-made look for the embeddable trading UI kit. */
export interface KitTheme {
  id: string
  name: string
  tag: string
  accent: string
  /** Corner radius in px. */
  r: number
  mode: 'dark' | 'light'
  /** Up/down colour palette id, a key of kitUpDownPalettes. */
  ud: string
  chart: 'candles' | 'line'
  /** Default page layout. */
  o: string
}

/** [id, label] */
export type KitCatalogEntry = [id: string, label: string]

export const kitThemes: KitTheme[] = [
  {
    id: 'harbor',
    name: 'Harbor',
    tag: 'Calm navy, soft cards and pill controls.',
    accent: '#7c8cf0',
    r: 12,
    mode: 'dark',
    ud: 'gr',
    chart: 'candles',
    o: 'classic',
  },
  {
    id: 'citrus',
    name: 'Citrus',
    tag: 'A loud colour block over a dark sheet.',
    accent: '#2a43ff',
    r: 22,
    mode: 'dark',
    ud: 'gr',
    chart: 'line',
    o: 'wide',
  },
  {
    id: 'graphite',
    name: 'Graphite',
    tag: 'Neutral greys, an icon rail and large rounded panels.',
    accent: '#3b9eea',
    r: 18,
    mode: 'dark',
    ud: 'ag',
    chart: 'candles',
    o: 'classic',
  },
  {
    id: 'signal',
    name: 'Signal',
    tag: 'Dense and fast, for people who trade all day.',
    accent: '#7be38a',
    r: 6,
    mode: 'dark',
    ud: 'gr',
    chart: 'candles',
    o: 'mirror',
  },
  {
    id: 'paper',
    name: 'Paper',
    tag: 'Light, quiet and editorial.',
    accent: '#2f6b55',
    r: 4,
    mode: 'light',
    ud: 'gr',
    chart: 'candles',
    o: 'classic',
  },
]
export const kitUpDownPalettes: Record<string, [up: string, down: string]> = {
  gr: ['#2fbf8f', '#f0506e'],
  br: ['#3b9eea', '#f0506e'],
  to: ['#2cc4b0', '#f59e42'],
}
export const kitFrameworks: KitCatalogEntry[] = [
  ['shadcn', 'shadcn/ui'],
  ['mui', 'Material UI'],
  ['chakra', 'Chakra UI'],
  ['mantine', 'Mantine'],
  ['antd', 'Ant Design'],
  ['tailwind', 'Tailwind CSS'],
  ['flutter', 'Flutter'],
  ['swift', 'SwiftUI'],
]
export const kitPages: KitCatalogEntry[] = [
  ['trade', 'Terminal'],
  ['predict', 'Predictions'],
  ['markets', 'Markets'],
  ['portfolio', 'Portfolio'],
  ['swap', 'Swap'],
  ['copy', 'Copy Trading'],
]
export const kitBlocks: KitCatalogEntry[] = [
  ['b-swap', 'Swap'],
  ['b-ticket', 'Order Ticket'],
  ['b-chart', 'Price Chart'],
  ['b-book', 'Order Book'],
  ['b-lite', 'Lite Ticket'],
  ['b-pos', 'Positions'],
  ['b-event', 'Prediction Card'],
  ['b-leader', 'Trader Card'],
]
/**
 * Settings serialised into a `data-kit-mount` attribute. Short keys keep the attribute compact:
 * k theme id, d device ('m' for mobile), v page or block id, x experience ('pro' | 'lite'),
 * p product ('perps' | 'spot'), o layout, m colour mode, a accent colour, u up/down palette id,
 * r corner radius in px, n density, c chart style.
 */
export interface KitPreviewOptions {
  k?: string
  d?: string
  v?: string
  x?: string
  p?: string
  o?: string
  m?: string
  a?: string
  u?: string
  r?: number | null
  n?: string
  c?: string
}

/** KitPreviewOptions with the theme resolved and defaults applied. */
export interface KitPageOptions {
  k: string
  d?: string
  v?: string
  x: string
  p: string
  o: string
}

export const kitPageNavLabels: Record<string, string> = {
  trade: 'Trade',
  predict: 'Predict',
  markets: 'Markets',
  portfolio: 'Portfolio',
  swap: 'Swap',
  copy: 'Copy',
}
