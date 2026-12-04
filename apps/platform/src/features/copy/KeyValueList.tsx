import type { KeyValue } from './performanceCalendar'

export function KeyValueList({ className, entries }: { className: string; entries: KeyValue[] }) {
  return (
    <dl className={className}>
      {entries.map((entry) => (
        <div key={entry.k}>
          <dt>{entry.k}</dt>
          <dd className={entry.cls}>{entry.v}</dd>
        </div>
      ))}
    </dl>
  )
}
