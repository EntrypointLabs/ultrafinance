import { copyTraderHistoryDays, type CopyTrader, type TraderHistory } from '../../domain/copyTrading'
import { formatFixed } from '../../domain/formatting'
import { hashString } from '../../lib/seededRandom'
import { dayMs, formatHoldTime, formatSignedFixed, fullMonthNames, trendClass } from './copyFormat'

const historyDays = copyTraderHistoryDays

/** `off` pads the grid outside the month, `none` is outside the history or in the future, `idle` had no trades. */
export type CalendarDayKind = 'off' | 'none' | 'idle' | 'win' | 'loss'

export interface CalendarDay {
  kind: CalendarDayKind
  /** Desktop grid class, e.g. `cp-d win i3 today`. */
  className: string
  dayOfMonth: string
  pnl: string
  trades: string
}

export interface CalendarWeek {
  days: CalendarDay[]
  pnl: string
  pnlClass: string
  winsAndLosses: string
}

export interface KeyValue {
  k: string
  v: string
  cls: string
}

export interface CalendarSelection {
  label: string
  value: string
  valueClass: string
}

export interface PerformanceCalendarModel {
  title: string
  /** `Mar`, for day labels. */
  shortMonth: string
  weeks: CalendarWeek[]
  prevDisabled: boolean
  nextDisabled: boolean
  /** Month offset relative to the current month (0 or negative). */
  monthOffset: number
  kpis: KeyValue[]
  selectedDay: CalendarDay | null
  selection: CalendarSelection
}

