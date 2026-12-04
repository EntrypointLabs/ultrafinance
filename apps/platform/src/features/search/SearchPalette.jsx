import { Fragment } from 'react'
export function SearchPalette({ view: s }) {
  return s.srch?.isOpen ? (
    <>
      <button type="button" className="srch-backdrop" aria-label="Close search" onClick={s.srch?.close} />
      <div className="srch" role="dialog" aria-modal="true" aria-label="Search">
        <div className="srch-input">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            style={{
              fill: 'none',
              stroke: 'currentColor',
            }}
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="text"
            value={s.srch?.q ?? ''}
            onChange={s.srch?.onQ}
            placeholder="Search markets, venues and positions"
            aria-label="Search"
            autoFocus={!0}
          />
          <button type="button" className="btn btn-icon sm" aria-label="Close search" onClick={s.srch?.close}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
              style={{
                fill: 'none',
                stroke: 'currentColor',
              }}
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="srch-tabs" role="tablist" aria-label="Search in">
          {(s.srch?.tabs || []).map((t, m) => (
            <Fragment key={m}>
              <button type="button" role="tab" className={t?.cls} aria-selected={t?.pressed} onClick={t?.pick}>
                {t?.label}
                <span className="num">{t?.count}</span>
              </button>
            </Fragment>
          ))}
        </div>
        <div className="srch-body">
          {(s.srch?.sections || []).map((t, m) => (
            <Fragment key={m}>
              <section className="srch-sec" aria-label={t?.title}>
                <div className="ss-head">
                  <b>{t?.title}</b>
                  <span>{t?.h1}</span>
                  <span>{t?.h2}</span>
                  <span>{t?.h3}</span>
                  <span>{t?.h4}</span>
                </div>
                {(t?.items || []).map((M, ke) => (
                  <Fragment key={ke}>
                    <button type="button" className={M?.cls} onClick={M?.open}>
                      <img className="logo" src={M?.logo} alt="" />
                      <span className="sr-id">
                        <b>
                          {M?.title}
                          {M != null && M.hasTag ? (
                            <>
                              <span className="lev">{M?.tag}</span>
                            </>
                          ) : null}
                        </b>
                        <small>{M?.sub}</small>
                      </span>
                      <span className="sr-c1 num">
                        <b>{M?.c1}</b>
                        <small className={M?.c1subCls}>{M?.c1sub}</small>
                      </span>
                      <span className="sr-c num">{M?.c2}</span>
                      <span className="sr-c num">{M?.c3}</span>
                      <span className={`sr-c num ${M?.c4Cls ?? ''}`}>{M?.c4}</span>
                    </button>
                  </Fragment>
                ))}
                {t != null && t.hasMore ? (
                  <>
                    <button type="button" className="ss-more" onClick={t?.more}>
                      {t?.moreText}
                    </button>
                  </>
                ) : null}
              </section>
            </Fragment>
          ))}
          {s.srch?.empty ? (
            <>
              <div className="srch-empty">
                <b>No matches for "{s.srch?.q}"</b>
                <span>Try a ticker like BTC, an index like US500, or a venue like OKX.</span>
              </div>
            </>
          ) : null}
        </div>
        <div className="srch-foot">
          <span>
            <kbd>Esc</kbd>Close
          </span>
          <span>
            <kbd>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{
                  fill: 'none',
                  stroke: 'currentColor',
                }}
              >
                <path d="M9 10 4 15l5 5" />
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
              </svg>
            </kbd>
            Open
          </span>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd>Move
          </span>
          <span className="sf-hint">Tip: type a venue name to see every market it lists</span>
        </div>
      </div>
    </>
  ) : null
}
