import { Fragment } from 'react'
export function HomePage({ view: s }) {
  return (
    <section className="page page-home" aria-label="Trade home">
      <div className="page-inner hm">
        <div className="hm-top">
          <header className="hm-head">
            <span className="hm-brand">
              <span className="bmark" aria-hidden="true">
                <svg width="26" height="26" viewBox="-6 -6 112 112">
                  <path
                    className="bmark-g"
                    fillRule="evenodd"
                    d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                  />
                </svg>
              </span>
              <b>OpenFutures</b>
            </span>
            <span className="hm-head-r">
              <div className="modesw modesw-hm modesw-head" role="group" aria-label="App mode">
                <button
                  type="button"
                  className={s.mode?.spotCls}
                  aria-pressed={s.mode?.spotPressed}
                  onClick={s.mode?.setSpot}
                >
                  <span className="ms-ic">
                    <svg
                      width="16"
                      height="16"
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
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M14.6 9.4c-.5-.8-1.5-1.3-2.6-1.3-1.5 0-2.6.8-2.6 1.9 0 2.6 5.3 1.3 5.3 4 0 1.1-1.2 1.9-2.7 1.9-1.2 0-2.2-.5-2.7-1.3M12 6.6v1.5M12 15.9v1.5" />
                    </svg>
                  </span>
                  Spot
                </button>
                <button
                  type="button"
                  className={s.mode?.perpsCls}
                  aria-pressed={s.mode?.perpsPressed}
                  onClick={s.mode?.setPerps}
                >
                  <span className="ms-ic">
                    <svg
                      width="16"
                      height="16"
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
                      <path d="M7 4v16M17 4v16" />
                      <rect x="4.5" y="8" width="5" height="7" rx="1" />
                      <rect x="14.5" y="6" width="5" height="9" rx="1" />
                    </svg>
                  </span>
                  Perps
                </button>
              </div>
              <button type="button" className="hm-ibtn hm-av" aria-label="Profile" onClick={s.goProfile}>
                <img src={s.pfp} alt="" />
              </button>
            </span>
          </header>
          <div className="hm-bal">
            <div className="hm-bal-top">
              <span>{s.home?.balLabel}</span>
            </div>
            <p className="hm-eq num">
              <span className="hm-cur">$</span>
              {s.home?.eqWhole}
              <span className="hm-cents">.{s.home?.eqCents}</span>
            </p>
            <p className="hm-sub num">
              <b className={s.home?.upnlCls}>{s.home?.upnl}</b> {s.home?.subTail}
            </p>
            <div className="hm-money">
              <button type="button" className="hm-mbtn primary" onClick={s.fund?.openDeposit}>
                <svg
                  width="16"
                  height="16"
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
                  <path d="M12 5v14" />
                  <path d="m6 13 6 6 6-6" />
                </svg>
                Deposit
              </button>
              <button type="button" className="hm-mbtn" onClick={s.fund?.openWithdraw}>
                <svg
                  width="16"
                  height="16"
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
                  <path d="M12 19V5" />
                  <path d="m6 11 6-6 6 6" />
                </svg>
                Withdraw
              </button>
            </div>
          </div>
        </div>
        <div className="hm-band" role="tablist" aria-label="Show">
          {(s.home?.views || []).map((t, m) => (
            <Fragment key={m}>
              <button type="button" role="tab" className={t?.cls} aria-selected={t?.pressed} onClick={t?.pick}>
                <span className="hb-ic">
                  <svg
                    width="16"
                    height="16"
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
                    <path d={t?.icon} />
                  </svg>
                </span>
                {t?.label}
                <span className="num hb-n">{t?.count}</span>
              </button>
            </Fragment>
          ))}
        </div>
        <div className="hm-searchrow">
          <div className="hm-tools hm-tools-top">
            <label className="search hm-search">
              <svg
                width="18"
                height="18"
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
                placeholder={s.home?.searchPh}
                aria-label={s.home?.searchPh}
                value={s.home?.q ?? ''}
                onChange={s.home?.onQ}
              />
            </label>
            {s.home?.vMarkets ? (
              <>
                <div className="hm-sortwrap">
                  <button
                    type="button"
                    className="hm-sort"
                    aria-haspopup="listbox"
                    aria-expanded={s.home?.sortOpenStr}
                    aria-label={`Sort by ${s.home?.sortAria ?? ''}`}
                    onClick={s.home?.toggleSort}
                  >
                    <span>{s.home?.sortLabel}</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{
                        fill: 'none',
                        stroke: 'currentColor',
                      }}
                    >
                      <path d={s.home?.sortIcon} />
                    </svg>
                  </button>
                  {s.home?.sortOpen ? (
                    <>
                      <button
                        type="button"
                        className="hm-scrim"
                        aria-label="Close sort options"
                        onClick={s.home?.toggleSort}
                      />
                      <div className="hm-menu" role="listbox" aria-label="Sort markets">
                        {(s.home?.sortGroups || []).map((t, m) => (
                          <Fragment key={m}>
                            <div className="hm-mgroup">
                              <span className="hm-mtitle">{t?.title}</span>
                              {(t?.opts || []).map((M, ke) => (
                                <Fragment key={ke}>
                                  <button
                                    type="button"
                                    role="option"
                                    className={M?.cls}
                                    aria-selected={M?.selected}
                                    onClick={M?.pick}
                                  >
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
                                      <path d={M?.icon} />
                                    </svg>
                                    {M?.label}
                                    {M != null && M.isOn ? (
                                      <>
                                        <svg
                                          className="hm-check"
                                          width="14"
                                          height="14"
                                          viewBox="0 0 24 24"
                                          strokeWidth="1.9"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          aria-hidden="true"
                                          style={{
                                            fill: 'none',
                                            stroke: 'currentColor',
                                          }}
                                        >
                                          <path d="m5 12 5 5 9-10" />
                                        </svg>
                                      </>
                                    ) : null}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
          </div>
        </div>
        <div className="hm-sheet">
          <span className="hm-grab" aria-hidden="true" />
          {s.home?.vMarkets ? (
            <>
              <section className="hm-markets" aria-label="Markets">
                <div className="pills hm-pills" role="group" aria-label="Filter markets">
                  {(s.home?.filters || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                        {t?.label}
                        <span className="pill-count">{t?.count}</span>
                      </button>
                    </Fragment>
                  ))}
                </div>
                <div className="hm-list pc-list">
                  {(s.home?.rows || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className="hm-row" onClick={t?.open}>
                        <span className="av">
                          <img className="logo" src={t?.logo} alt="" />
                          <span className="av-badges">
                            {(t?.venues || []).map((M, ke) => (
                              <Fragment key={ke}>
                                <img className="av-badge" src={M?.logo} data-venue="1" alt={M?.name} title={M?.name} />
                              </Fragment>
                            ))}
                          </span>
                        </span>
                        <span className="hm-id">
                          <b className="hm-t2">
                            <span className="hm-tk">
                              {t?.sym}
                              {s.sfx}
                            </span>
                            <span className="lev">{t?.lev}</span>
                          </b>
                          <small className="num">
                            <span className="hm-vol">
                              {t?.vol}
                              {' Vol'}
                            </span>
                          </small>
                        </span>
                        <span className="hm-px num">
                          <b className={t?.flash}>
                            ${t?.pWhole}
                            <span className="hm-dim">{t?.pCents}</span>
                          </b>
                          <small className={t?.dir}>{t?.chgA}</small>
                        </span>
                      </button>
                    </Fragment>
                  ))}
                  {s.home?.empty ? (
                    <>
                      <div className="dock-empty">
                        <b>{s.home?.emptyText}</b>
                        <span>{s.home?.emptySub}</span>
                      </div>
                    </>
                  ) : null}
                </div>
                {s.home?.hasMore ? (
                  <>
                    <button type="button" className="hm-all" onClick={s.home?.showAll}>
                      {s.home?.moreText}
                    </button>
                  </>
                ) : null}
              </section>
            </>
          ) : null}
          {s.home?.vPositions ? (
            <>
              <section className="hm-markets" aria-label="Positions">
                <div className="hm-list pc-list">
                  {(s.home?.pos || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className="hm-row" aria-haspopup="dialog" onClick={t?.details}>
                        <span className="av">
                          <img className="logo" src={t?.logo} alt="" />
                          <img className="av-badge" src={t?.venueLogo} data-venue="1" alt="" />
                        </span>
                        <span className="hm-id">
                          <b className="hm-t2">
                            <span className="hm-tk">{t?.sym}-PERP</span>
                            <span className="lev">{t?.lev}</span>
                          </b>
                          <small>
                            <span className={`dir ${t?.sideCls ?? ''}`}>{t?.side}</span>
                          </small>
                        </span>
                        <span className="hm-px num">
                          <b className={t?.pnlCls}>{t?.pnl}</b>
                          <small className={t?.pnlCls}>{t?.roeA}</small>
                        </span>
                      </button>
                    </Fragment>
                  ))}
                  {s.home?.noPos ? (
                    <>
                      <div className="dock-empty">
                        <b>{s.home?.posEmpty}</b>
                        <span>{s.home?.posEmptySub}</span>
                      </div>
                    </>
                  ) : null}
                </div>
              </section>
            </>
          ) : null}
          {s.home?.vHoldings ? (
            <>
              <section className="hm-markets" aria-label="Holdings">
                <div className="hm-list pc-list">
                  {(s.home?.hold || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className="hm-row" onClick={t?.open}>
                        <span className="av">
                          <img className="logo" src={t?.logo} alt="" />
                        </span>
                        <span className="hm-id">
                          <b className="hm-t2">
                            <span className="hm-tk">{t?.sym}</span>
                          </b>
                          <small className="num">{t?.amount}</small>
                        </span>
                        <span className="hm-px num">
                          <b>{t?.value}</b>
                          <small className={t?.pnlCls}>{t?.pnlA}</small>
                        </span>
                      </button>
                    </Fragment>
                  ))}
                  {s.home?.noHold ? (
                    <>
                      <div className="dock-empty">
                        <b>No holdings yet</b>
                        <span>Buy any asset and it shows up here.</span>
                      </div>
                    </>
                  ) : null}
                </div>
              </section>
            </>
          ) : null}
          {s.home?.vOrders ? (
            <>
              <section className="hm-markets" aria-label="Open orders">
                <div className="hm-list pc-list">
                  {(s.home?.ords || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className="hm-row" aria-haspopup="dialog" onClick={t?.details}>
                        <span className="av">
                          <img className="logo" src={t?.logo} alt="" />
                          <img className="av-badge" src={t?.venueLogo} data-venue="1" alt="" />
                        </span>
                        <span className="hm-id">
                          <b className="hm-t2">
                            <span className="hm-tk">
                              {t?.sym}
                              {s.sfx}
                            </span>
                          </b>
                          <small>
                            <span className={`dir ${t?.sideCls ?? ''}`}>{t?.side}</span>
                            <span className="hm-vn2">Limit</span>
                          </small>
                        </span>
                        <span className="hm-px num">
                          <b>{t?.price}</b>
                          <small className="muted">
                            {t?.filled}
                            {' filled'}
                          </small>
                        </span>
                      </button>
                    </Fragment>
                  ))}
                  {s.home?.noOrd ? (
                    <>
                      <div className="dock-empty">
                        <b>{s.home?.ordEmpty}</b>
                        <span>{s.home?.ordEmptySub}</span>
                      </div>
                    </>
                  ) : null}
                </div>
              </section>
            </>
          ) : null}
        </div>
      </div>
    </section>
  )
}
