export type CopyListTab = 'following' | 'watching' | 'discover'
export type CopySizingMode = 'prop' | 'mult'
export type TraderStyleFilter = 'all' | 'Crypto' | 'Stocks' | 'Macro'
export type TraderMobileView = 'perf' | 'cal'
export type TraderMobileSection = 'pos' | 'stats' | 'about'

/** Copy settings as typed into the form; numbers stay strings so half-typed input survives. */
export interface CopySettings {
  /** `prop` scales by allocation relative to leader equity, `mult` uses a fixed multiple of leader margin. */
  mode: CopySizingMode
  mult: string
  /** USDC this leader may use as margin. */
  alloc: string
  lev: string
  /** Drawdown percent at which copying stops by itself. */
  dd: string
  /** Also mirror positions the leader already held when copying started. */
  open: boolean
  /** Part of `alloc` that was already committed before the current free balance was measured. */
  base: number
  since?: number
  paused?: boolean
  pausedAt?: number
}

export interface CopyFollow extends CopySettings {
  /** When copying started (ms). */
  since: number
}

export interface CopyListSort {
  tab: CopyListTab
  /** Index of the sorted column. */
  k: number
  /** -1 for highest first, 1 for lowest first. */
  d: number
}

export interface CopyChartHover {
  id: string
  i: number
}

export interface CopyPositionDetailRef {
  lid: string
  /** `mine` shows the copied position, `lead` the leader's. */
  kind: 'lead' | 'mine'
  /** Position key: `<symbol>:<openedAt>`. */
  k: string
}

declare module '../../app/platformState' {
  interface FeatureStateSlices {
    cpFollow?: Record<string, CopyFollow>
    /** Leader id → when it was added to Watching (ms). */
    cpWatch?: Record<string, number>
    cpDraft?: Record<string, CopySettings>
    /** Leader id → total USDC tipped. */
    cpTips?: Record<string, number>
    /** Leader id → position key → closed by the copier. */
    cpClosed?: Record<string, Record<string, boolean>>
    cpTab?: CopyListTab
    cpQ?: string
    cpCat?: TraderStyleFilter
    cpSort?: CopyListSort
    cpSortOpen?: boolean
    /** Trader whose detail is expanded. */
    cpOpen?: string | null
    cpHov?: CopyChartHover | null
    /** Return chart range in days. */
    cpR?: string
    /** Calendar month relative to the current one (0 or negative). */
    cpMonth?: number
    /** Selected calendar day of month on mobile. */
    cpCD?: string | null
    /** Trader whose tip menu is open. */
    cpTip?: string | null
    /** Trader whose copy settings sheet is open on mobile. */
    cpSheet?: string | null
    cpMV?: TraderMobileView
    cpMS?: TraderMobileSection
    cpPD?: CopyPositionDetailRef | null
  }
}
