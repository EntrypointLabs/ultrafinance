export function Scrim({ view: s }) {
  return <button type="button" className="scrim" aria-label="Close" onClick={s.closeAll} />
}
