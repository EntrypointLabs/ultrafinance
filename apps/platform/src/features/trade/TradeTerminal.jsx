import { Fragment } from 'react'
import { styleFromCss as u } from '../../lib/styleFromCss'

export function TradeTerminal({ view: s }) {
  return (
    <main className="layout" style={u(`grid-template-columns: ${s.cols ?? ''}`)}>
      <aside className="col-markets" aria-label="Markets">
        <div className="mk-top">
          <button type="button" className="btn btn-icon sm pane-tools" aria-label="Close markets" onClick={s.closeAll}>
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
        <label className="search">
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
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="text"
            placeholder="Search markets"
            enterKeyHint="search"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            aria-label="Search markets"
            value={s.query ?? ''}
            onChange={s.onQuery}
          />
        </label>
        <div className="pills" role="group" aria-label="Filter markets">
          {(s.filters || []).map((t, m) => (
            <Fragment key={m}>
              <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                {t?.label}
              </button>
            </Fragment>
          ))}
        </div>
        <div className="mk-list">
          {(s.rows || []).map((t, m) => (
            <Fragment key={m}>
              <button type="button" className={`mk-row ${t?.activeCls ?? ''}`} onClick={t?.pick}>
                <img className="logo" src={t?.logo} alt="" />
                <span className="mk-name">
                  <b>
                    {t?.sym}
                    <span className="lev">{t?.lev}</span>
                  </b>
                  <span>{t?.name}</span>
                </span>
                <svg className="spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d={t?.spark}
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    style={u(`fill: none; stroke: ${t?.sparkColor ?? ''}`)}
                  />
                </svg>
                <span className="mk-price num">
                  <span>{t?.priceText}</span>
                  <small className={t?.dir}>{t?.chgText}</small>
                </span>
              </button>
            </Fragment>
          ))}
          {s.noRows ? (
            <>
              <p className="mk-empty">No markets match that search. Try a ticker like ETH or SOL.</p>
            </>
          ) : null}
        </div>
      </aside>
      <section className="pane col-chart" aria-label="Chart">
        <div className="detail-nav">
          <button type="button" className="btn btn-icon" aria-label="Back" onClick={s.goHome}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{
                fill: 'none',
                stroke: 'currentColor',
              }}
            >
              <path d="M19 12H5" />
              <path d="m11 6-6 6 6 6" />
            </svg>
          </button>
          <span className="dn-r">
            <button
              type="button"
              className="btn btn-icon"
              aria-label={`Share ${s.m?.sym ?? ''}${s.sfx ?? ''}`}
              onClick={s.shareAsset}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{
                  fill: 'none',
                  stroke: 'currentColor',
                }}
              >
                <path d="M12 15V3" />
                <path d="m7 8 5-5 5 5" />
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
              </svg>
            </button>
            <button
              type="button"
              className="btn btn-icon"
              aria-label="Add to watchlist"
              aria-pressed={s.favPressed}
              onClick={s.toggleFav}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
                style={u(`fill: ${s.favFill ?? ''}; stroke: currentColor`)}
              >
                <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z" />
              </svg>
            </button>
          </span>
        </div>
        <div className="mkt-head">
          <button
            type="button"
            className="asset-btn"
            aria-haspopup="dialog"
            aria-expanded={s.drawerOpen}
            onClick={s.openDrawer}
          >
            <img className="logo sm" src={s.m?.logo} alt="" />
            <span className="ab-name">
              {s.m?.sym}
              {s.sfx}
            </span>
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
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <span className="mdiv" aria-hidden="true" />
          <dl className="mstats num">
            {(s.hstats || []).map((t, m) => (
              <Fragment key={m}>
                <div className="mstat">
                  <dt>{t?.label}</dt>
                  <dd className={t?.cls}>{t?.value}</dd>
                </div>
              </Fragment>
            ))}
          </dl>
          <button
            type="button"
            className="btn btn-icon sm fav"
            aria-label="Add to watchlist"
            aria-pressed={s.favPressed}
            onClick={s.toggleFav}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              strokeWidth="1.6"
              strokeLinejoin="round"
              aria-hidden="true"
              style={u(`fill: ${s.favFill ?? ''}; stroke: currentColor`)}
            >
              <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z" />
            </svg>
          </button>
          <button
            type="button"
            className="btn btn-icon sm fav share-asset"
            aria-label={`Share ${s.m?.sym ?? ''}${s.sfx ?? ''}`}
            onClick={s.shareAsset}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{
                fill: 'none',
                stroke: 'currentColor',
              }}
            >
              <path d="M12 15V3" />
              <path d="m7 8 5-5 5 5" />
              <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
            </svg>
          </button>
        </div>
        <div className="hero">
          <div>
            <div className="m-asset-row">
              <button
                type="button"
                className="m-asset"
                aria-haspopup="dialog"
                aria-label={`Switch market, now ${s.m?.sym ?? ''}${s.sfx ?? ''}`}
                onClick={s.openMarkets}
              >
                <img className="logo" src={s.m?.logo} alt="" />
                <h1>
                  {s.m?.sym}
                  {s.sfx}
                </h1>
                <svg
                  width="18"
                  height="18"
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
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <span className="vtag2">
                <img className="logo xxs" src={s.V?.logo} data-venue="1" alt="" />
                {s.V?.name}
              </span>
            </div>
            <h2 className="num">
              <span className={s.heroFlash}>${s.heroPrice}</span>
            </h2>
            <p className={`num ${s.heroDir ?? ''}`}>
              {s.heroDelta} <span className="muted">{s.heroLabel}</span>
            </p>
          </div>
          <dl className="stats">
            {(s.stats || []).map((t, m) => (
              <Fragment key={m}>
                <div className="stat">
                  <dt>{t?.label}</dt>
                  <dd className="num">{t?.value}</dd>
                </div>
              </Fragment>
            ))}
          </dl>
        </div>
        <div className="chart-card">
          <div className="fs-head">
            <img className="logo" src={s.m?.logo} alt="" />
            <b>
              {s.m?.sym}
              {s.sfx}
            </b>
            <span className="num fs-px">${s.heroPrice}</span>
            <span className={`num ${s.heroDir ?? ''}`}>{s.heroDelta}</span>
            <span className="fs-venue">
              <img className="logo xxs" src={s.V?.logo} data-venue="1" alt="" />
              {s.V?.name}
            </span>
            <button type="button" className="fs-close" aria-label="Exit full screen" onClick={s.exitFs}>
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
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="cv-tabs ch-tabs" role="tablist" aria-label="Chart">
            {(s.cvTabs || []).map((t, m) => (
              <Fragment key={m}>
                <button type="button" role="tab" className={t?.cls} aria-selected={t?.pressed} onClick={t?.pick}>
                  {t?.label}
                </button>
              </Fragment>
            ))}
          </div>
          <div className="chart-bar">
            {s.cvNotSocials ? (
              <>
                <div className="seg-sm tf-seg" role="group" aria-label="Timeframe">
                  {(s.tfs || []).map((t, m) => (
                    <Fragment key={m}>
                      <button
                        type="button"
                        className={t?.cls}
                        aria-pressed={t?.pressed}
                        aria-label={t?.aria}
                        onClick={t?.pick}
                      >
                        {t?.label}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
            {s.cvPrice ? (
              <>
                <span className="cb-sep" aria-hidden="true" />
                <button
                  type="button"
                  className="cb-ic"
                  aria-label={s.typeLabel}
                  title={s.typeLabel}
                  onClick={s.toggleType}
                >
                  {s.isCandle ? (
                    <>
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
                        <path d="M7 3v4M7 15v6M17 3v6M17 17v4" />
                        <rect x="4.5" y="7" width="5" height="8" rx="1" />
                        <rect x="14.5" y="9" width="5" height="8" rx="1" />
                      </svg>
                    </>
                  ) : null}
                  {s.isLine ? (
                    <>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{
                          fill: 'none',
                          stroke: 'currentColor',
                        }}
                      >
                        <path d="M3 17l5-6 4 4 9-10" />
                      </svg>
                    </>
                  ) : null}
                </button>
                {s.ta?.show ? (
                  <>
                    <span className="cb-sep" aria-hidden="true" />
                    <span className="ta-anchor">
                      <button
                        type="button"
                        className={s.ta?.indCls}
                        aria-haspopup="menu"
                        aria-expanded={s.ta?.menuStr}
                        onClick={s.ta?.toggleMenu}
                      >
                        <svg
                          width="17"
                          height="17"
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
                          <path d="M3 17c3 0 4-8 7-8s3 6 6 6 3-4 5-4" />
                          <path d="M3 21h18" />
                        </svg>
                        <span>Indicators</span>
                        <span className="ta-count num">{s.ta?.count}</span>
                      </button>
                      {s.ta?.menu ? (
                        <>
                          <button
                            type="button"
                            className="ta-scrim"
                            aria-label="Close indicators"
                            onClick={s.ta?.toggleMenu}
                          />
                          <div className="ta-menu" role="menu" aria-label="Indicators">
                            {(s.ta?.groups || []).map((t, m) => (
                              <Fragment key={m}>
                                <p className="ta-mh">{t?.title}</p>
                                {(t?.items || []).map((M, ke) => (
                                  <Fragment key={ke}>
                                    <button
                                      type="button"
                                      role="menuitemcheckbox"
                                      aria-checked={M?.on}
                                      className={M?.cls}
                                      onClick={M?.toggle}
                                    >
                                      <i style={u(`background: ${M?.color ?? ''}`)} />
                                      <span>
                                        <b>{M?.name}</b>
                                        <small>{M?.desc}</small>
                                      </span>
                                      <span className="ta-chk" />
                                    </button>
                                  </Fragment>
                                ))}
                              </Fragment>
                            ))}
                          </div>
                        </>
                      ) : null}
                    </span>
                  </>
                ) : null}
              </>
            ) : null}
            {s.cvDepth ? (
              <>
                <div className="seg-sm cv-right" role="group" aria-label="Depth range">
                  <span className="cv-lbl">Range</span>
                  {(s.dz?.ranges || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                        {t?.label}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
            <span className="cb-r">
              <button type="button" className="fs-btn" aria-label={s.fsLabel} onClick={s.toggleFs}>
                <span className="fs-in">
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
                    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                  </svg>
                </span>
                <span className="fs-out">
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
                    <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
                  </svg>
                </span>
              </button>
            </span>
          </div>
          {s.cvPrice ? (
            <>
              <div className="ch-main">
                {s.ta?.show ? (
                  <>
                    <div className="ta-rail" role="toolbar" aria-label="Drawing tools">
                      {(s.ta?.tools || []).map((t, m) => (
                        <Fragment key={m}>
                          <button
                            type="button"
                            className={t?.cls}
                            aria-label={t?.label}
                            title={t?.label}
                            aria-pressed={t?.pressed}
                            onClick={t?.pick}
                          >
                            <span className="ta-ic">{t?.icon}</span>
                          </button>
                        </Fragment>
                      ))}
                      <span className="ta-rsep" aria-hidden="true" />
                      <button
                        type="button"
                        className="ta-tool"
                        aria-label="Remove all drawings"
                        title="Remove all drawings"
                        disabled={!!s.ta?.noDraw}
                        onClick={s.ta?.clear}
                      >
                        <svg
                          width="17"
                          height="17"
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
                          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                        </svg>
                      </button>
                    </div>
                  </>
                ) : null}
                <div className="chart-body tv-body">
                  <div className="wm" aria-hidden="true">
                    <svg viewBox="-6 -6 112 112">
                      <path
                        fillRule="evenodd"
                        d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                      />
                    </svg>
                    <span>OpenFutures</span>
                  </div>
                  <div className="tv-host" id="tv-host" aria-label={s.chartLabel} />
                  <div className={s.chLegendCls}>
                    <div className="chl-top">
                      <b>
                        {s.m?.sym}
                        {s.sfx}
                      </b>
                      <span>{s.tfLabel}</span>
                      <span>{s.V?.name}</span>
                      <i className="chl-dot" aria-hidden="true" />
                      {s.isCandle ? (
                        <>
                          <span>
                            O<em className={s.o?.dir}>{s.o?.o}</em>
                          </span>
                          <span>
                            H<em className={s.o?.dir}>{s.o?.h}</em>
                          </span>
                          <span>
                            L<em className={s.o?.dir}>{s.o?.l}</em>
                          </span>
                          <span>
                            C<em className={s.o?.dir}>{s.o?.c}</em>
                          </span>
                        </>
                      ) : null}
                      {s.isLine ? (
                        <>
                          <span>
                            Price<em className={s.o?.dir}>{s.o?.c}</em>
                          </span>
                        </>
                      ) : null}
                      <em className={s.o?.dir}>{s.o?.chg}</em>
                      <span className="chl-vol">
                        Vol<em>{s.o?.vol}</em>
                      </span>
                    </div>
                    <div className="ta-legend num chl-ind">
                      {(s.ta?.legend || []).map((t, m) => (
                        <Fragment key={m}>
                          <span>
                            <i style={u(`background: ${t?.color ?? ''}`)} />
                            {t?.name} <b>{t?.val}</b>
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  {s.ta?.hasHint ? (
                    <>
                      <span className="ta-hint-ov">{s.ta?.hint}</span>
                    </>
                  ) : null}
                </div>
              </div>
              <div className="ch-foot num">
                <div className="chf-ranges" role="group" aria-label="Visible range">
                  {(s.chRanges || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                        {t?.label}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <span className="chf-r">
                  <span className="chf-clock">{s.chClock}</span>
                  <span className="chf-sep" aria-hidden="true" />
                  {(s.chScales || []).map((t, m) => (
                    <Fragment key={m}>
                      <button
                        type="button"
                        className={t?.cls}
                        aria-pressed={t?.pressed}
                        title={t?.title}
                        onClick={t?.pick}
                      >
                        {t?.label}
                      </button>
                    </Fragment>
                  ))}
                </span>
              </div>
            </>
          ) : null}
          {s.cvDepth ? (
            <>
              <div className="cz-head num">
                <span>
                  {'Mid '}
                  <b>${s.dz?.mid}</b>
                </span>
                <span>
                  {'Spread '}
                  <b>{s.dz?.spread}</b>
                </span>
                <span>
                  {'Bids in range '}
                  <b>{s.dz?.bidTot}</b>
                </span>
                <span>
                  {'Asks in range '}
                  <b className="down">{s.dz?.askTot}</b>
                </span>
                <span>
                  {'Bids vs typical '}
                  <b className={s.dz?.vsBCls}>{s.dz?.vsB}</b>
                </span>
                <span>
                  {'Asks vs typical '}
                  <b className={s.dz?.vsACls}>{s.dz?.vsA}</b>
                </span>
                <span className="cz-src">
                  <i className="cz-key dash" />
                  {s.dz?.avgLabel}
                </span>
              </div>
              <div className="cz-body">
                <div className="wm" aria-hidden="true">
                  <svg viewBox="-6 -6 112 112">
                    <path
                      fillRule="evenodd"
                      d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                    />
                  </svg>
                  <span>OpenFutures</span>
                </div>
                <div
                  className="cz-plot"
                  onMouseMove={s.dz?.move}
                  onMouseLeave={s.dz?.leave}
                  onTouchStart={s.dz?.move}
                  onTouchMove={s.dz?.move}
                  onTouchEnd={s.dz?.leave}
                >
                  <svg
                    viewBox="0 0 1000 300"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label={`Order book depth for ${s.m?.sym ?? ''} on ${s.V?.name ?? ''}`}
                  >
                    <path
                      d={s.dz?.grid}
                      strokeDasharray="3 6"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        stroke: 'var(--line-2)',
                      }}
                    />
                    <path
                      d={s.dz?.bidArea}
                      style={{
                        fill: 'color-mix(in srgb, var(--c-up) 16%, transparent)',
                      }}
                    />
                    <path
                      d={s.dz?.askArea}
                      style={{
                        fill: 'rgba(229,72,77,0.14)',
                      }}
                    />
                    <path
                      d={s.dz?.bidLine}
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        fill: 'none',
                        stroke: 'var(--c-up)',
                      }}
                    />
                    <path
                      d={s.dz?.askLine}
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        fill: 'none',
                        stroke: 'var(--c-dn)',
                      }}
                    />
                    <path
                      d={s.dz?.midLine}
                      strokeDasharray="2 4"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        stroke: 'var(--line-4)',
                      }}
                    />
                    <path
                      d={s.dz?.avgBid}
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        fill: 'none',
                        stroke: 'var(--text-3)',
                      }}
                    />
                    <path
                      d={s.dz?.avgAsk}
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        fill: 'none',
                        stroke: '#6f8fe0',
                      }}
                    />
                  </svg>
                  {s.dz?.hov ? (
                    <>
                      <div className="cross-v" style={u(`left: ${s.dz?.hx ?? ''}%`)} />
                      <div
                        className="cz-dot"
                        style={u(`left: ${s.dz?.hx ?? ''}%; top: ${s.dz?.hy ?? ''}%; background: ${s.dz?.hc ?? ''}`)}
                      />
                      <div className={s.dz?.tipCls} style={u(`left: ${s.dz?.hx ?? ''}%; top: ${s.dz?.tipY ?? ''}%`)}>
                        <b>{s.dz?.tSide}</b>
                        <span>
                          {'Price '}
                          <em>${s.dz?.tPrice}</em>
                        </span>
                        <span>
                          {'Total to here '}
                          <em>{s.dz?.tTotal}</em>
                        </span>
                        <span>
                          {'Distance from mid '}
                          <em>{s.dz?.tDist}</em>
                        </span>
                        <span>
                          {'Typical, '}
                          {s.dz?.tfLabel} <em>{s.dz?.tAvg}</em>
                        </span>
                      </div>
                    </>
                  ) : null}
                </div>
                <div className="yaxis num" aria-hidden="true">
                  {(s.dz?.yt || []).map((t, m) => (
                    <Fragment key={m}>
                      <span style={u(`top: ${t?.y ?? ''}%`)}>{t?.label}</span>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div className="xaxis num cz-x" aria-hidden="true">
                {(s.dz?.xt || []).map((t, m) => (
                  <Fragment key={m}>
                    <span style={u(`left: ${t?.x ?? ''}%`)}>{t?.t}</span>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
          {s.cvFunding ? (
            <>
              <div className="cz-head cz-4 num">
                <span>
                  {'Current rate '}
                  <b className={s.fz?.curCls}>{s.fz?.cur}</b>
                </span>
                <span>
                  {'Est. next '}
                  <b className={s.fz?.nextCls}>{s.fz?.next}</b>
                </span>
                <span>
                  {'Annualized '}
                  <b className={s.fz?.curCls}>{s.fz?.apr}</b>
                </span>
                <span>
                  {'Next in '}
                  <b>{s.fz?.countdown}</b>
                </span>
                <span className="cz-src">
                  <span className="cz-win">{s.fz?.win}</span>
                  <i className="cz-key pos" />
                  Longs pay
                  <i className="cz-key neg" />
                  Shorts pay
                  <i className="cz-key px" />
                  Price
                </span>
              </div>
              <div className="cz-body">
                <div className="wm" aria-hidden="true">
                  <svg viewBox="-6 -6 112 112">
                    <path
                      fillRule="evenodd"
                      d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                    />
                  </svg>
                  <span>OpenFutures</span>
                </div>
                <div
                  className="cz-plot"
                  onMouseMove={s.fz?.move}
                  onMouseLeave={s.fz?.leave}
                  onTouchStart={s.fz?.move}
                  onTouchMove={s.fz?.move}
                  onTouchEnd={s.fz?.leave}
                >
                  <svg
                    viewBox="0 0 1000 300"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label={`Hourly funding for ${s.m?.sym ?? ''} on ${s.V?.name ?? ''}, with price`}
                  >
                    <path
                      d={s.fz?.grid}
                      strokeDasharray="3 6"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        stroke: 'var(--line-2)',
                      }}
                    />
                    <path
                      d={s.fz?.pos}
                      style={{
                        fill: 'color-mix(in srgb, var(--c-up) 60%, transparent)',
                      }}
                    />
                    <path
                      d={s.fz?.neg}
                      style={{
                        fill: 'rgba(229,72,77,0.7)',
                      }}
                    />
                    <path
                      d={s.fz?.zero}
                      vectorEffect="non-scaling-stroke"
                      style={{
                        stroke: 'var(--line-4)',
                      }}
                    />
                    <path
                      d={s.fz?.price}
                      strokeWidth="1.3"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                      style={{
                        fill: 'none',
                        stroke: '#e8dcc0',
                      }}
                    />
                  </svg>
                  <span className="cz-pl top num">${s.fz?.pHi}</span>
                  <span className="cz-pl bot num">${s.fz?.pLo}</span>
                  {s.fz?.hov ? (
                    <>
                      <div className="cross-v" style={u(`left: ${s.fz?.hx ?? ''}%`)} />
                      <div
                        className="cz-dot"
                        style={u(`left: ${s.fz?.hx ?? ''}%; top: ${s.fz?.hpy ?? ''}%; background: #e8dcc0`)}
                      />
                      <div className={s.fz?.tipCls} style={u(`left: ${s.fz?.hx ?? ''}%; top: 8%`)}>
                        <b>{s.fz?.tDate}</b>
                        <span>
                          {'Direction '}
                          <em className={s.fz?.tDirCls}>{s.fz?.tDir}</em>
                        </span>
                        <span>
                          {s.fz?.tRateLabel} <em className={s.fz?.tDirCls}>{s.fz?.tRate}</em>
                        </span>
                        <span>
                          {'Annualized '}
                          <em>{s.fz?.tApr}</em>
                        </span>
                        <span>
                          {'Price '}
                          <em>${s.fz?.tPrice}</em>
                        </span>
                      </div>
                    </>
                  ) : null}
                </div>
                <div className="yaxis num" aria-hidden="true">
                  {(s.fz?.yt || []).map((t, m) => (
                    <Fragment key={m}>
                      <span style={u(`top: ${t?.y ?? ''}%`)}>{t?.label}</span>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div className="xaxis num cz-x" aria-hidden="true">
                {(s.fz?.xt || []).map((t, m) => (
                  <Fragment key={m}>
                    <span style={u(`left: ${t?.x ?? ''}%`)}>{t?.t}</span>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
        </div>
        {s.mlist?.hasHere ? (
          <>
            <section className="m-section flat m-pos" aria-label={s.mlist?.hereTitle}>
              <div className="m-head">
                <h3>{s.mlist?.hereTitle}</h3>
                <span className="num">{s.mlist?.hereCount}</span>
              </div>
              <div className="hm-list m-list-plain pc-list">
                {(s.mlist?.here || []).map((t, m) => (
                  <Fragment key={m}>
                    <button type="button" className="hm-row" aria-haspopup="dialog" onClick={t?.details}>
                      <span className="av">
                        <img className="logo" src={t?.logo} alt="" />
                        {t != null && t.hasVenue ? (
                          <>
                            <img className="av-badge" src={t?.venueLogo} data-venue="1" alt="" />
                          </>
                        ) : null}
                      </span>
                      <span className="hm-id">
                        <b className="hm-t2">
                          <span className="hm-tk">
                            {t?.sym}
                            {t?.sfx}
                          </span>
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
              </div>
            </section>
          </>
        ) : null}
        <section className="m-section m-tabsec" aria-label="Market details">
          <div className="m-tabs" role="tablist" aria-label="Market details">
            {(s.mtabs || []).map((t, m) => (
              <Fragment key={m}>
                <button type="button" role="tab" className={t?.cls} aria-selected={t?.pressed} onClick={t?.pick}>
                  <span className="ms-ic" aria-hidden="true">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        fill: 'none',
                        stroke: 'currentColor',
                      }}
                    >
                      <path d={t?.ic} />
                    </svg>
                  </span>
                  <span>{t?.label}</span>
                </button>
              </Fragment>
            ))}
          </div>
          {s.mtBook ? (
            <>
              <div className="m-subhead m-subhead-book">
                <span className="vtag2">
                  <img className="logo xxs" src={s.V?.logo} data-venue="1" alt="" />
                  {s.V?.name}
                </span>
                <span className="bk-ctrl-r">
                  <button
                    type="button"
                    className="ctrl-btn num"
                    aria-label="Price grouping, tap to change"
                    onClick={s.cycleTick}
                  >
                    {s.tickText}
                  </button>
                  <button
                    type="button"
                    className="ctrl-btn"
                    aria-label="Size unit, tap to change"
                    onClick={s.toggleUnit}
                  >
                    {s.unitLabel}
                  </button>
                </span>
              </div>
              <div className="mbook-head">
                <div>
                  <span>Size ({s.unitLabel})</span>
                  <span>Bid</span>
                </div>
                <div>
                  <span>Ask</span>
                  <span>Size ({s.unitLabel})</span>
                </div>
              </div>
              {(s.mbook || []).map((t, m) => (
                <Fragment key={m}>
                  <div className="mbook-row num">
                    <div className="mb-half bid">
                      <i style={u(`width: ${t?.bd ?? ''}%`)} />
                      <span>{t?.bs}</span>
                      <span className="up">{t?.bp}</span>
                    </div>
                    <div className="mb-half ask">
                      <i style={u(`width: ${t?.ad ?? ''}%`)} />
                      <span className="down">{t?.ap}</span>
                      <span>{t?.as}</span>
                    </div>
                  </div>
                </Fragment>
              ))}
            </>
          ) : null}
          {s.mtStats ? (
            <>
              <div className="m-subhead">
                <span>
                  {s.bookVia}
                  {s.V?.name}
                </span>
              </div>
              <dl className="mstat-grid num">
                {(s.stats || []).map((t, m) => (
                  <Fragment key={m}>
                    <div>
                      <dt>{t?.label}</dt>
                      <dd>{t?.value}</dd>
                    </div>
                  </Fragment>
                ))}
              </dl>
            </>
          ) : null}
          {s.mtInfo ? (
            <>
              <div className="mi-head">
                <img className="logo" src={s.m?.logo} alt="" />
                <div>
                  <b>{s.info?.name}</b>
                  <span className="mi-cat">{s.info?.cat}</span>
                </div>
              </div>
              <p className="mi-about">{s.info?.about}</p>
              <dl className="mstat-grid num mi-grid">
                {(s.info?.rows || []).map((t, m) => (
                  <Fragment key={m}>
                    <div>
                      <dt>{t?.k}</dt>
                      <dd>{t?.v}</dd>
                    </div>
                  </Fragment>
                ))}
              </dl>
              <div className="mi-venues">
                <span>Listed on</span>
                <span className="mi-vlogos">
                  {(s.info?.venues || []).map((t, m) => (
                    <Fragment key={m}>
                      <img className="logo xs" src={t?.logo} data-venue="1" alt={t?.name} title={t?.name} />
                    </Fragment>
                  ))}
                </span>
              </div>
              <div className="mi-links">
                {(s.info?.links || []).map((t, m) => (
                  <Fragment key={m}>
                    <a className="mi-link" href={t?.href} onClick={t?.open}>
                      <span>
                        <b>{t?.label}</b>
                        <small>{t?.sub}</small>
                      </span>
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
                        <path d="M7 17 17 7" />
                        <path d="M8 7h9v9" />
                      </svg>
                    </a>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
          {s.mtSocials ? (
            <>
              <div className="soc">
                <div className="soc-side">
                  <section className="fg" aria-label={`Fear and greed for ${s.m?.sym ?? ''}`}>
                    <div className="fg-top">
                      <span>
                        {'Fear & Greed, '}
                        {s.m?.sym}
                      </span>
                      <small>
                        {'Updated '}
                        {s.soc?.updated}
                      </small>
                    </div>
                    <div className="fg-main">
                      <b className="num">{s.soc?.fg?.score}</b>
                      <span className={s.soc?.fg?.cls}>{s.soc?.fg?.label}</span>
                    </div>
                    <div className="fg-meter" aria-hidden="true">
                      <i className="z1" />
                      <i className="z2" />
                      <i className="z3" />
                      <i className="z4" />
                      <i className="z5" />
                      <span className="fg-mark" style={u(`left: ${s.soc?.fg?.pos ?? ''}%`)} />
                    </div>
                    <div className="fg-scale">
                      <span>Extreme fear</span>
                      <span>Neutral</span>
                      <span>Extreme greed</span>
                    </div>
                    <p className="fg-line num">
                      {'Yesterday '}
                      {s.soc?.fg?.yday}
                      {', last week '}
                      {s.soc?.fg?.week}
                    </p>
                    <div className="fg-comps">
                      {(s.soc?.fg?.comps || []).map((t, m) => (
                        <Fragment key={m}>
                          <div className="fg-comp">
                            <span>{t?.k}</span>
                            <span className="fg-bar">
                              <i style={u(`width: ${t?.v ?? ''}%`)} />
                            </span>
                            <b className="num">{t?.v}</b>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </section>
                  <section className="soc-pulse" aria-label="Social activity">
                    <div>
                      <span>Mentions, 24h</span>
                      <b className="num">{s.soc?.mentions}</b>
                      <small className={`${s.soc?.mentionsCls ?? ''} num`}>{s.soc?.mentionsChg}</small>
                    </div>
                    <div>
                      <span>Bullish posts</span>
                      <b className="num">{s.soc?.bull}%</b>
                      <span className="soc-split">
                        <i style={u(`width: ${s.soc?.bull ?? ''}%`)} />
                      </span>
                    </div>
                  </section>
                </div>
                <div className="soc-main">
                  <div className="soc-tabs" role="tablist" aria-label="Socials">
                    {(s.soc?.tabs || []).map((t, m) => (
                      <Fragment key={m}>
                        <button
                          type="button"
                          role="tab"
                          className={t?.cls}
                          aria-selected={t?.pressed}
                          onClick={t?.pick}
                        >
                          {t?.label}
                          <span className="num">{t?.count}</span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  {s.soc?.vPosts ? (
                    <>
                      <div className="soc-list">
                        {(s.soc?.posts || []).map((t, m) => (
                          <Fragment key={m}>
                            <button type="button" className="post" onClick={t?.open}>
                              <img className="post-av" src={t?.avatar} alt="" />
                              <span className="post-body">
                                <span className="post-meta">
                                  <b>{t?.name}</b>
                                  <span>{t?.handle}</span>
                                  <span className="post-plat">{t?.platform}</span>
                                  <span>{t?.ago}</span>
                                </span>
                                <span className="post-text">{t?.text}</span>
                                <span className="post-foot num">
                                  <span className={t?.tagCls}>{t?.tag}</span>
                                  <span className="pf-stat">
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
                                      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                                    </svg>
                                    {t?.likes}
                                  </span>
                                  <span className="pf-stat">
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
                                      <path d="M4 5h16v11H9l-5 4z" />
                                    </svg>
                                    {t?.replies}
                                  </span>
                                </span>
                              </span>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {s.soc?.vNews ? (
                    <>
                      <div className="soc-list">
                        {(s.soc?.news || []).map((t, m) => (
                          <Fragment key={m}>
                            <button type="button" className="news" onClick={t?.open}>
                              <span className="news-meta">
                                <span className="news-logos">
                                  {(t?.logos || []).map((M, ke) => (
                                    <Fragment key={ke}>
                                      <img className="logo" src={M} alt="" />
                                    </Fragment>
                                  ))}
                                </span>
                                <span>
                                  {t?.date}
                                  {' · '}
                                  {t?.source}
                                </span>
                              </span>
                              <span className="news-title">{t?.title}</span>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
            </>
          ) : null}
        </section>
      </section>
      <button
        type="button"
        className={s.h1Cls}
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize chart and order book. Drag, or use arrow keys. Double-click to reset."
        onPointerDown={s.h1?.down}
        onPointerMove={s.h1?.move}
        onPointerUp={s.h1?.up}
        onPointerCancel={s.h1?.up}
        onKeyDown={s.h1?.key}
        onDoubleClick={s.resetPanes}
      >
        <span />
      </button>
      <aside className={s.bookPaneCls} aria-label="Order book">
        {s.bookShow ? (
          <>
            <div className="bk-tabs">
              <div className="tabs" role="tablist" aria-label="Book">
                {(s.btabs || []).map((t, m) => (
                  <Fragment key={m}>
                    <button type="button" role="tab" className={t?.cls} aria-selected={t?.pressed} onClick={t?.pick}>
                      {t?.label}
                    </button>
                  </Fragment>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-icon sm pane-tools"
                aria-label="Collapse order book"
                onClick={s.collapseBook}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{
                    fill: 'none',
                    stroke: 'currentColor',
                  }}
                >
                  <path d="m14 6 6 6-6 6" />
                  <path d="M4 4v16" />
                </svg>
              </button>
            </div>
            <div className="bk-ctrl">
              <span className="vtag2">
                <img className="logo xxs" src={s.V?.logo} data-venue="1" alt="" />
                {s.V?.name}
              </span>
              <span className="bk-ctrl-r">
                <button
                  type="button"
                  className="ctrl-btn num"
                  aria-label="Price grouping, tap to change"
                  onClick={s.cycleTick}
                >
                  {s.tickText}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{
                      fill: 'none',
                      stroke: 'currentColor',
                    }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <button type="button" className="ctrl-btn" aria-label="Size unit, tap to change" onClick={s.toggleUnit}>
                  {s.unitLabel}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{
                      fill: 'none',
                      stroke: 'currentColor',
                    }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </span>
            </div>
            {s.showBookTab ? (
              <>
                <div className="book-head">
                  <span>Price</span>
                  <span>Size ({s.unitLabel})</span>
                  <span>Total ({s.unitLabel})</span>
                </div>
                {(s.asks || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="book-row ask num">
                      <div className="bar" style={u(`width: ${t?.depth ?? ''}%`)} />
                      <span className="down">{t?.price}</span>
                      <span>{t?.size}</span>
                      <span>{t?.total}</span>
                    </div>
                  </Fragment>
                ))}
                <div className="book-spread num">
                  <span>Spread</span>
                  <span>{s.spreadAbs}</span>
                  <span>{s.spreadPct}</span>
                </div>
                {(s.bids || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="book-row bid num">
                      <div className="bar" style={u(`width: ${t?.depth ?? ''}%`)} />
                      <span className="up">{t?.price}</span>
                      <span>{t?.size}</span>
                      <span>{t?.total}</span>
                    </div>
                  </Fragment>
                ))}
              </>
            ) : null}
            {s.showTradesTab ? (
              <>
                <div className="book-head">
                  <span>Price</span>
                  <span>Size ({s.unitLabel})</span>
                  <span>Time</span>
                </div>
                {(s.recentTrades || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="book-row num">
                      <span className={t?.cls}>{t?.price}</span>
                      <span>{t?.size}</span>
                      <span className="muted">{t?.time}</span>
                    </div>
                  </Fragment>
                ))}
              </>
            ) : null}
          </>
        ) : null}
        {s.bookRail ? (
          <>
            <div className="rail">
              <button type="button" className="btn btn-icon sm" aria-label="Show order book" onClick={s.expandBook}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{
                    fill: 'none',
                    stroke: 'currentColor',
                  }}
                >
                  <path d="m10 6-6 6 6 6" />
                  <path d="M20 4v16" />
                </svg>
              </button>
              <span className="rail-label">Order book</span>
            </div>
          </>
        ) : null}
      </aside>
      <button
        type="button"
        className={s.h2Cls}
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize order book and trade panel. Drag, or use arrow keys. Double-click to reset."
        onPointerDown={s.h2?.down}
        onPointerMove={s.h2?.move}
        onPointerUp={s.h2?.up}
        onPointerCancel={s.h2?.up}
        onKeyDown={s.h2?.key}
        onDoubleClick={s.resetPanes}
      >
        <span />
      </button>
      <aside className={s.tradePaneCls} aria-label="Place an order">
        {s.tradeShow ? (
          <>
            <span className="grab" aria-hidden="true" />
            <div className="sheet-head">
              <h2>
                <img className="logo xs" src={s.m?.logo} alt="" />
                <span>
                  {'Trade '}
                  {s.m?.sym}
                  {s.sfx}
                </span>
              </h2>
              <button type="button" className="btn btn-icon" aria-label="Close order form" onClick={s.closeAll}>
                <svg
                  width="20"
                  height="20"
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
            <div className="tp-row">
              {s.isPerps ? (
                <>
                  <button
                    type="button"
                    className="tp-btn mm-btn"
                    onClick={s.toggleMode}
                    aria-label={`Margin mode ${s.marginMode ?? ''}. Switch to ${s.mm?.other ?? ''}`}
                    title={`Switch to ${s.mm?.other ?? ''}`}
                  >
                    <span>{s.marginMode}</span>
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
                      <path d="M7 4 3 8l4 4" />
                      <path d="M3 8h13" />
                      <path d="m17 20 4-4-4-4" />
                      <path d="M21 16H8" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="tp-btn num"
                    aria-expanded={s.levOpenStr}
                    onClick={s.toggleLev}
                    aria-label={`Leverage ${s.lev ?? ''}x`}
                  >
                    <span>{s.lev}x</span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{
                        fill: 'none',
                        stroke: 'currentColor',
                      }}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </>
              ) : null}
              <button
                type="button"
                className="btn btn-icon sm pane-tools tp-collapse"
                aria-label="Collapse trade panel"
                onClick={s.collapseTrade}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{
                    fill: 'none',
                    stroke: 'currentColor',
                  }}
                >
                  <path d="m14 6 6 6-6 6" />
                  <path d="M4 4v16" />
                </svg>
              </button>
            </div>
            {s.levOpen ? (
              <>
                <div className="lev-pop">
                  <label className="field-label" htmlFor="lev">
                    <span>Leverage</span>
                    <span className="lev-val num">{s.lev}x</span>
                  </label>
                  <input
                    id="lev"
                    className="range"
                    type="range"
                    min="1"
                    max={s.m?.max}
                    step="1"
                    value={s.lev ?? ''}
                    onChange={s.onLev}
                    style={u(`--fill: ${s.levFill ?? ''}%`)}
                  />
                  <div className="range-scale num">
                    <span>1x</span>
                    <span>{s.m?.max}x</span>
                  </div>
                </div>
              </>
            ) : null}
            <div className="tabs tp-tabs" role="tablist" aria-label="Order type">
              {(s.otabs || []).map((t, m) => (
                <Fragment key={m}>
                  <button type="button" role="tab" className={t?.cls} aria-selected={t?.pressed} onClick={t?.pick}>
                    {t?.label}
                  </button>
                </Fragment>
              ))}
            </div>
            <div className="seg" role="group" aria-label="Direction">
              <button type="button" className={s.longCls} aria-pressed={s.isLongStr} onClick={s.pickLong}>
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
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
                {s.dirL?.buy}
              </button>
              <button type="button" className={s.shortCls} aria-pressed={s.isShortStr} onClick={s.pickShort}>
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
                  <path d="M7 7l10 10M17 9v8H9" />
                </svg>
                {s.dirL?.sell}
              </button>
            </div>
            <dl className="tp-lines num">
              <div>
                <dt>Available</dt>
                <dd>
                  {s.freeText}
                  {' USDC'}
                </dd>
              </div>
              <div>
                <dt>{s.posLbl}</dt>
                <dd>{s.posLine}</dd>
              </div>
            </dl>
            {s.isLimit ? (
              <>
                <div className="tp-input">
                  <label htmlFor="limit-price">Price</label>
                  <input id="limit-price" type="text" value={s.limit ?? ''} onChange={s.onLimit} />
                  <span>USD</span>
                </div>
              </>
            ) : null}
            <div className="tp-input">
              <label htmlFor="margin">Size</label>
              <input id="margin" type="text" value={s.size ?? ''} onChange={s.onSize} />
              <span>USDC</span>
            </div>
            <div className="tp-slider">
              <input
                className="range"
                type="range"
                min="0"
                max="100"
                step="1"
                value={s.sizePct ?? ''}
                onChange={s.onPct}
                aria-label="Size as a percent of available"
                style={u(`--fill: ${s.sizePct ?? ''}%`)}
              />
              <span className="pct-box num">{s.sizePct}%</span>
            </div>
            {s.isPerps ? (
              <>
                <label className="tp-check">
                  <input type="checkbox" checked={!!s.reduceOnly} onChange={s.toggleReduce} />
                  Reduce Only
                </label>
                <div className="tp-tph">
                  <label className="tp-check">
                    <input
                      type="checkbox"
                      checked={!!s.ordTp?.on}
                      disabled={!!s.ordTp?.disabled}
                      onChange={s.ordTp?.toggle}
                    />
                    Take Profit / Stop Loss
                  </label>
                  <button
                    type="button"
                    className="ib"
                    aria-label="Closes your position at market when the mark price reaches your take profit or stop loss. Gain and loss are measured on your margin. Use the unit menu to enter USDC instead."
                    data-tip="Closes your position at market when the mark price reaches your take profit or stop loss. Gain and loss are measured on your margin. Use the unit menu to enter USDC instead."
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{
                        fill: 'none',
                        stroke: 'currentColor',
                      }}
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v5M12 8h.01" />
                    </svg>
                  </button>
                </div>
                {s.ordTp?.on ? (
                  <>
                    <div className="tp-tpsl">
                      {(s.ordTp?.rows || []).map((t, m) => (
                        <Fragment key={m}>
                          <div className="tpf">
                            <input
                              id={t?.pxId}
                              type="text"
                              inputMode="decimal"
                              placeholder={t?.pxPh}
                              aria-label={t?.pxPh}
                              value={t?.px ?? ''}
                              onChange={t?.onPx}
                            />
                          </div>
                          <div className="tpf">
                            <input
                              id={t?.amtId}
                              type="text"
                              inputMode="decimal"
                              placeholder={t?.amtPh}
                              aria-label={t?.amtPh}
                              value={t?.amt ?? ''}
                              onChange={t?.onAmt}
                            />
                            <button
                              type="button"
                              className={t?.unitCls}
                              aria-haspopup="listbox"
                              aria-expanded={t?.openStr}
                              aria-label={t?.unitAria}
                              onClick={t?.toggle}
                            >
                              {t?.unitLabel}
                              <svg
                                className="dd-chev"
                                width="12"
                                height="12"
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
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </button>
                            {t != null && t.open ? (
                              <>
                                <button type="button" className="dd-scrim" aria-label="Close" onClick={t?.toggle} />
                                <div className="dd-menu" role="listbox">
                                  {(t?.opts || []).map((M, ke) => (
                                    <Fragment key={ke}>
                                      <button
                                        type="button"
                                        role="option"
                                        className={M?.cls}
                                        aria-selected={M?.sel}
                                        onClick={M?.pick}
                                      >
                                        <span>{M?.label}</span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                          </div>
                        </Fragment>
                      ))}
                      {s.ordTp?.hasErr ? (
                        <>
                          <p className="tp-err" role="alert">
                            {s.ordTp?.err}
                          </p>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
            <button type="button" className={`cta ${s.side ?? ''}`} disabled={!!s.ctaDisabled} onClick={s.placeOrder}>
              {s.ctaText}
            </button>
            <dl className="tp-details num">
              {s.isPerps ? (
                <>
                  <div>
                    <dt>Liquidation Price</dt>
                    <dd>{s.liqText}</dd>
                  </div>
                </>
              ) : null}
              <div>
                <dt>Order Value</dt>
                <dd>{s.posText}</dd>
              </div>
              {s.isPerps ? (
                <>
                  <div>
                    <dt>Margin Required</dt>
                    <dd>{s.marginReq}</dd>
                  </div>
                </>
              ) : null}
              {s.isSpot ? (
                <>
                  <div>
                    <dt>You Receive</dt>
                    <dd>{s.recvText}</dd>
                  </div>
                </>
              ) : null}
              <div>
                <dt>Fees</dt>
                <dd>{s.feeText}</dd>
              </div>
            </dl>
            <section className="vsel" aria-label="Venue">
              <button type="button" className="vsel-row" aria-expanded={s.q?.openStr} onClick={s.q?.toggle}>
                <span className="vs-l">Venue</span>
                <span className="vs-r">
                  <img className="logo xxs" src={s.q?.selLogo} data-venue="1" alt="" />
                  {s.q?.selName}
                  {s.q?.selIsBest ? (
                    <>
                      <span className="best-pill">Best</span>
                    </>
                  ) : null}
                  <small className="num">
                    {s.q?.count}
                    {' options'}
                  </small>
                  <svg
                    className="q-chev"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{
                      fill: 'none',
                      stroke: 'currentColor',
                    }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
              {s.q?.open ? (
                <>
                  <div className="vsel-list" role="listbox" aria-label="Venues ranked by cost for this order">
                    {(s.q?.all || []).map((t, m) => (
                      <Fragment key={m}>
                        <button
                          type="button"
                          role="option"
                          className={t?.cls}
                          aria-selected={t?.selected}
                          onClick={t?.pick}
                        >
                          <span className="vo-rank num">{t?.rank}</span>
                          <img className="logo xs" src={t?.logo} data-venue="1" alt="" />
                          <span className="vo-name">{t?.name}</span>
                          <span className="vo-r num">
                            <b>{t?.fill}</b>
                            <small className={t?.deltaCls}>{t?.delta}</small>
                          </span>
                          <span className="vo-check" aria-hidden="true">
                            {t != null && t.isSel ? (
                              <>
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="2.4"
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
                          </span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              ) : null}
            </section>
          </>
        ) : null}
        {s.tradeRail ? (
          <>
            <div className="rail">
              <button type="button" className="btn btn-icon sm" aria-label="Show trade panel" onClick={s.expandTrade}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{
                    fill: 'none',
                    stroke: 'currentColor',
                  }}
                >
                  <path d="m10 6-6 6 6 6" />
                  <path d="M20 4v16" />
                </svg>
              </button>
              <span className="rail-label">Trade</span>
            </div>
          </>
        ) : null}
      </aside>
      <button
        type="button"
        className={s.hvCls}
        role="separator"
        aria-orientation="horizontal"
        aria-label="Resize the activity panel. Drag, or use arrow keys. Double-click to reset."
        onPointerDown={s.hv?.down}
        onPointerMove={s.hv?.move}
        onPointerUp={s.hv?.up}
        onPointerCancel={s.hv?.up}
        onKeyDown={s.hv?.key}
        onDoubleClick={s.resetPanes}
      >
        <span />
      </button>
      <section className="dock" aria-label="Your activity">
        <div className="dock-head">
          <div className="tabs" role="tablist" aria-label="Your activity">
            {(s.ptabs || []).map((t, m) => (
              <Fragment key={m}>
                <button type="button" role="tab" className={t?.cls} aria-selected={t?.pressed} onClick={t?.pick}>
                  {t?.label}
                  <span className="count">{t?.count}</span>
                </button>
              </Fragment>
            ))}
            <span className="tab-sep" aria-hidden="true" />
            <button
              type="button"
              role="tab"
              className={s.socTab?.cls}
              aria-selected={s.socTab?.pressed}
              onClick={s.socTab?.pick}
            >
              <span className="st-live" aria-hidden="true" />
              Socials<span className={s.socTab?.fgCls}>{s.socTab?.fg}</span>
            </button>
          </div>
          <button type="button" className="btn btn-icon sm" aria-label={s.dockToggleLabel} onClick={s.toggleDock}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{
                fill: 'none',
                stroke: 'currentColor',
              }}
            >
              <path d={s.dockChevron} />
            </svg>
          </button>
        </div>
        <div className="dock-body">
          {s.tabSoc ? (
            <>
              <div className="soc-wrap soc-dock">
                <div className="soc">
                  <div className="soc-side">
                    <section className="fg" aria-label={`Fear and greed for ${s.m?.sym ?? ''}`}>
                      <div className="fg-top">
                        <span>
                          {'Fear & Greed, '}
                          {s.m?.sym}
                        </span>
                        <small>
                          {'Updated '}
                          {s.soc?.updated}
                        </small>
                      </div>
                      <div className="fg-main">
                        <b className="num">{s.soc?.fg?.score}</b>
                        <span className={s.soc?.fg?.cls}>{s.soc?.fg?.label}</span>
                      </div>
                      <div className="fg-meter" aria-hidden="true">
                        <i className="z1" />
                        <i className="z2" />
                        <i className="z3" />
                        <i className="z4" />
                        <i className="z5" />
                        <span className="fg-mark" style={u(`left: ${s.soc?.fg?.pos ?? ''}%`)} />
                      </div>
                      <div className="fg-scale">
                        <span>Extreme fear</span>
                        <span>Neutral</span>
                        <span>Extreme greed</span>
                      </div>
                      <p className="fg-line num">
                        {'Yesterday '}
                        {s.soc?.fg?.yday}
                        {', last week '}
                        {s.soc?.fg?.week}
                      </p>
                      <div className="fg-comps">
                        {(s.soc?.fg?.comps || []).map((t, m) => (
                          <Fragment key={m}>
                            <div className="fg-comp">
                              <span>{t?.k}</span>
                              <span className="fg-bar">
                                <i style={u(`width: ${t?.v ?? ''}%`)} />
                              </span>
                              <b className="num">{t?.v}</b>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </section>
                    <section className="soc-pulse" aria-label="Social activity">
                      <div>
                        <span>Mentions, 24h</span>
                        <b className="num">{s.soc?.mentions}</b>
                        <small className={`${s.soc?.mentionsCls ?? ''} num`}>{s.soc?.mentionsChg}</small>
                      </div>
                      <div>
                        <span>Bullish posts</span>
                        <b className="num">{s.soc?.bull}%</b>
                        <span className="soc-split">
                          <i style={u(`width: ${s.soc?.bull ?? ''}%`)} />
                        </span>
                      </div>
                    </section>
                  </div>
                  <div className="soc-main">
                    <div className="soc-col">
                      <h4>What People Are Saying</h4>
                      <div className="soc-list">
                        {(s.soc?.posts || []).map((t, m) => (
                          <Fragment key={m}>
                            <button type="button" className="post" onClick={t?.open}>
                              <img className="post-av" src={t?.avatar} alt="" />
                              <span className="post-body">
                                <span className="post-meta">
                                  <b>{t?.name}</b>
                                  <span>{t?.handle}</span>
                                  <span className="post-plat">{t?.platform}</span>
                                  <span>{t?.ago}</span>
                                </span>
                                <span className="post-text">{t?.text}</span>
                                <span className="post-foot num">
                                  <span className={t?.tagCls}>{t?.tag}</span>
                                  <span className="pf-stat">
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
                                      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                                    </svg>
                                    {t?.likes}
                                  </span>
                                  <span className="pf-stat">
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
                                      <path d="M4 5h16v11H9l-5 4z" />
                                    </svg>
                                    {t?.replies}
                                  </span>
                                </span>
                              </span>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="soc-col">
                      <h4>News</h4>
                      <div className="soc-list">
                        {(s.soc?.news || []).map((t, m) => (
                          <Fragment key={m}>
                            <button type="button" className="news" onClick={t?.open}>
                              <span className="news-meta">
                                <span className="news-logos">
                                  {(t?.logos || []).map((M, ke) => (
                                    <Fragment key={ke}>
                                      <img className="logo" src={M} alt="" />
                                    </Fragment>
                                  ))}
                                </span>
                                <span>
                                  {t?.date}
                                  {' · '}
                                  {t?.source}
                                </span>
                              </span>
                              <span className="news-title">{t?.title}</span>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : null}
          {s.tabPos ? (
            <>
              {s.hasPositions ? (
                <>
                  <div className="dt dt-pos num" role="table" aria-label="Open positions">
                    <div className="dt-row dt-head" role="row">
                      <div role="columnheader">Market</div>
                      <div role="columnheader">Side</div>
                      <div role="columnheader">Venue</div>
                      <div role="columnheader">Size</div>
                      <div role="columnheader">Value</div>
                      <div role="columnheader">Entry Price</div>
                      <div role="columnheader">Mark Price</div>
                      <div role="columnheader">Liq. Price</div>
                      <div role="columnheader">Margin</div>
                      <div role="columnheader">PnL (ROE)</div>
                      <div role="columnheader">
                        <span className="sr">Actions</span>
                      </div>
                    </div>
                    {(s.positions || []).map((t, m) => (
                      <Fragment key={m}>
                        <div className="dt-row" role="row">
                          <div role="cell">
                            <div className="mcell">
                              <img className="logo sm" src={t?.logo} alt="" />
                              <div>
                                <b>
                                  {t?.sym}-PERP
                                  <span className="lev">{t?.levText}</span>
                                </b>
                              </div>
                            </div>
                          </div>
                          <div role="cell">
                            <span className={`dir ${t?.sideCls ?? ''}`}>
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                style={{
                                  fill: 'none',
                                  stroke: 'currentColor',
                                }}
                              >
                                <path d={t?.dirPath} />
                              </svg>
                              {t?.sideLabel}
                            </span>
                          </div>
                          <div role="cell">
                            <span className="vcell">
                              <img className="logo xxs" src={t?.venueLogo} data-venue="1" alt="" />
                              {t?.venueName}
                            </span>
                          </div>
                          <div role="cell">{t?.sizeText}</div>
                          <div role="cell">{t?.valueText}</div>
                          <div role="cell">{t?.entryText}</div>
                          <div role="cell">{t?.markText}</div>
                          <div role="cell">{t?.liqText}</div>
                          <div role="cell">{t?.marginText}</div>
                          <div role="cell">
                            <div className="pnl">
                              <b className={t?.pnlCls}>{t?.pnlText}</b>
                              <small className={t?.pnlCls}>{t?.roeText}</small>
                            </div>
                          </div>
                          <div role="cell">
                            <span className="row-actions">
                              <button
                                type="button"
                                className="mini mini-ic"
                                aria-label={`Share ${t?.sym ?? ''}-PERP position`}
                                onClick={t?.share}
                              >
                                <svg
                                  width="15"
                                  height="15"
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
                                  <path d="M12 15V3" />
                                  <path d="m7 8 5-5 5 5" />
                                  <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
                                </svg>
                              </button>
                              <button type="button" className="mini" onClick={t?.tpsl}>
                                {t?.tpslLabel}
                              </button>
                              <button type="button" className="mini" onClick={t?.close}>
                                Close
                              </button>
                            </span>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </>
              ) : null}
              {s.noPositions ? (
                <>
                  <div className="dock-empty">
                    <b>No open positions</b>
                    <span>Positions you open on this account show up here.</span>
                  </div>
                </>
              ) : null}
            </>
          ) : null}
          {s.tabHold ? (
            <>
              {s.hasHold ? (
                <>
                  <div className="dt dt-hold num" role="table" aria-label="Holdings">
                    <div className="dt-row dt-head" role="row">
                      <div role="columnheader">Asset</div>
                      <div role="columnheader">Amount</div>
                      <div role="columnheader">Avg Cost (USD)</div>
                      <div role="columnheader">Price (USD)</div>
                      <div role="columnheader">Value (USD)</div>
                      <div role="columnheader">Unrealized PnL (USD)</div>
                      <div role="columnheader">
                        <span className="sr">Actions</span>
                      </div>
                    </div>
                    {(s.holdings || []).map((t, m) => (
                      <Fragment key={m}>
                        <div className="dt-row" role="row">
                          <div role="cell">
                            <div className="mcell">
                              <img className="logo sm" src={t?.logo} alt="" />
                              <div>
                                <b>{t?.sym}</b>
                                <small>{t?.name}</small>
                              </div>
                            </div>
                          </div>
                          <div role="cell">{t?.qtyN}</div>
                          <div role="cell">{t?.avgN}</div>
                          <div role="cell">{t?.pxN}</div>
                          <div role="cell">{t?.valN}</div>
                          <div role="cell">
                            <div className="pnl">
                              <b className={t?.pnlCls}>{t?.pnlN}</b>
                              <small className={t?.pnlCls}>{t?.pctText}</small>
                            </div>
                          </div>
                          <div role="cell">
                            <span className="row-actions">
                              <button type="button" className="mini" onClick={t?.buy}>
                                Buy
                              </button>
                              <button type="button" className="mini" onClick={t?.sell}>
                                Sell
                              </button>
                            </span>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </>
              ) : null}
              {s.noHold ? (
                <>
                  <div className="dock-empty">
                    <b>No holdings yet</b>
                    <span>Assets you buy in Spot show up here.</span>
                  </div>
                </>
              ) : null}
            </>
          ) : null}
          {s.tabOrd ? (
            <>
              {s.hasOrders ? (
                <>
                  <div className="dt dt-ord num" role="table" aria-label="Open orders">
                    <div className="dt-row dt-head" role="row">
                      <div role="columnheader">Market</div>
                      <div role="columnheader">Side</div>
                      <div role="columnheader">Venue</div>
                      <div role="columnheader">Type</div>
                      <div role="columnheader">Price</div>
                      <div role="columnheader">Amount</div>
                      <div role="columnheader">Value</div>
                      <div role="columnheader">Filled</div>
                      <div role="columnheader">Placed</div>
                      <div role="columnheader">
                        <span className="sr">Actions</span>
                      </div>
                    </div>
                    {(s.orders || []).map((t, m) => (
                      <Fragment key={m}>
                        <div className="dt-row" role="row">
                          <div role="cell">
                            <div className="mcell">
                              <img className="logo sm" src={t?.logo} alt="" />
                              <div>
                                <b>
                                  {t?.sym}
                                  {s.sfx}
                                </b>
                              </div>
                            </div>
                          </div>
                          <div role="cell">
                            <span className={`dir ${t?.sideCls ?? ''}`}>
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                style={{
                                  fill: 'none',
                                  stroke: 'currentColor',
                                }}
                              >
                                <path d={t?.dirPath} />
                              </svg>
                              {t?.sideLabel}
                            </span>
                          </div>
                          <div role="cell">
                            <span className="vcell">
                              <img className="logo xxs" src={t?.venueLogo} data-venue="1" alt="" />
                              {t?.venueName}
                            </span>
                          </div>
                          <div role="cell">{t?.type}</div>
                          <div role="cell">{t?.priceText}</div>
                          <div role="cell">{t?.amountText}</div>
                          <div role="cell">{t?.valueText}</div>
                          <div role="cell">
                            <span className="fillbar">
                              {t?.filledText}
                              <i>
                                <span style={u(`width: ${t?.filled ?? ''}%`)} />
                              </i>
                            </span>
                          </div>
                          <div role="cell">{t?.placed}</div>
                          <div role="cell">
                            <span className="row-actions">
                              <button
                                type="button"
                                className="mini mini-ic"
                                aria-label={`Share ${t?.sym ?? ''}${s.sfx ?? ''} order`}
                                onClick={t?.share}
                              >
                                <svg
                                  width="15"
                                  height="15"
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
                                  <path d="M12 15V3" />
                                  <path d="m7 8 5-5 5 5" />
                                  <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
                                </svg>
                              </button>
                              <button type="button" className="mini" onClick={t?.cancel}>
                                Cancel
                              </button>
                            </span>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </>
              ) : null}
              {s.noOrders ? (
                <>
                  <div className="dock-empty">
                    <b>No open orders</b>
                    <span>Limit orders waiting to fill show up here.</span>
                  </div>
                </>
              ) : null}
            </>
          ) : null}
          {s.tabHist ? (
            <>
              <div className="dt dt-hist num" role="table" aria-label="Trade history">
                <div className="dt-row dt-head" role="row">
                  <div role="columnheader">Time</div>
                  <div role="columnheader">Market</div>
                  <div role="columnheader">Venue</div>
                  <div role="columnheader">Action</div>
                  <div role="columnheader">Price</div>
                  <div role="columnheader">Amount</div>
                  <div role="columnheader">Fee</div>
                  <div role="columnheader">Realized PnL</div>
                  <div role="columnheader">
                    <span className="sr">Share</span>
                  </div>
                </div>
                {(s.history || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="dt-row" role="row">
                      <div role="cell">{t?.time}</div>
                      <div role="cell">
                        <div className="mcell">
                          <img className="logo xs" src={t?.logo} alt="" />
                          <b>
                            {t?.sym}
                            {s.sfx}
                          </b>
                        </div>
                      </div>
                      <div role="cell">
                        <span className="vcell">
                          <img className="logo xxs" src={t?.venueLogo} data-venue="1" alt="" />
                          {t?.venueName}
                        </span>
                      </div>
                      <div role="cell">
                        <span className={`side ${t?.sideCls ?? ''}`}>{t?.action}</span>
                      </div>
                      <div role="cell">{t?.priceText}</div>
                      <div role="cell">{t?.amountText}</div>
                      <div role="cell">{t?.feeText}</div>
                      <div role="cell" className={t?.pnlCls}>
                        {t?.pnlText}
                      </div>
                      <div role="cell">
                        <button type="button" className="mini mini-ic" aria-label="Share this trade" onClick={t?.share}>
                          <svg
                            width="15"
                            height="15"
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
                            <path d="M12 15V3" />
                            <path d="m7 8 5-5 5 5" />
                            <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
          {s.tabBal ? (
            <>
              <div className="dt dt-bal num" role="table" aria-label="Balances">
                <div className="dt-row dt-head" role="row">
                  <div role="columnheader">Asset</div>
                  <div role="columnheader">Amount</div>
                  <div role="columnheader">Value (USD)</div>
                  <div role="columnheader">Available</div>
                  <div role="columnheader">In Margin (USD)</div>
                  <div role="columnheader">Unrealized PnL (USD)</div>
                </div>
                {(s.balances || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="dt-row" role="row">
                      <div role="cell">
                        <span className="bl-a">
                          <img className="logo xs" src={t?.logo} alt="" />
                          <b>{t?.asset}</b>
                        </span>
                      </div>
                      <div role="cell">{t?.amount}</div>
                      <div role="cell">{t?.value}</div>
                      <div role="cell">{t?.avail}</div>
                      <div role="cell">{t?.used}</div>
                      <div role="cell" className={t?.upnlCls}>
                        {t?.upnl}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
          {s.tabFund ? (
            <>
              <div className="dt dt-fund num" role="table" aria-label="Funding history">
                <div className="dt-row dt-head" role="row">
                  <div role="columnheader">Time</div>
                  <div role="columnheader">Market</div>
                  <div role="columnheader">Venue</div>
                  <div role="columnheader">Position</div>
                  <div role="columnheader">Rate, 1h</div>
                  <div role="columnheader">Payment</div>
                </div>
                {(s.fundHist || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="dt-row" role="row">
                      <div role="cell">{t?.time}</div>
                      <div role="cell">
                        <div className="mcell">
                          <img className="logo xs" src={t?.logo} alt="" />
                          <b>{t?.sym}-PERP</b>
                        </div>
                      </div>
                      <div role="cell">
                        <span className="vcell">
                          <img className="logo xxs" src={t?.venueLogo} data-venue="1" alt="" />
                          {t?.venueName}
                        </span>
                      </div>
                      <div role="cell">
                        <span className={`side ${t?.sideCls ?? ''}`}>{t?.sideLabel}</span> {t?.size}
                      </div>
                      <div role="cell">{t?.rate}</div>
                      <div role="cell" className={t?.payCls}>
                        {t?.pay}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
          {s.tabOhist ? (
            <>
              <div className="dt dt-oh num" role="table" aria-label="Order history">
                <div className="dt-row dt-head" role="row">
                  <div role="columnheader">Time</div>
                  <div role="columnheader">Market</div>
                  <div role="columnheader">Venue</div>
                  <div role="columnheader">Type</div>
                  <div role="columnheader">Side</div>
                  <div role="columnheader">Price</div>
                  <div role="columnheader">Amount</div>
                  <div role="columnheader">Filled</div>
                  <div role="columnheader">Status</div>
                </div>
                {(s.orderHist || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="dt-row" role="row">
                      <div role="cell">{t?.time}</div>
                      <div role="cell">
                        <div className="mcell">
                          <img className="logo xs" src={t?.logo} alt="" />
                          <b>
                            {t?.sym}
                            {s.sfx}
                          </b>
                        </div>
                      </div>
                      <div role="cell">
                        <span className="vcell">
                          <img className="logo xxs" src={t?.venueLogo} data-venue="1" alt="" />
                          {t?.venueName}
                        </span>
                      </div>
                      <div role="cell">{t?.type}</div>
                      <div role="cell">
                        <span className={`side ${t?.sideCls ?? ''}`}>{t?.sideLabel}</span>
                      </div>
                      <div role="cell">{t?.price}</div>
                      <div role="cell">{t?.amount}</div>
                      <div role="cell">{t?.filled}</div>
                      <div role="cell">
                        <span className={t?.statusCls}>{t?.status}</span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
          {s.pager?.show ? (
            <>
              {s.pager?.empty ? (
                <>
                  <div className="dock-empty">
                    <b>{s.pager?.emptyText}</b>
                    <span>Turn off the market filter to see everything.</span>
                  </div>
                </>
              ) : null}
              <div className="pager num">
                <div className="pg-left">
                  <label className="pg-filter">
                    <input type="checkbox" checked={!!s.pager?.mktOn} onChange={s.pager?.toggleMkt} />
                    {s.pager?.mktLabel}
                  </label>
                  <span className="pg-count">{s.pager?.label}</span>
                </div>
                <nav className="pg-nav" aria-label="Pages">
                  <button
                    type="button"
                    className="pg-arrow"
                    aria-label="Previous page"
                    disabled={!!s.pager?.prevDis}
                    onClick={s.pager?.prev}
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
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  {(s.pager?.pages || []).map((t, m) => (
                    <Fragment key={m}>
                      {t != null && t.isGap ? (
                        <>
                          <span className="pg-gap" aria-hidden="true">
                            ...
                          </span>
                        </>
                      ) : null}
                      {t != null && t.isNum ? (
                        <>
                          <button
                            type="button"
                            className={t?.cls}
                            aria-current={t?.cur}
                            aria-label={`Page ${t?.label ?? ''}`}
                            onClick={t?.pick}
                          >
                            {t?.label}
                          </button>
                        </>
                      ) : null}
                    </Fragment>
                  ))}
                  <button
                    type="button"
                    className="pg-arrow"
                    aria-label="Next page"
                    disabled={!!s.pager?.nextDis}
                    onClick={s.pager?.next}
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </nav>
                <div className="pg-size">
                  <span>Rows</span>
                  <div className="seg-sm" role="group" aria-label="Rows per page">
                    {(s.pager?.sizes || []).map((t, m) => (
                      <Fragment key={m}>
                        <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                          {t?.label}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </section>
    </main>
  )
}
