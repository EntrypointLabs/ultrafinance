import { useLiveAccountSummary, usePlatformState } from '../../app/platformStore'
import { buildTraderHistory, copyTraders } from '../../domain/copyTrading'
import { dayMs, parseNumberOr } from './copyFormat'
import type { CopyFollow, CopySettings } from './copyState'
import {
  defaultFollows,
  defaultTips,
  defaultWatches,
  mirrorTraderPositions,
  newCopySettings,
  simulateCopyResult,
  type CopyResult,
  type PositionMirror,
} from './copySimulation'

/** The copier's follows, watchlist, drafts and balances as of this render. */
export interface CopyBook {
  now: number
  /** Days since the epoch, UTC. */
  today: number
  follows: Record<string, CopyFollow>
  watches: Record<string, number>
  drafts: Record<string, CopySettings>
  tips: Record<string, number>
  closedPositions: Record<string, Record<string, boolean>> | undefined
  /** Free balance not yet committed to any leader. */
  available: number
  /** Most a leader may be allocated: the free balance plus what that leader already holds. */
  budgetFor(traderId: string): number
  /** The follow, else the draft, else fresh defaults. */
  settingsFor(traderId: string): CopySettings
  copyResults: Record<string, CopyResult>
  copyMirrors: Record<string, PositionMirror>
  followedIds: string[]
}

export function useCopyBook(): CopyBook {
  const state = usePlatformState()
  const { freeBalance } = useLiveAccountSummary()
  const now = state.now
  const today = Math.floor(now / dayMs)
  const follows = state.cpFollow || defaultFollows(today)
  const watches = state.cpWatch || defaultWatches(today)
  const drafts = state.cpDraft || {}
  const tips = state.cpTips || defaultTips

  const spendableBalance = Math.max(0, freeBalance)
  let allocatedBeyondBase = 0
  Object.keys(follows).forEach(function (traderId) {
    allocatedBeyondBase += parseNumberOr(follows[traderId].alloc, 0) - follows[traderId].base
  })
  const available = Math.max(0, spendableBalance - allocatedBeyondBase)
  const budgetFor = function (traderId: string): number {
    const follow = follows[traderId]
    const ownExtra = follow ? parseNumberOr(follow.alloc, 0) - follow.base : 0
    return Math.max(0, spendableBalance - (allocatedBeyondBase - ownExtra)) + (follow ? follow.base : 0)
  }
  const settingsFor = function (traderId: string): CopySettings {
    return follows[traderId] || drafts[traderId] || newCopySettings(available)
  }

  const copyResults: Record<string, CopyResult> = {}
  const copyMirrors: Record<string, PositionMirror> = {}
  copyTraders.forEach(function (trader) {
    const follow = follows[trader.id]
    if (!follow) return
    const history = buildTraderHistory(trader, today)
    const result = simulateCopyResult(trader, history, follow, budgetFor(trader.id), today)
    copyResults[trader.id] = result
    copyMirrors[trader.id] = mirrorTraderPositions(
      trader,
      history,
      follow,
      budgetFor(trader.id),
      (state.cpClosed || {})[trader.id],
      result.stopped ? 'Stopped' : follow.paused ? 'Paused' : '',
    )
  })

  return {
    now,
    today,
    follows,
    watches,
    drafts,
    tips,
    closedPositions: state.cpClosed,
    available,
    budgetFor,
    settingsFor,
    copyResults,
    copyMirrors,
    followedIds: copyTraders.filter((trader) => follows[trader.id]).map((trader) => trader.id),
  }
}
