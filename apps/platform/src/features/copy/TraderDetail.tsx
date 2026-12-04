import { usePlatformState } from '../../app/platformStore'
import { CalendarCard } from './CalendarCard'
import { CopySettingsPanel } from './CopySettingsPanel'
import { KeyValueList } from './KeyValueList'
import { MobileActionBar } from './MobileActionBar'
import { OpenPositionsCard } from './OpenPositionsCard'
import { PerformanceCard } from './PerformanceCard'
import { PositionDetailSheet } from './PositionDetailSheet'
import { buildTraderDetail } from './traderDetailModel'
import { TraderBanner } from './TraderBanner'
import type { TraderRowModel } from './traderList'
import { TraderMobileOverview } from './TraderMobileOverview'
import type { CopyActions } from './useCopyActions'
import type { CopyBook } from './useCopyBook'

export function TraderDetail({ row, book, actions }: { row: TraderRowModel; book: CopyBook; actions: CopyActions }) {
  const state = usePlatformState()
  const detail = buildTraderDetail(row.trader, row.history, row.follow, book, state)
  const isSheetOpen = state.cpSheet === row.trader.id
  return (
    <div className={`cp-detail ${isSheetOpen ? 'sheet-open' : ''}`}>
      <TraderMobileOverview row={row} detail={detail} actions={actions} />
      <TraderBanner row={row} detail={detail} actions={actions} />
      <div className="cp-dg">
        <div className="cp-dl">
          <KeyValueList className="cp-kpis num" entries={detail.kpis} />
          <PerformanceCard detail={detail} actions={actions} />
          <CalendarCard calendar={detail.calendar} actions={actions} />
        </div>
        <CopySettingsPanel row={row} detail={detail} actions={actions} />
      </div>
      <OpenPositionsCard detail={detail} actions={actions} />
      <MobileActionBar row={row} detail={detail} actions={actions} />
      {isSheetOpen ? (
        <button type="button" className="cp-scrim" aria-label="Close" onClick={actions.closeSettingsSheet} />
      ) : null}
      {detail.positionDetail ? (
        <PositionDetailSheet trader={row.trader} detail={detail} sheet={detail.positionDetail} actions={actions} />
      ) : null}
    </div>
  )
}
