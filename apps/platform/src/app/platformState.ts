import type { OpenOrder, Position, SpotHolding, TradeSide } from '../domain/portfolio/types'

export type PlatformScreen =
  'home' | 'detail' | 'watch' | 'prop' | 'liquidity' | 'developers' | 'profile' | 'points' | 'copy'

export type ProductMode = 'perps' | 'spot'
export type TradingAccount = 'live' | 'prop'
export type OverlayVisibility = 'open' | 'closed'

/** Venue chosen per market symbol; `'best'` means smart routing picks the venue. */
export type VenueSelections = Record<string, string>

export interface ToastMessage {
  text: string
  id: number
}

export interface ChartPoint {
  time: number
  price: number
}

export interface ChartDrawing {
  type: string
  p1: ChartPoint
  p2?: ChartPoint
}

export type PropAccountStatus = 'none' | 'eval' | 'funded'

export interface PropAccountHistoryEntry {
  tier: string
  size: string
  fee: string
  started: string
  ended: string
  result: string
  resultCls: string
  pnl: string
}

export interface PropAccountPayout {
  date: string
  profit: number
  mine: number
  vault: number
}

export interface PropAccountState {
  status: PropAccountStatus
  size?: number
  tier?: string
  fee?: number
  realized?: number
  dayStart?: number | null
  days?: number
  startedAt?: string
  fundedAt?: string
  history?: PropAccountHistoryEntry[]
  payouts?: PropAccountPayout[]
  retry?: { size: number } | null
}

export interface CorePlatformState {
  screen: PlatformScreen
  mode: ProductMode
  account: TradingAccount
  theme: string
  accentKey: string
  avatar: string

  sym: string
  tf: string
  chart: string
  hover: number | null
  hy: number
  filter: string
  query: string
  fav: Record<string, boolean>

  side: TradeSide
  otype: string
  size: string
  limit: string
  lev: number
  venue: VenueSelections
  routing: string
  prefVenue: string

  positions: Position[]
  orders: OpenOrder[]
  holdings: SpotHolding[]
  spotOrders: OpenOrder[]
  spotCash: number
  pa?: PropAccountState
  propPositions: Position[]
  propOrders: OpenOrder[]
  ppAcct: string

  sheet: OverlayVisibility
  drawer: OverlayVisibility
  vpanel: boolean
  profile: boolean
  watchOpen: string | null
  wbook: string | null
  wview: string
  wdtab: string
  wq: string
  wcat: string
  wsort: string
  wdir: number
  ptab: string
  hmView?: string

  dockH: number
  dockOpen: boolean
  bookW: number
  tradeW: number
  bookOpen: boolean
  tradeOpen: boolean
  dragging: string | null

  obOpen: boolean
  obStep: number
  termsAt: string
  dvAuthed: boolean
  auStep: string
  auMode: 'in' | 'up'

  now: number
  tick?: number
  vw?: number
  vh?: number

  toast?: ToastMessage | null
  celebrate?: number | null
  tpg?: Record<string, number>

  srch?: boolean
  sq?: string
  sIdx?: number
  sMore?: string | null
  aiOpen?: boolean
  aiHidden?: boolean
  chartFs?: boolean
  assetSheet?: string | null
  taPend?: boolean
  draws?: Record<string, ChartDrawing[]>
}

// Extended by feature modules through module augmentation.
export interface FeatureStateSlices {}

export type PlatformState = CorePlatformState & FeatureStateSlices

export type PlatformStatePatch = Partial<PlatformState>
export type PlatformStateUpdate = PlatformStatePatch | ((state: PlatformState) => PlatformStatePatch)
export type SetPlatformState = (update: PlatformStateUpdate) => void
