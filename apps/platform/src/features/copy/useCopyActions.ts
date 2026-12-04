import type { MouseEvent, PointerEvent } from 'react'
import { selectMarket } from '../../app/actions/navigation'
import { usePlatformController, usePlatformState, useSetPlatformState, useShowToast } from '../../app/platformStore'
import { formatFixed, formatSignedUsd } from '../../domain/formatting'
import { exportElementSnapshot, type SnapshotSaver } from '../../domain/sharing/snapshots'
import { clamp } from './copyFormat'
import type {
  CopyFollow,
  CopyListTab,
  CopyPositionDetailRef,
  CopySettings,
  TraderMobileSection,
  TraderMobileView,
  TraderStyleFilter,
} from './copyState'
import type { CopyBook } from './useCopyBook'

export type CopyActions = ReturnType<typeof useCopyActions>

export function useCopyActions(book: CopyBook) {
  const setState = useSetPlatformState()
  const showToast = useShowToast()
  const controller = usePlatformController()
  const state = usePlatformState()

  const togglePause = (traderId: string, follow: CopyFollow) => {
    const follows = Object.assign({}, book.follows)
    const updated = Object.assign({}, follow)
    if (updated.paused) {
      updated.paused = false
      delete updated.pausedAt
    } else {
      updated.paused = true
      updated.pausedAt = book.now
    }
    follows[traderId] = updated
    setState({ cpFollow: follows })
    showToast(updated.paused ? 'Paused copying ' + traderId : 'Resumed copying ' + traderId)
  }

  const toggleWatch = (traderId: string, isWatched: boolean) => {
    const watches = Object.assign({}, book.watches)
    if (isWatched) delete watches[traderId]
    else watches[traderId] = book.now
    setState({ cpWatch: watches })
    showToast(isWatched ? 'Removed ' + traderId + ' from Watching' : 'Watching ' + traderId)
  }

  return {
    selectTab(tab: CopyListTab) {
      setState({ cpTab: tab, cpOpen: null, cpHov: null, cpTip: null, cpCat: 'all', cpSortOpen: false })
    },
    setQuery(query: string) {
      setState({ cpQ: query })
    },
    setStyleFilter(filter: TraderStyleFilter) {
      setState({ cpCat: filter })
    },
    toggleSortMenu() {
      setState({ cpSortOpen: !controller.state.cpSortOpen })
    },
    sortByColumn(tab: CopyListTab, column: number, direction: number) {
      setState({ cpSort: { tab, k: column, d: direction } })
    },
    pickSortOption(tab: CopyListTab, column: number, direction: number) {
      setState({ cpSort: { tab, k: column, d: direction }, cpSortOpen: false })
    },
    findTraders() {
      setState({ cpTab: 'discover' })
    },

    toggleTraderOpen(traderId: string) {
      setState({
        cpOpen: state.cpOpen === traderId ? null : traderId,
        cpMonth: 0,
        cpHov: null,
        cpTip: null,
        cpSheet: null,
        cpMV: 'perf',
        cpMS: 'pos',
        cpCD: null,
        cpPD: null,
      })
    },
    previewTrader(traderId: string) {
      setState({ cpOpen: traderId, cpMonth: 0, cpHov: null, cpTip: null })
    },
    togglePause,
    toggleWatch,

    updateSettings(traderId: string, patch: Partial<CopySettings>) {
      if (book.follows[traderId]) {
        const follows = Object.assign({}, book.follows)
        follows[traderId] = Object.assign({}, book.follows[traderId], patch)
        setState({ cpFollow: follows })
      } else {
        const drafts = Object.assign({}, book.drafts)
        drafts[traderId] = Object.assign({}, book.settingsFor(traderId), patch)
        setState({ cpDraft: drafts })
      }
    },
    startCopying(traderId: string, settings: CopySettings, allocation: number) {
      const follows = Object.assign({}, book.follows)
      const watches = Object.assign({}, book.watches)
      const drafts = Object.assign({}, book.drafts)
      const follow: CopyFollow = Object.assign({}, settings, {
        alloc: String(allocation),
        since: book.now,
        base: 0,
        paused: false,
      })
      delete follow.pausedAt
      follows[traderId] = follow
      delete watches[traderId]
      delete drafts[traderId]
      setState({
        cpFollow: follows,
        cpWatch: watches,
        cpDraft: drafts,
        cpTab: 'following',
        cpOpen: traderId,
        cpQ: '',
        cpSheet: null,
      })
      showToast('Now copying ' + traderId + ' with ' + formatFixed(allocation, 2) + ' USDC')
    },
    stopCopying(traderId: string) {
      const follows = Object.assign({}, book.follows)
      const watches = Object.assign({}, book.watches)
      delete follows[traderId]
      watches[traderId] = book.now
      setState({ cpFollow: follows, cpWatch: watches, cpTab: 'watching', cpOpen: traderId, cpQ: '', cpSheet: null })
      showToast('Stopped copying ' + traderId + '. Moved to Watching')
    },

    toggleTipMenu(traderId: string) {
      setState({ cpTip: state.cpTip === traderId ? null : traderId })
    },
    closeTipMenu() {
      setState({ cpTip: null })
    },
    tipTrader(traderId: string, amount: number) {
      const tips = Object.assign({}, book.tips)
      tips[traderId] = (tips[traderId] || 0) + amount
      setState({ cpTips: tips, cpTip: null })
      showToast('Tipped ' + amount + ' USDC to ' + traderId)
    },
    shareTrader(traderId: string) {
      try {
        if (navigator.clipboard)
          navigator.clipboard.writeText(location.href.split('#')[0] + '#trader=' + encodeURIComponent(traderId))
      } catch {
        // Clipboard access can throw outside a secure context; the toast still confirms the intent.
      }
      showToast('Link to ' + traderId + ' copied')
    },

    openSettingsSheet(traderId: string) {
      setState({ cpSheet: traderId })
    },
    closeSettingsSheet() {
      setState({ cpSheet: null })
    },

    selectRange(days: string) {
      setState({ cpR: days, cpHov: null })
    },
    showMonth(monthOffset: number) {
      setState({ cpMonth: monthOffset, cpCD: null })
    },
    toggleCalendarDay(selectedDay: string | null, dayOfMonth: string) {
      setState({ cpCD: selectedDay === dayOfMonth ? null : dayOfMonth })
    },
    selectMobileView(view: TraderMobileView) {
      setState({ cpMV: view, cpHov: null, cpCD: null })
    },
    selectMobileSection(section: TraderMobileSection) {
      setState({ cpMS: section, cpTip: null })
    },

    hoverChart(chartId: string, pointCount: number, event: PointerEvent<HTMLDivElement>) {
      const bounds = event.currentTarget.getBoundingClientRect()
      if (!bounds.width) return
      const index = clamp(
        Math.round(((event.clientX - bounds.left) / bounds.width) * (pointCount - 1)),
        0,
        pointCount - 1,
      )
      const current = controller.state.cpHov
      if (!current || current.id !== chartId || current.i !== index) setState({ cpHov: { id: chartId, i: index } })
    },
    leaveChart() {
      if (controller.state.cpHov) setState({ cpHov: null })
    },

    openPositionDetail(detail: CopyPositionDetailRef) {
      setState({ cpPD: detail })
    },
    closePositionDetail() {
      setState({ cpPD: null })
    },
    openPositionMarket(symbol: string, venueId: string) {
      setState({ cpPD: null, cpOpen: null, cpSheet: null })
      selectMarket(setState, state.venue, symbol, venueId)
    },
    closeCopiedPosition(traderId: string, positionKey: string, symbol: string, pnl: number) {
      const closed = Object.assign({}, state.cpClosed)
      const closedForTrader = Object.assign({}, closed[traderId])
      closedForTrader[positionKey] = true
      closed[traderId] = closedForTrader
      setState({ cpClosed: closed, cpPD: null })
      showToast('Closed your ' + symbol + '-PERP copy at ' + formatSignedUsd(pnl))
    },
    editCopyFromPosition(traderId: string) {
      setState({ cpPD: null, cpSheet: traderId })
    },

    saveSnapshot(event: MouseEvent<HTMLButtonElement>) {
      const button = event.currentTarget
      const card = button.closest<HTMLElement>('.snap-card')
      if (!card) return
      button.disabled = true
      showToast('Rendering a 4K snapshot…')
      exportElementSnapshot(
        card,
        'openfutures-' + (card.getAttribute('data-snap') || 'chart') + '.png',
        (controller.downloadsHandle as SnapshotSaver | undefined) || null,
        function (saved, message) {
          button.disabled = false
          showToast(saved ? 'Snapshot saved.' : message || 'This browser blocked the snapshot.')
        },
      )
    },
  }
}
