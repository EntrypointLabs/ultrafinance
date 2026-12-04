export function MobileTradeBar({ view: s }) {
  return (
    <div className="mobile-bar">
      <button type="button" className="cta long" onClick={s.sheetLong}>
        {s.mbar?.l}
      </button>
      <button type="button" className="cta short" onClick={s.sheetShort}>
        {s.mbar?.s}
      </button>
    </div>
  )
}