/** Day-by-day PnL of `history` for one calendar month, with month KPIs. `selectedDayOfMonth` is the mobile pick. */
export function buildPerformanceCalendar(
  trader: CopyTrader,
  history: TraderHistory,
  now: number,
  today: number,
  requestedMonthOffset: number,
  selectedDayOfMonth: string | null,
): PerformanceCalendarModel {
  const monthOffset = Math.min(0, requestedMonthOffset)
  const nowDate = new Date(now)
  const monthStart = Date.UTC(nowDate.getUTCFullYear(), nowDate.getUTCMonth() + monthOffset, 1)
  const nextMonthStart = Date.UTC(nowDate.getUTCFullYear(), nowDate.getUTCMonth() + monthOffset + 1, 1)
  const daysInMonth = Math.round((nextMonthStart - monthStart) / dayMs)
  const firstDayNumber = Math.floor(monthStart / dayMs)
  const leadingBlankDays = (firstDayNumber + 3) % 7
  const weekCount = Math.ceil((leadingBlankDays + daysInMonth) / 7)
  const firstHistoryDay = today - (historyDays - 1)

  let largestDayMove = 1
  for (let offset = 0; offset < daysInMonth; offset++) {
    const historyIndex = firstDayNumber + offset - firstHistoryDay
    if (
      historyIndex >= 0 &&
      historyIndex < historyDays &&
      firstDayNumber + offset <= today &&
      history.tr[historyIndex] > 0
    )
      largestDayMove = Math.max(largestDayMove, Math.abs(history.pnl[historyIndex]))
  }

  let monthPnl = 0
  let monthTrades = 0
  let grossProfit = 0
  let grossLoss = 0
  let bestDay: number | null = null
  const weeks: CalendarWeek[] = []
  for (let week = 0; week < weekCount; week++) {
    const days: CalendarDay[] = []
    let weekPnl = 0
    let wins = 0
    let losses = 0
    let weekTraded = false
    for (let weekday = 0; weekday < 7; weekday++) {
      const dayOfMonth = week * 7 + weekday - leadingBlankDays + 1
      if (dayOfMonth < 1 || dayOfMonth > daysInMonth) {
        days.push({ kind: 'off', className: 'cp-d off', dayOfMonth: '', pnl: '', trades: '' })
        continue
      }
      const dayNumber = firstDayNumber + dayOfMonth - 1
      const historyIndex = dayNumber - firstHistoryDay
      const todayClass = dayNumber === today ? ' today' : ''
      if (dayNumber > today || historyIndex < 0) {
        days.push({ kind: 'none', className: 'cp-d none', dayOfMonth: String(dayOfMonth), pnl: '', trades: '' })
        continue
      }
      const pnl = history.pnl[historyIndex]
      const trades = history.tr[historyIndex]
      if (trades === 0) {
        days.push({
          kind: 'idle',
          className: 'cp-d idle' + todayClass,
          dayOfMonth: String(dayOfMonth),
          pnl: '',
          trades: '',
        })
        continue
      }
      monthPnl += pnl
      monthTrades += trades
      weekPnl += pnl
      weekTraded = true
      if (pnl > 0) {
        grossProfit += pnl
        wins++
      } else {
        grossLoss -= pnl
        losses++
      }
      if (bestDay === null || pnl > bestDay) bestDay = pnl
      const intensity = Math.min(4, 1 + Math.floor((Math.abs(pnl) / largestDayMove) * 3.999))
      days.push({
        kind: pnl >= 0 ? 'win' : 'loss',
        className: 'cp-d ' + (pnl >= 0 ? 'win' : 'loss') + ' i' + intensity + todayClass,
        dayOfMonth: String(dayOfMonth),
        pnl: formatSignedFixed(pnl, 2),
        trades: trades + (trades === 1 ? ' trade' : ' trades'),
      })
    }
    weeks.push({
      days,
      pnl: weekTraded ? formatSignedFixed(weekPnl, 2) : '',
      pnlClass: weekTraded ? trendClass(weekPnl) : '',
      winsAndLosses: weekTraded ? wins + 'W ' + losses + 'L' : '',
    })
  }

  const averageHoldHours = trader.hold * (0.88 + (hashString(trader.id + monthOffset) % 25) / 100)
  const shortMonth = fullMonthNames[new Date(monthStart).getUTCMonth()].slice(0, 3)
  const selectedDay =
    weeks
      .flatMap((calendarWeek) => calendarWeek.days)
      .find((day) => day.kind !== 'off' && day.kind !== 'none' && selectedDayOfMonth === day.dayOfMonth) || null
  const monthPnlText = monthTrades ? formatSignedFixed(monthPnl, 2) : '-'

  return {
    title: fullMonthNames[new Date(monthStart).getUTCMonth()] + ' ' + new Date(monthStart).getUTCFullYear(),
    shortMonth,
    weeks,
    prevDisabled: monthStart - dayMs < firstHistoryDay * dayMs,
    nextDisabled: monthOffset >= 0,
    monthOffset,
    kpis: [
      { k: 'Monthly PnL (USDC)', v: monthPnlText, cls: monthTrades ? trendClass(monthPnl) : '' },
      { k: 'Trades', v: monthTrades ? formatFixed(monthTrades, 0) : '-', cls: '' },
      { k: 'Avg Hold Time', v: monthTrades ? formatHoldTime(averageHoldHours) : '-', cls: '' },
      {
        k: 'Profit Factor',
        v: monthTrades ? (grossLoss ? (grossProfit / grossLoss).toFixed(2) : '99.00') : '-',
        cls: '',
      },
      {
        k: 'Best Day (USDC)',
        v: bestDay === null ? '-' : formatSignedFixed(bestDay, 2),
        cls: bestDay === null ? '' : trendClass(bestDay),
      },
    ],
    selectedDay,
    selection: selectedDay
      ? {
          label: shortMonth + ' ' + selectedDay.dayOfMonth + ' PnL (USDC)',
          value: selectedDay.pnl || 'No trades',
          valueClass: selectedDay.kind === 'win' ? 'up' : selectedDay.kind === 'loss' ? 'down' : 'mute',
        }
      : {
          label: 'Month PnL (USDC)',
          value: monthPnlText,
          valueClass: monthTrades ? trendClass(monthPnl) : 'mute',
        },
  }
}
