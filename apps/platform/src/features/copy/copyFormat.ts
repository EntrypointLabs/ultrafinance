import { formatFixed } from '../../domain/formatting'
import { monthNames } from '../../lib/calendar'

export const dayMs = 864e5

export const fullMonthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

export function parseNumberOr(text: string | number | undefined, fallback: number): number {
  const parsed = parseFloat(String(text))
  return isFinite(parsed) ? parsed : fallback
}

/** `+1,234.50` / `-0.40`; values that round to zero read as positive. */
export function formatSignedFixed(value: number, fractionDigits: number): string {
  const rounded = Math.round(Math.abs(value) * Math.pow(10, fractionDigits)) / Math.pow(10, fractionDigits)
  return (value < 0 && rounded !== 0 ? '-' : '+') + formatFixed(rounded, fractionDigits)
}

export function trendClass(value: number): 'up' | 'down' {
  return value < 0 ? 'down' : 'up'
}

/** `Mar 4` in UTC. */
export function formatMonthDay(timestamp: number): string {
  const date = new Date(timestamp)
  return monthNames[date.getUTCMonth()] + ' ' + date.getUTCDate()
}

/** `45m`, `9h 30m` or `2d 4h`. */
export function formatHoldTime(hours: number): string {
  if (hours < 1) return Math.max(1, Math.round(hours * 60)) + 'm'
  if (hours < 24) return Math.floor(hours) + 'h ' + Math.round((hours % 1) * 60) + 'm'
  return Math.floor(hours / 24) + 'd ' + Math.round(hours % 24) + 'h'
}

export function formatMinutesAgo(minutes: number): string {
  if (minutes < 60) return Math.max(1, Math.round(minutes)) + 'm ago'
  if (minutes < 1440) return Math.floor(minutes / 60) + 'h ago'
  return Math.floor(minutes / 1440) + 'd ago'
}

/** Copy size relative to the leader's, with more decimals for tiny ratios. */
export function formatSizeScale(ratio: number): string {
  if (ratio >= 0.1) return ratio.toFixed(2)
  if (ratio >= 0.001) return ratio.toFixed(3)
  return ratio > 0 ? '<0.001' : '0'
}

export function splitDollarsAndCents(amount: number): [dollars: string, cents: string] {
  const [dollars, cents] = formatFixed(amount, 2).split('.')
  return [dollars, cents]
}
