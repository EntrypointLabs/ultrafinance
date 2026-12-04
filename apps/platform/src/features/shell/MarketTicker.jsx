import { Fragment } from 'react'
export function MarketTicker({ view: s }) {
  return (
    <div className="ticker" aria-label="Market movers">
      <div className="tk-track">
        <div className="tk-set">
          {(s.tickers || []).map((t, m) => (
            <Fragment key={m}>
              <button type="button" onClick={t?.pick}>
                <img className="logo xxs" src={t?.logo} alt="" />
                <b>
                  {t?.sym}
                  {s.sfx}
                </b>
                <span className={`num ${t?.dir ?? ''}`}>{t?.chgText}</span>
              </button>
            </Fragment>
          ))}
        </div>
        <div className="tk-set" aria-hidden="true">
          {(s.tickers || []).map((t, m) => (
            <Fragment key={m}>
              <button type="button" tabIndex={-1} onClick={t?.pick}>
                <img className="logo xxs" src={t?.logo} alt="" />
                <b>
                  {t?.sym}
                  {s.sfx}
                </b>
                <span className={`num ${t?.dir ?? ''}`}>{t?.chgText}</span>
              </button>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}
