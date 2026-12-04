import { logos } from '../logos'

export const kitIconPaths: Record<string, string> = {
  trade: 'M4 19V9M9 19V5M14 19v-7M19 19V8',
  predict: 'M12 3a9 9 0 1 0 9 9h-9z M15 3.5A9 9 0 0 1 20.5 9H15z',
  markets: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  portfolio: 'M4 7h16v12H4zM4 11h16M15 15h2',
  swap: 'M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3',
  copy: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19a6 6 0 0 1 12 0M18 8v6M15 11h6',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5',
  star: 'M12 4l2.5 5 5.5.8-4 3.9.9 5.5L12 16.6 7.1 19.2l.9-5.5-4-3.9 5.5-.8z',
  back: 'M15 6l-6 6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  chev: 'M6 9l6 6 6-6',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20h4',
  x: 'M6 6l12 12M18 6 6 18',
}
export function renderKitIcon(path: string, size?: number): string {
  return (
    '<svg width="' +
    (size || 18) +
    '" height="' +
    (size || 18) +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    path +
    '"></path></svg>'
  )
}

export function renderKitLogo(symbol: string, sizeClass?: string): string {
  const logo = logos[String(symbol).toLowerCase()]
  return logo
    ? '<img class="kt-lg' + (sizeClass ? ' ' + sizeClass : '') + '" src="' + logo + '" alt="">'
    : '<i class="kt-lg kt-lgx' + (sizeClass ? ' ' + sizeClass : '') + '"></i>'
}

export function renderKitChange(percent: number): string {
  return (
    '<span class="' +
    (percent >= 0 ? 'kt-up' : 'kt-dn') +
    '">' +
    (percent >= 0 ? '+' : '') +
    percent.toFixed(2) +
    '%</span>'
  )
}
