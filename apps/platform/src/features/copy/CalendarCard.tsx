import { InfoTip, PathIcon, SnapshotButton } from './CopyIcons'
import { KeyValueList } from './KeyValueList'
import type { PerformanceCalendarModel } from './performanceCalendar'
import type { CopyActions } from './useCopyActions'

const weekdayHeadings = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function MonthNav({
  className,
  iconSize,
  calendar,
  actions,
}: {
  className: string
  iconSize: number
  calendar: PerformanceCalendarModel
  actions: CopyActions
}) {
  return (
    <div className={className}>
      <button
        type="button"
        aria-label="Previous month"
        disabled={calendar.prevDisabled}
        onClick={() => actions.showMonth(calendar.monthOffset - 1)}
      >
        <PathIcon size={iconSize} path="m15 6-6 6 6 6" />
      </button>
      <b>{calendar.title}</b>
      <button
        type="button"
        aria-label="Next month"
        disabled={calendar.nextDisabled}
        onClick={() => actions.showMonth(Math.min(0, calendar.monthOffset + 1))}
      >
        <PathIcon size={iconSize} path="m9 6 6 6-6 6" />
      </button>
    </div>
  )
}

export function CalendarCard({ calendar, actions }: { calendar: PerformanceCalendarModel; actions: CopyActions }) {
  return (
    <section className="mw-card snap-card cp-cal" data-snap="copy-calendar">
      <div className="mw-card-h">
        <div>
          <h2 className="h-i">
            Performance Calendar
            <InfoTip text="Every day shows the profit or loss of the leader account in USDC and how many trades were closed. Win Rate counts days that closed in profit." />
          </h2>
        </div>
        <div className="cp-hr">
          <MonthNav className="cp-calnav" iconSize={14} calendar={calendar} actions={actions} />
          <SnapshotButton onSave={actions.saveSnapshot} />
        </div>
      </div>
      <div className="cp-cb">
        <KeyValueList className="cp-ckpi num" entries={calendar.kpis} />
        <div className="cp-gridw">
          <div className="cp-grid num" role="table" aria-label="Calendar">
            <div className="cp-gh" role="row">
              {weekdayHeadings.map((weekday) => (
                <span key={weekday}>{weekday}</span>
              ))}
              <span>Weekly PnL (USDC)</span>
            </div>
            {calendar.weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="cp-gw" role="row">
                {week.days.map((day, weekday) => (
                  <div key={weekday} className={day.className} role="cell">
                    <i>{day.dayOfMonth}</i>
                    <b>{day.pnl}</b>
                    <small>{day.trades}</small>
                  </div>
                ))}
                <div className="cp-wk" role="cell">
                  <b className={week.pnlClass}>{week.pnl}</b>
                  <small>{week.winsAndLosses}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
