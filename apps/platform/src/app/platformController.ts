import type { ChartPoint, ChartDrawing, PlatformState, SetPlatformState } from './platformState'

export type TimerHandle = ReturnType<typeof setTimeout>

export interface PlatformAppProps {
  initialScreen?: string
  initialSheet?: string
  initialChart?: string
  initialDrawer?: string
  initialVenuePanel?: string
  initialTab?: string
  initialMode?: string
  initialProfile?: string
  initialWatchOpen?: string
  initialWatchBook?: string
  initialWview?: string
  initialPropAccount?: string
  initialWdtab?: string
  initialAccount?: string
  initialAccent?: string
  initialTheme?: string
  initialPlatformAuth?: boolean
  initialAuthStep?: string
  initialAuthMode?: string
  initialState?: Partial<PlatformState>
  aiEndpoint?: string
  browseProxy?: string
  tvWidget?: boolean
  syncUrl?: boolean
}

/** Resize gesture in progress on a terminal panel: horizontal for the book/trade columns, vertical for the dock. */
export interface PanelDrag {
  which: string
  x?: number
  w?: number
  y?: number
  h?: number
}

export interface SearchPaletteEntry {
  open(): void
}

export interface ChartBar {
  time: number
  open: number
  high: number
  low: number
  close: number
  value: number
}

/** What the chart widget renders; read by the widget sync scheduled after each render. */
export interface ChartData {
  sym: string
  tf: string
  bars: ChartBar[]
  candle: boolean
  theme: string
  tvSymbol: string
  interval: string
  /** Price decimals. */
  dec: number
  scale?: string
  auto?: boolean
  rangeBars?: number | null
  rangeId?: string
}

export interface ChartToolState {
  ind: Record<string, boolean>
  tool: string
  draws: ChartDrawing[]
  sym: string
  IND: unknown
}

export interface IndicatorLegendEntry {
  id: string
  name: string
  color: string
  val: string
}

export type AssistantSampler = (
  messages: unknown[],
  options: {
    onText(chunk: { text: string }): void
    signal?: AbortSignal
    cache?: boolean
  },
) => Promise<unknown>

export type StateListener = () => void

/**
 * The controller instance behind the store. Besides state it carries mutable fields shared between render-time
 * handlers and the controller's lifecycle listeners (key handler, chart widget sync, timers); features may touch
 * only these fields.
 */
export interface PlatformControllerInstance {
  props: PlatformAppProps
  readonly state: PlatformState
  setState: SetPlatformState
  subscribe(listener: StateListener): () => void

  drag: PanelDrag | null
  /** Flattened rows of the open search palette, in display order; the keydown handler opens the highlighted one. */
  searchPaletteEntries?: SearchPaletteEntry[]
  chartData?: ChartData
  chartSyncTimer?: TimerHandle
  syncChartWidget(): void
  chartToolState?: ChartToolState
  pendingChartPoint?: ChartPoint | null
  indicatorLegend?: IndicatorLegendEntry[]
  /** Last chart range applied to the widget; clear it to make the next sync re-apply the range. */
  appliedChartRangeKey?: string | null
  toastDismissTimer?: TimerHandle
  celebrationDismissTimer?: TimerHandle
  assistantSampler?: AssistantSampler | null
  downloadsHandle?: unknown
}
