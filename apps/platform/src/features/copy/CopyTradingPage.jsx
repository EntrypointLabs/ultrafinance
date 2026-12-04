import { Fragment } from 'react'
import { styleFromCss as u } from '../../lib/styleFromCss'

export function CopyTradingPage({ view: s }) {
  return (
    <section className="page page-copy" aria-label="Copy">
      <div className="page-inner cp">
        {s.cp?.show ? (
          <>
            <div className="cpm hm">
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
                    <b className={s.cp?.m?.pnlCls}>{s.cp?.m?.pnl}</b>
                    {' from copying, '}
                    {s.cp?.m?.nTxt}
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
                        <path d="M12 5v14M6 13l6 6 6-6" />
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
                        <path d="M12 19V5M6 11l6-6 6 6" />
                      </svg>
                      Withdraw
                    </button>
                  </div>
                </div>
              </div>
              <div className="hm-band" role="tablist" aria-label="Copy">
                {(s.cp?.tabs || []).map((t, m) => (
                  <Fragment key={m}>
                    <button type="button" role="tab" className={t?.hcls} aria-selected={t?.pressed} onClick={t?.pick}>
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
                          <path d={t?.ic} />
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
                      placeholder="Search traders"
                      aria-label="Search traders"
                      enterKeyHint="search"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck="false"
                      value={s.cp?.q ?? ''}
                      onChange={s.cp?.onQ}
                    />
                  </label>
                  <div className="hm-sortwrap">
                    <button
                      type="button"
                      className="hm-sort"
                      aria-haspopup="listbox"
                      aria-expanded={s.cp?.m?.sortOpenStr}
                      aria-label={`Sort by ${s.cp?.m?.sortLabel ?? ''}`}
                      onClick={s.cp?.m?.toggleSort}
                    >
                      <span>{s.cp?.m?.sortLabel}</span>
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
                        <path d={s.cp?.m?.sortIcon} />
                      </svg>
                    </button>
                    {s.cp?.m?.sortOpen ? (
                      <>
                        <button
                          type="button"
                          className="hm-scrim"
                          aria-label="Close sort options"
                          onClick={s.cp?.m?.toggleSort}
                        />
                        <div className="hm-menu" role="listbox" aria-label="Sort traders">
                          {(s.cp?.m?.sortGroups || []).map((t, m) => (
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
                </div>
              </div>
              <div className="hm-sheet">
                <span className="hm-grab" aria-hidden="true" />
                <section className="hm-markets" aria-label="Traders">
                  <div className="pills hm-pills" role="group" aria-label="Filter traders">
                    {(s.cp?.m?.cats || []).map((t, m) => (
                      <Fragment key={m}>
                        <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                          {t?.label}
                          <span className="pill-count">{t?.count}</span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <div className="hm-list pc-list">
                    {(s.cp?.rows || []).map((t, m) => (
                      <Fragment key={m}>
                        <button type="button" className="hm-row" onClick={t?.toggle}>
                          <span className="av">
                            <img className="logo cpm-av" src={t?.av} alt="" />
                            <span className="av-badges">
                              {(t?.vlogos || []).map((M, ke) => (
                                <Fragment key={ke}>
                                  <img
                                    className="av-badge"
                                    src={M?.logo}
                                    data-venue="1"
                                    alt={M?.name}
                                    title={M?.name}
                                  />
                                </Fragment>
                              ))}
                            </span>
                          </span>
                          <span className="hm-id">
                            <b className="hm-t2">
                              <span className="hm-tk">{t?.name}</span>
                              <span className="lev">{t?.lev}</span>
                            </b>
                            <small className="num">
                              <span className="hm-vol">{t?.mSub}</span>
                            </small>
                          </span>
                          <span className="hm-px num">
                            <b>
                              {t?.mWhole}
                              <span className="hm-dim">{t?.mCents}</span>
                            </b>
                            <small className={t?.mDir}>{t?.mChg}</small>
                          </span>
                        </button>
                      </Fragment>
                    ))}
                    {s.cp?.empty ? (
                      <>
                        <div className="dock-empty">
                          <b>{s.cp?.emptyText}</b>
                          <span>{s.cp?.m?.emptySub}</span>
                        </div>
                      </>
                    ) : null}
                  </div>
                </section>
              </div>
            </div>
          </>
        ) : null}
        <header className="page-head wh cp-head2">
          <div>
            <h1 className="h-i">
              Copy
              <button
                type="button"
                className="ib"
                aria-label="Mirror the trades of top traders on the same venue they trade. Watch anyone first, copy when you are ready, and stop whenever you like."
                data-tip="Mirror the trades of top traders on the same venue they trade. Watch anyone first, copy when you are ready, and stop whenever you like."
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
            </h1>
          </div>
        </header>
        <div className="cp-bar">
          <div className="ttg cp-tabs" role="tablist" aria-label="Copy trading">
            {(s.cp?.tabs || []).map((t, m) => (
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
                  <em className="cp-cnt num">{t?.count}</em>
                </button>
              </Fragment>
            ))}
          </div>
          <label className="search cp-search">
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
              placeholder="Search traders"
              aria-label="Search traders"
              enterKeyHint="search"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck="false"
              value={s.cp?.q ?? ''}
              onChange={s.cp?.onQ}
            />
          </label>
        </div>
        <div className="cp-t num" role="table" aria-label="Traders">
          <div className="cp-row cp-head" role="row">
            <div role="columnheader">Trader</div>
            {(s.cp?.heads || []).map((t, m) => (
              <Fragment key={m}>
                <div role="columnheader">
                  <button type="button" className={t?.cls} onClick={t?.pick}>
                    {t?.label}
                    <i className="cp-arr" aria-hidden="true">
                      {t?.arrow}
                    </i>
                  </button>
                </div>
              </Fragment>
            ))}
            <div role="columnheader" />
            <div role="columnheader" />
          </div>
          {(s.cp?.rows || []).map((t, m) => {
            return (
              <Fragment key={m}>
                <div className={`wt-group cp-g ${t?.groupCls ?? ''}`} role="rowgroup">
                  <div className="cp-row" role="row">
                    <div role="cell">
                      <button type="button" className="wasset" aria-expanded={t?.isOpen} onClick={t?.toggle}>
                        <svg
                          className="wchev"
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
                          <path d="m9 6 6 6-6 6" />
                        </svg>
                        <img className={`cp-av ${t?.ring ?? ''}`} src={t?.av} alt="" width="36" height="36" />
                        <span className="wname">
                          <b>{t?.name}</b>
                          <small>
                            {t?.tag}
                            {t != null && t.hasSt ? (
                              <>
                                <em className={t?.stCls}>{t?.status}</em>
                              </>
                            ) : null}
                          </small>
                        </span>
                      </button>
                    </div>
                    <div role="cell" className={t?.c1Cls}>
                      {t?.c1}
                    </div>
                    <div role="cell" className={`cp-c2 ${t?.c2Cls ?? ''}`}>
                      {t?.c2}
                      <small className="cp-msub">{t?.c3}</small>
                    </div>
                    <div role="cell" className={t?.c3Cls}>
                      {t?.c3}
                    </div>
                    <div role="cell" className={t?.c4Cls}>
                      {t?.c4}
                    </div>
                    <div role="cell">
                      <svg className="spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
                        <path
                          d={t?.spark}
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                          vectorEffect="non-scaling-stroke"
                          style={u(`fill: none; stroke: ${t?.sparkColor ?? ''}`)}
                        />
                      </svg>
                    </div>
                    <div role="cell" className="cp-act">
                      {t != null && t.showEye ? (
                        <>
                          <button
                            type="button"
                            className={`mini mini-ic cp-eye ${t?.eyeOn ?? ''}`}
                            aria-pressed={t?.eyePressed}
                            aria-label={t?.eyeLabel}
                            title={t?.eyeLabel}
                            onClick={t?.eyeToggle}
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
                              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                            </svg>
                          </button>
                        </>
                      ) : null}
                      <button type="button" className="mini" onClick={t?.mainAct}>
                        {t?.mainLabel}
                      </button>
                    </div>
                  </div>
                  {t != null && t.isOpen ? (
                    <>
                      <div className={`cp-detail ${t?.d?.sheetCls ?? ''}`}>
                        <div className="cp-mnav">
                          <button type="button" className="cp-mback" aria-label="Back" onClick={t?.toggle}>
                            <svg
                              width="22"
                              height="22"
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
                          <span className="cp-mgap" />
                          <button type="button" className="cp-mic" aria-label="Share this trader" onClick={t?.d?.share}>
                            <svg
                              width="20"
                              height="20"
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
                              <path d="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5" />
                            </svg>
                          </button>
                          {t?.d?.showWatch ? (
                            <>
                              <button
                                type="button"
                                className={`cp-mic ${t?.d?.watchOn ?? ''}`}
                                aria-pressed={t?.d?.watchPressed}
                                aria-label={t?.d?.watchLabel}
                                onClick={t?.d?.watchToggle}
                              >
                                <svg
                                  width="20"
                                  height="20"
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
                                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                                </svg>
                              </button>
                            </>
                          ) : null}
                        </div>
                        <div className="cpd">
                          <div className="cpd-head">
                            <span className="cpd-pill">
                              <img className={`cp-av ${t?.ring ?? ''}`} src={t?.av} alt="" width="30" height="30" />
                              <b>{t?.name}</b>
                            </span>
                            <span className="cpd-venue">
                              <img className="logo xxs" src={t?.d?.v0logo} data-venue="1" alt="" />
                              <span>{t?.d?.v0name}</span>
                              {t?.d?.vMore ? (
                                <>
                                  <em>{t?.d?.vMoreTxt}</em>
                                </>
                              ) : null}
                            </span>
                          </div>
                          <p className="cpd-eq num">
                            <span className="hm-cur">$</span>
                            {t?.d?.eqWhole}
                            <span className="hm-cents">.{t?.d?.eqCents}</span>
                          </p>
                          <p className="cpd-chg num">
                            <span className={t?.d?.chgCls}>{t?.d?.chgTxt}</span>
                            {' in the past '}
                            {t?.d?.rangeTxt}
                          </p>
                          <div className="cpd-tabs" role="tablist" aria-label="View">
                            {(t?.d?.mViews || []).map((y, ca) => (
                              <Fragment key={ca}>
                                <button
                                  type="button"
                                  role="tab"
                                  className={y?.cls}
                                  aria-selected={y?.pressed}
                                  onClick={y?.pick}
                                >
                                  {y?.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                          <div className="cpd-bar">
                            {t?.d?.mPerf ? (
                              <>
                                <div className="cpd-rng" role="tablist" aria-label="Range">
                                  {(t?.d?.ranges || []).map((y, ca) => (
                                    <Fragment key={ca}>
                                      <button
                                        type="button"
                                        role="tab"
                                        className={y?.cls}
                                        aria-selected={y?.pressed}
                                        onClick={y?.pick}
                                      >
                                        {y?.label}
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                                <span className="cpd-cap">Return (%)</span>
                              </>
                            ) : null}
                            {t?.d?.mCal ? (
                              <>
                                <div className="cpd-mnav">
                                  <button
                                    type="button"
                                    aria-label="Previous month"
                                    disabled={!!t?.d?.cal?.prevDis}
                                    onClick={t?.d?.cal?.prev}
                                  >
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
                                      <path d="m15 6-6 6 6 6" />
                                    </svg>
                                  </button>
                                  <b>{t?.d?.cal?.title}</b>
                                  <button
                                    type="button"
                                    aria-label="Next month"
                                    disabled={!!t?.d?.cal?.nextDis}
                                    onClick={t?.d?.cal?.next}
                                  >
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
                                      <path d="m9 6 6 6-6 6" />
                                    </svg>
                                  </button>
                                </div>
                                <div className="cpd-mval" aria-live="polite">
                                  <small>{t?.d?.cal?.selK}</small>
                                  <b className={`num ${t?.d?.cal?.selCls ?? ''}`}>{t?.d?.cal?.selV}</b>
                                </div>
                              </>
                            ) : null}
                          </div>
                          <div className="cpd-slot">
                            {t?.d?.mPerf ? (
                              <>
                                <div className="cpd-chart">
                                  {t?.d?.chart?.has ? (
                                    <>
                                      <div className={t?.d?.chart?.cls}>
                                        <div className="cp-plot">
                                          <svg
                                            className="cp-asv"
                                            viewBox="0 0 1000 200"
                                            preserveAspectRatio="none"
                                            aria-hidden="true"
                                          >
                                            <path className="cp-area" d={t?.d?.chart?.area} />
                                          </svg>
                                          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                                            <path
                                              className="cp-zero"
                                              d={t?.d?.chart?.zero}
                                              vectorEffect="non-scaling-stroke"
                                            />
                                            <path
                                              className="cp-line"
                                              d={t?.d?.chart?.line}
                                              vectorEffect="non-scaling-stroke"
                                            />
                                          </svg>
                                          <i className="cp-end" style={u(`top: ${t?.d?.chart?.ey ?? ''}%`)} />
                                          {t?.d?.chart?.hov ? (
                                            <>
                                              <i className="cp-vl" style={u(`left: ${t?.d?.chart?.hx ?? ''}%`)} />
                                              <i
                                                className="cp-dot"
                                                style={u(
                                                  `left: ${t?.d?.chart?.hx ?? ''}%; top: ${t?.d?.chart?.hy ?? ''}%`,
                                                )}
                                              />
                                              <div
                                                className={`cp-tip ${t?.d?.chart?.side ?? ''}`}
                                                style={u(`left: ${t?.d?.chart?.hx ?? ''}%`)}
                                              >
                                                <span>{t?.d?.chart?.tipDate}</span>
                                                <b className={t?.d?.chart?.tipCls}>{t?.d?.chart?.tipVal}</b>
                                              </div>
                                            </>
                                          ) : null}
                                          <div
                                            className="cp-hit"
                                            onPointerMove={t?.d?.chart?.move}
                                            onPointerDown={t?.d?.chart?.move}
                                            onPointerLeave={t?.d?.chart?.leave}
                                          />
                                        </div>
                                        <div className="cp-x num">
                                          <span>{t?.d?.chart?.x0}</span>
                                          <span>{t?.d?.chart?.x1}</span>
                                        </div>
                                      </div>
                                    </>
                                  ) : null}
                                </div>
                              </>
                            ) : null}
                            {t?.d?.mCal ? (
                              <>
                                <div className="cpc" role="group" aria-label={t?.d?.cal?.title}>
                                  <div className="cpc-h" aria-hidden="true">
                                    <span>M</span>
                                    <span>T</span>
                                    <span>W</span>
                                    <span>T</span>
                                    <span>F</span>
                                    <span>S</span>
                                    <span>S</span>
                                  </div>
                                  <div className="cpc-g">
                                    {(t?.d?.cal?.mDays || []).map((y, ca) => (
                                      <Fragment key={ca}>
                                        <button
                                          type="button"
                                          className={y?.cls}
                                          aria-label={y?.aria}
                                          aria-pressed={y?.pressed}
                                          aria-hidden={y?.hid}
                                          tabIndex={y?.tab}
                                          disabled={!!(y != null && y.dis)}
                                          onClick={y?.pick}
                                        >
                                          {y?.n}
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                </div>
                              </>
                            ) : null}
                          </div>
                          {t?.d?.form?.isFollow ? (
                            <>
                              <div className="cpd-yh">
                                <div className="cpd-yl">
                                  <h3 className="cpd-h">
                                    Your Copy
                                    <span className="lev">{t?.d?.mine?.badge}</span>
                                  </h3>
                                  <small className="num">{t?.d?.mine?.sub}</small>
                                </div>
                                <div className="cpd-yr num">
                                  <b className={t?.d?.mine?.pnlCls}>{t?.d?.mine?.usd}</b>
                                  <small className={t?.d?.mine?.retCls}>{t?.d?.mine?.ret}</small>
                                </div>
                              </div>
                              <div className="pc-list cpd-pos cpd-mypos">
                                {(t?.d?.myPos || []).map((y, ca) => (
                                  <Fragment key={ca}>
                                    <button type="button" className="hm-row" aria-haspopup="dialog" onClick={y?.open}>
                                      <span className="av">
                                        <img className="logo" src={y?.logo} alt="" />
                                        <img className="av-badge" src={y?.vLogo} data-venue="1" alt="" />
                                      </span>
                                      <span className="hm-id">
                                        <b className="hm-t2">
                                          <span className="hm-tk">{y?.sym}-PERP</span>
                                          <span className="lev">{y?.slev}</span>
                                        </b>
                                        <small>
                                          <span className={`dir ${y?.sSideCls ?? ''}`}>{y?.side}</span>
                                        </small>
                                      </span>
                                      <span className="hm-px num">
                                        <b className={y?.sPnlCls}>{y?.sPnl}</b>
                                        <small className={y?.sPnlCls}>{y?.sRet}</small>
                                      </span>
                                    </button>
                                  </Fragment>
                                ))}
                                {t?.d?.noMyPos ? (
                                  <>
                                    <p className="cpd-none">{t?.d?.myEmpty}</p>
                                  </>
                                ) : null}
                              </div>
                            </>
                          ) : null}
                          <div className="cpd-card">
                            <div className="cpd-seg" role="tablist" aria-label="Trader details">
                              {(t?.d?.mSegs || []).map((y, ca) => (
                                <Fragment key={ca}>
                                  <button
                                    type="button"
                                    role="tab"
                                    className={y?.cls}
                                    aria-selected={y?.pressed}
                                    onClick={y?.pick}
                                  >
                                    {y?.label}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                            {t?.d?.segPos ? (
                              <>
                                <div className="cpd-sub num">
                                  {t?.d?.posCount}
                                  <button
                                    type="button"
                                    className="ib"
                                    aria-label="Your Size and Your PnL show what you would hold under your copy settings. Skipped and capped rows explain why a trade differs from the leader."
                                    data-tip="Your Size and Your PnL show what you would hold under your copy settings. Skipped and capped rows explain why a trade differs from the leader."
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
                                <div className="pc-list cpd-pos">
                                  {(t?.d?.pos || []).map((y, ca) => (
                                    <Fragment key={ca}>
                                      <button type="button" className="hm-row" aria-haspopup="dialog" onClick={y?.open}>
                                        <span className="av">
                                          <img className="logo" src={y?.logo} alt="" />
                                          <img className="av-badge" src={y?.vLogo} data-venue="1" alt="" />
                                        </span>
                                        <span className="hm-id">
                                          <b className="hm-t2">
                                            <span className="hm-tk">{y?.sym}-PERP</span>
                                            <span className="lev">{y?.slev}</span>
                                          </b>
                                          <small>
                                            <span className={`dir ${y?.sSideCls ?? ''}`}>{y?.side}</span>
                                          </small>
                                        </span>
                                        <span className="hm-px num">
                                          <b className={y?.sPnlCls}>{y?.sPnl}</b>
                                          <small className={y?.sPnlCls}>{y?.sRet}</small>
                                        </span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                            {t?.d?.segStats ? (
                              <>
                                <div className="cpd-stats">
                                  <h4>Last 30 Days</h4>
                                  <dl className="cpd-kv num">
                                    {(t?.d?.kpis || []).map((y, ca) => (
                                      <Fragment key={ca}>
                                        <div>
                                          <dt>{y?.k}</dt>
                                          <dd className={y?.cls}>{y?.v}</dd>
                                        </div>
                                      </Fragment>
                                    ))}
                                  </dl>
                                  <h4>{t?.d?.cal?.title}</h4>
                                  <dl className="cpd-kv num">
                                    {(t?.d?.cal?.kpis || []).map((y, ca) => (
                                      <Fragment key={ca}>
                                        <div>
                                          <dt>{y?.k}</dt>
                                          <dd className={y?.cls}>{y?.v}</dd>
                                        </div>
                                      </Fragment>
                                    ))}
                                  </dl>
                                </div>
                              </>
                            ) : null}
                            {t?.d?.segAbout ? (
                              <>
                                <div className="cpd-about">
                                  <p>{t?.d?.bio}</p>
                                  <div className="cpd-tags">
                                    <span className="cpd-tag is-key">{t?.d?.tag}</span>
                                    <span className="cpd-tag">
                                      {(t?.d?.venues || []).map((y, ca) => (
                                        <Fragment key={ca}>
                                          <img className="logo xxs" src={y?.logo} alt="" />
                                        </Fragment>
                                      ))}
                                      {t?.d?.venueText}
                                    </span>
                                    <span className="cpd-tag">{t?.d?.shareLbl}</span>
                                    <span className="cpd-tag num">{t?.d?.copiers}</span>
                                    <span className="cpd-tag num">{t?.d?.age}</span>
                                  </div>
                                </div>
                              </>
                            ) : null}
                          </div>
                        </div>
                        <div className="cp-ban">
                          <div className="cp-ban-l">
                            <img className={`cp-av lg ${t?.ring ?? ''}`} src={t?.av} alt="" width="56" height="56" />
                            <div className="cp-ban-t">
                              <b>{t?.d?.name}</b>
                              <span>{t?.d?.bio}</span>
                              <div className="cp-chips">
                                <span className="cp-chip">
                                  {(t?.d?.venues || []).map((y, ca) => (
                                    <Fragment key={ca}>
                                      <img className="logo xxs" src={y?.logo} alt={y?.name} title={y?.name} />
                                    </Fragment>
                                  ))}
                                  {t?.d?.venueText}
                                </span>
                                <span className="cp-chip">
                                  {t?.d?.shareLbl}
                                  <button
                                    type="button"
                                    className="ib"
                                    aria-label="Leaders can switch a flat 10% profit share on or off. It is taken only from profit you make while copying, never from losses."
                                    data-tip="Leaders can switch a flat 10% profit share on or off. It is taken only from profit you make while copying, never from losses."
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
                                </span>
                                <span className="cp-chip num">{t?.d?.copiers}</span>
                                <span className="cp-chip num">{t?.d?.age}</span>
                              </div>
                            </div>
                          </div>
                          <div className="cp-ban-r">
                            {t?.d?.showWatch ? (
                              <>
                                <button
                                  type="button"
                                  className={`mini cp-watch ${t?.d?.watchOn ?? ''}`}
                                  aria-pressed={t?.d?.watchPressed}
                                  onClick={t?.d?.watchToggle}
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
                                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                                  </svg>
                                  <span>{t?.d?.watchLabel}</span>
                                </button>
                              </>
                            ) : null}
                            <div className="cp-tipw">
                              <button
                                type="button"
                                className="mini"
                                aria-expanded={t?.d?.tip?.open}
                                onClick={t?.d?.tip?.toggle}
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
                                  <path d="M12 21s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z" />
                                </svg>
                                <span>Tip</span>
                              </button>
                              {t?.d?.tip?.open ? (
                                <>
                                  <button
                                    type="button"
                                    className="dd-scrim"
                                    aria-label="Close"
                                    onClick={t?.d?.tip?.close}
                                  />
                                  <div className="dd-menu cp-tipm" role="menu">
                                    <div className="cp-tipt">Tip Amount (USDC)</div>
                                    {(t?.d?.tip?.opts || []).map((y, ca) => (
                                      <Fragment key={ca}>
                                        <button type="button" role="menuitem" className="dd-opt num" onClick={y?.pick}>
                                          {y?.label}
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                </>
                              ) : null}
                            </div>
                          </div>
                        </div>
                        <div className="cp-dg">
                          <div className="cp-dl">
                            <dl className="cp-kpis num">
                              {(t?.d?.kpis || []).map((y, ca) => (
                                <Fragment key={ca}>
                                  <div>
                                    <dt>{y?.k}</dt>
                                    <dd className={y?.cls}>{y?.v}</dd>
                                  </div>
                                </Fragment>
                              ))}
                            </dl>
                            <section className="mw-card snap-card" data-snap="copy-performance">
                              <div className="mw-card-h">
                                <div>
                                  <h2 className="h-i">
                                    Performance
                                    <button
                                      type="button"
                                      className="ib"
                                      aria-label="How the leader account has grown over the range, measured from the start of the range."
                                      data-tip="How the leader account has grown over the range, measured from the start of the range."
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
                                  </h2>
                                </div>
                                <div className="cp-hr">
                                  <div className="ttg cp-rng" role="tablist" aria-label="Range">
                                    {(t?.d?.ranges || []).map((y, ca) => (
                                      <Fragment key={ca}>
                                        <button
                                          type="button"
                                          role="tab"
                                          className={y?.cls}
                                          aria-selected={y?.pressed}
                                          onClick={y?.pick}
                                        >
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
                                              <path d={y?.ic} />
                                            </svg>
                                          </span>
                                          <span>{y?.label}</span>
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                  <button
                                    type="button"
                                    className="snap-btn"
                                    aria-label="Save a 4K snapshot"
                                    title="Save a 4K snapshot"
                                    onClick={s.mw?.snap}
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
                                      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                                      <rect x="9" y="10" width="6" height="6" rx="1" />
                                    </svg>
                                    <span>Snapshot</span>
                                  </button>
                                </div>
                              </div>
                              <div className="cp-cb">
                                <div className="cp-cap">Return (%)</div>
                                {t?.d?.chart?.has ? (
                                  <>
                                    <div className={t?.d?.chart?.cls}>
                                      <div className="cp-plot">
                                        <svg
                                          className="cp-asv"
                                          viewBox="0 0 1000 200"
                                          preserveAspectRatio="none"
                                          aria-hidden="true"
                                        >
                                          <path className="cp-area" d={t?.d?.chart?.area} />
                                        </svg>
                                        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                                          <path
                                            className="cp-zero"
                                            d={t?.d?.chart?.zero}
                                            vectorEffect="non-scaling-stroke"
                                          />
                                          <path
                                            className="cp-line"
                                            d={t?.d?.chart?.line}
                                            vectorEffect="non-scaling-stroke"
                                          />
                                        </svg>
                                        <i className="cp-end" style={u(`top: ${t?.d?.chart?.ey ?? ''}%`)} />
                                        {t?.d?.chart?.hov ? (
                                          <>
                                            <i className="cp-vl" style={u(`left: ${t?.d?.chart?.hx ?? ''}%`)} />
                                            <i
                                              className="cp-dot"
                                              style={u(
                                                `left: ${t?.d?.chart?.hx ?? ''}%; top: ${t?.d?.chart?.hy ?? ''}%`,
                                              )}
                                            />
                                            <div
                                              className={`cp-tip ${t?.d?.chart?.side ?? ''}`}
                                              style={u(`left: ${t?.d?.chart?.hx ?? ''}%`)}
                                            >
                                              <span>{t?.d?.chart?.tipDate}</span>
                                              <b className={t?.d?.chart?.tipCls}>{t?.d?.chart?.tipVal}</b>
                                            </div>
                                          </>
                                        ) : null}
                                        <div
                                          className="cp-hit"
                                          onPointerMove={t?.d?.chart?.move}
                                          onPointerDown={t?.d?.chart?.move}
                                          onPointerLeave={t?.d?.chart?.leave}
                                        />
                                      </div>
                                      <div className="cp-x num">
                                        <span>{t?.d?.chart?.x0}</span>
                                        <span>{t?.d?.chart?.x1}</span>
                                      </div>
                                    </div>
                                  </>
                                ) : null}
                              </div>
                            </section>
                            <section className="mw-card snap-card cp-cal" data-snap="copy-calendar">
                              <div className="mw-card-h">
                                <div>
                                  <h2 className="h-i">
                                    Performance Calendar
                                    <button
                                      type="button"
                                      className="ib"
                                      aria-label="Every day shows the profit or loss of the leader account in USDC and how many trades were closed. Win Rate counts days that closed in profit."
                                      data-tip="Every day shows the profit or loss of the leader account in USDC and how many trades were closed. Win Rate counts days that closed in profit."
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
                                  </h2>
                                </div>
                                <div className="cp-hr">
                                  <div className="cp-calnav">
                                    <button
                                      type="button"
                                      aria-label="Previous month"
                                      disabled={!!t?.d?.cal?.prevDis}
                                      onClick={t?.d?.cal?.prev}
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
                                        <path d="m15 6-6 6 6 6" />
                                      </svg>
                                    </button>
                                    <b>{t?.d?.cal?.title}</b>
                                    <button
                                      type="button"
                                      aria-label="Next month"
                                      disabled={!!t?.d?.cal?.nextDis}
                                      onClick={t?.d?.cal?.next}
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
                                        <path d="m9 6 6 6-6 6" />
                                      </svg>
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    className="snap-btn"
                                    aria-label="Save a 4K snapshot"
                                    title="Save a 4K snapshot"
                                    onClick={s.mw?.snap}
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
                                      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                                      <rect x="9" y="10" width="6" height="6" rx="1" />
                                    </svg>
                                    <span>Snapshot</span>
                                  </button>
                                </div>
                              </div>
                              <div className="cp-cb">
                                <dl className="cp-ckpi num">
                                  {(t?.d?.cal?.kpis || []).map((y, ca) => (
                                    <Fragment key={ca}>
                                      <div>
                                        <dt>{y?.k}</dt>
                                        <dd className={y?.cls}>{y?.v}</dd>
                                      </div>
                                    </Fragment>
                                  ))}
                                </dl>
                                <div className="cp-gridw">
                                  <div className="cp-grid num" role="table" aria-label="Calendar">
                                    <div className="cp-gh" role="row">
                                      <span>Mon</span>
                                      <span>Tue</span>
                                      <span>Wed</span>
                                      <span>Thu</span>
                                      <span>Fri</span>
                                      <span>Sat</span>
                                      <span>Sun</span>
                                      <span>Weekly PnL (USDC)</span>
                                    </div>
                                    {(t?.d?.cal?.weeks || []).map((y, ca) => (
                                      <Fragment key={ca}>
                                        <div className="cp-gw" role="row">
                                          {(y?.days || []).map((Ad, dde) => (
                                            <Fragment key={dde}>
                                              <div className={Ad?.cls} role="cell">
                                                <i>{Ad?.n}</i>
                                                <b>{Ad?.pnl}</b>
                                                <small>{Ad?.tr}</small>
                                              </div>
                                            </Fragment>
                                          ))}
                                          <div className="cp-wk" role="cell">
                                            <b className={y?.cls}>{y?.pnl}</b>
                                            <small>{y?.wl}</small>
                                          </div>
                                        </div>
                                      </Fragment>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </section>
                          </div>
                          <aside className="mw-card cp-set" aria-label="Copy settings">
                            <span className="grab cp-grab" aria-hidden="true" />
                            <div className="mw-card-h">
                              <div>
                                <h2 className="h-i">
                                  <img className="cp-av cpd-sav" src={t?.av} alt="" width="22" height="22" />
                                  <span className="cpd-st">{t?.d?.form?.mTitle}</span>
                                  <span className="cpd-dt">{t?.d?.form?.title}</span>
                                  <button
                                    type="button"
                                    className="ib"
                                    aria-label="Changes apply to trades opened from now on. Trades already mirrored keep the size they were opened with. Every trade runs on the same venue as the leader."
                                    data-tip="Changes apply to trades opened from now on. Trades already mirrored keep the size they were opened with. Every trade runs on the same venue as the leader."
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
                                </h2>
                              </div>
                              <em className={t?.d?.form?.stCls}>{t?.d?.form?.stText}</em>
                              <button type="button" className="cp-sclose" aria-label="Close" onClick={t?.d?.closeSheet}>
                                <svg
                                  width="18"
                                  height="18"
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
                                  <path d="M6 6l12 12M18 6 6 18" />
                                </svg>
                              </button>
                            </div>
                            <div className="cp-sb">
                              <div className="cp-f">
                                <span className="cp-fl">
                                  Sizing
                                  <button
                                    type="button"
                                    className="ib"
                                    aria-label="Proportional scales every trade by your allocation relative to the leader equity, so a small account takes small positions. Multiplier sizes every trade as a fixed multiple of the leader margin."
                                    data-tip="Proportional scales every trade by your allocation relative to the leader equity, so a small account takes small positions. Multiplier sizes every trade as a fixed multiple of the leader margin."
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
                                </span>
                                <div className="ttg cp-seg" role="tablist" aria-label="Sizing">
                                  {(t?.d?.form?.sizing || []).map((y, ca) => (
                                    <Fragment key={ca}>
                                      <button
                                        type="button"
                                        role="tab"
                                        className={y?.cls}
                                        aria-selected={y?.pressed}
                                        onClick={y?.pick}
                                      >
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
                                            <path d={y?.ic} />
                                          </svg>
                                        </span>
                                        <span>{y?.label}</span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                              {t?.d?.form?.isMult ? (
                                <>
                                  <div className="cp-f">
                                    <span className="cp-fl">
                                      Multiplier (x)
                                      <button
                                        type="button"
                                        className="ib"
                                        aria-label="Your margin on each trade is the leader margin times this number. Your allocation still caps the total."
                                        data-tip="Your margin on each trade is the leader margin times this number. Your allocation still caps the total."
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
                                    </span>
                                    <input
                                      className="fd-input num"
                                      type="text"
                                      inputMode="decimal"
                                      enterKeyHint="done"
                                      aria-label="Multiplier"
                                      value={t?.d?.form?.mult ?? ''}
                                      onChange={t?.d?.form?.onMult}
                                    />
                                    {t?.d?.form?.hasMultErr ? (
                                      <>
                                        <p className="cp-err">{t?.d?.form?.errMult}</p>
                                      </>
                                    ) : null}
                                  </div>
                                </>
                              ) : null}
                              <div className="cp-f">
                                <span className="cp-fl">
                                  Allocation (USDC)
                                  <button
                                    type="button"
                                    className="ib"
                                    aria-label="The most margin this leader can use from your balance. Trades that would go over are trimmed or skipped."
                                    data-tip="The most margin this leader can use from your balance. Trades that would go over are trimmed or skipped."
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
                                </span>
                                <input
                                  className="fd-input num"
                                  type="text"
                                  inputMode="decimal"
                                  enterKeyHint="done"
                                  aria-label="Allocation"
                                  value={t?.d?.form?.alloc ?? ''}
                                  onChange={t?.d?.form?.onAlloc}
                                />
                                <div className="chips cp-chips4">
                                  {(t?.d?.form?.chips || []).map((y, ca) => (
                                    <Fragment key={ca}>
                                      <button type="button" className="chip" onClick={y?.pick}>
                                        {y?.label}
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                                {t?.d?.form?.hasAllocErr ? (
                                  <>
                                    <p className="cp-err">{t?.d?.form?.errAlloc}</p>
                                  </>
                                ) : null}
                              </div>
                              <div className="cp-2">
                                <div className="cp-f">
                                  <span className="cp-fl">
                                    Max Leverage (x)
                                    <button
                                      type="button"
                                      className="ib"
                                      aria-label="Trades above this leverage are copied at this cap instead, so your size is smaller than the leader."
                                      data-tip="Trades above this leverage are copied at this cap instead, so your size is smaller than the leader."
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
                                  </span>
                                  <input
                                    className="fd-input num"
                                    type="text"
                                    inputMode="decimal"
                                    enterKeyHint="done"
                                    aria-label="Max leverage"
                                    value={t?.d?.form?.lev ?? ''}
                                    onChange={t?.d?.form?.onLev}
                                  />
                                  {t?.d?.form?.hasLevErr ? (
                                    <>
                                      <p className="cp-err">{t?.d?.form?.errLev}</p>
                                    </>
                                  ) : null}
                                </div>
                                <div className="cp-f">
                                  <span className="cp-fl">
                                    Stop at Drawdown (%)
                                    <button
                                      type="button"
                                      className="ib"
                                      aria-label="Copying stops on its own when your equity falls this far from its peak since you started."
                                      data-tip="Copying stops on its own when your equity falls this far from its peak since you started."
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
                                  </span>
                                  <input
                                    className="fd-input num"
                                    type="text"
                                    inputMode="decimal"
                                    enterKeyHint="done"
                                    aria-label="Stop at drawdown"
                                    value={t?.d?.form?.dd ?? ''}
                                    onChange={t?.d?.form?.onDd}
                                  />
                                  {t?.d?.form?.hasDdErr ? (
                                    <>
                                      <p className="cp-err">{t?.d?.form?.errDd}</p>
                                    </>
                                  ) : null}
                                </div>
                              </div>
                              <div className="cp-f">
                                <span className="cp-fl">
                                  Existing Positions
                                  <button
                                    type="button"
                                    className="ib"
                                    aria-label="New Only copies trades the leader opens after you start. Include Open also mirrors positions the leader already holds, at the current price."
                                    data-tip="New Only copies trades the leader opens after you start. Include Open also mirrors positions the leader already holds, at the current price."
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
                                </span>
                                <div className="ttg cp-seg" role="tablist" aria-label="Existing positions">
                                  {(t?.d?.form?.openPos || []).map((y, ca) => (
                                    <Fragment key={ca}>
                                      <button
                                        type="button"
                                        role="tab"
                                        className={y?.cls}
                                        aria-selected={y?.pressed}
                                        onClick={y?.pick}
                                      >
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
                                            <path d={y?.ic} />
                                          </svg>
                                        </span>
                                        <span>{y?.label}</span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                              <div className="pp-rows cp-prev">
                                {(t?.d?.form?.rows || []).map((y, ca) => (
                                  <Fragment key={ca}>
                                    <div className="obs-row">
                                      <span>{y?.k}</span>
                                      <b className="num">{y?.v}</b>
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                              {t?.d?.form?.isNew ? (
                                <>
                                  <button
                                    type="button"
                                    className="cta fd-cta"
                                    disabled={!!t?.d?.form?.startDis}
                                    onClick={t?.d?.form?.start}
                                  >
                                    Start Copying
                                  </button>
                                </>
                              ) : null}
                              {t?.d?.form?.isFollow ? (
                                <>
                                  <div className="cp-cta2">
                                    <button
                                      type="button"
                                      className="ob-btn"
                                      disabled={!!t?.d?.form?.pauseDis}
                                      onClick={t?.d?.form?.pause}
                                    >
                                      {t?.d?.form?.pauseLabel}
                                    </button>
                                    <button type="button" className="ob-btn ghost cp-stop" onClick={t?.d?.form?.stop}>
                                      Stop Copying
                                    </button>
                                  </div>
                                </>
                              ) : null}
                            </div>
                          </aside>
                        </div>
                        <section className="mw-card snap-card cp-pos" data-snap="copy-positions">
                          <div className="mw-card-h">
                            <div>
                              <h2 className="h-i">
                                What They Are Trading
                                <button
                                  type="button"
                                  className="ib"
                                  aria-label="Your Size and Your PnL show what you would hold under the settings on the right. Skipped and capped rows explain why a trade differs from the leader."
                                  data-tip="Your Size and Your PnL show what you would hold under the settings on the right. Skipped and capped rows explain why a trade differs from the leader."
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
                              </h2>
                            </div>
                            <div className="cp-hr">
                              <span className="cp-sub num">{t?.d?.posCount}</span>
                              <button
                                type="button"
                                className="snap-btn"
                                aria-label="Save a 4K snapshot"
                                title="Save a 4K snapshot"
                                onClick={s.mw?.snap}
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
                                  <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                                  <rect x="9" y="10" width="6" height="6" rx="1" />
                                </svg>
                                <span>Snapshot</span>
                              </button>
                            </div>
                          </div>
                          <div className="cp-pt num" role="table" aria-label="Open positions">
                            <div className="cp-pr cp-ph" role="row">
                              <span role="columnheader">Market</span>
                              <span role="columnheader">Venue</span>
                              <span role="columnheader">Their Size (USD)</span>
                              <span role="columnheader">Their PnL (USDC)</span>
                              <span role="columnheader">Your Size (USD)</span>
                              <span role="columnheader">Scale (x)</span>
                              <span role="columnheader">Entry (USD)</span>
                              <span role="columnheader">Mark (USD)</span>
                              <span role="columnheader">Your PnL (USDC)</span>
                              <span role="columnheader">Copy Status</span>
                            </div>
                            {(t?.d?.pos || []).map((y, ca) => (
                              <Fragment key={ca}>
                                <div className="cp-pr" role="row">
                                  <span className="cp-mk" role="cell">
                                    <img className="logo xs" src={y?.logo} alt="" />
                                    <span className="cp-mkt">
                                      <b>
                                        {y?.sym}
                                        <em className={y?.sideCls}>{y?.side}</em>
                                        <em className="cp-lev">{y?.lev}</em>
                                      </b>
                                      <small>{y?.ago}</small>
                                    </span>
                                  </span>
                                  <span className="cp-vn" role="cell" data-l="Venue">
                                    <img className="logo xxs" src={y?.vLogo} alt="" />
                                    {y?.vName}
                                  </span>
                                  <span role="cell" data-l="Their Size (USD)">
                                    {y?.their}
                                  </span>
                                  <span role="cell" data-l="Their PnL (USDC)" className={y?.theirCls}>
                                    {y?.theirPnl}
                                  </span>
                                  <span role="cell" data-l="Your Size (USD)">
                                    {y?.your}
                                  </span>
                                  <span role="cell" data-l="Scale (x)">
                                    {y?.scale}
                                  </span>
                                  <span role="cell" data-l="Entry (USD)">
                                    {y?.entry}
                                  </span>
                                  <span role="cell" data-l="Mark (USD)">
                                    {y?.mark}
                                  </span>
                                  <span role="cell" data-l="Your PnL (USDC)" className={y?.yourCls}>
                                    {y?.yourPnl}
                                  </span>
                                  <span role="cell" data-l="Copy Status">
                                    <em className={y?.stCls}>{y?.st}</em>
                                  </span>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </section>
                        <div className="cp-mbar">
                          {t?.d?.form?.isNew ? (
                            <>
                              <button type="button" className="cta long cp-mcta" onClick={t?.d?.openSheet}>
                                {'Copy '}
                                {t?.name}
                              </button>
                              <button
                                type="button"
                                className={`ob-btn cp-mcta2 ${t?.d?.watchOn ?? ''}`}
                                aria-pressed={t?.d?.watchPressed}
                                onClick={t?.d?.watchToggle}
                              >
                                {t?.d?.watchLabel}
                              </button>
                            </>
                          ) : null}
                          {t?.d?.form?.isFollow ? (
                            <>
                              <button type="button" className="cta long cp-mcta" onClick={t?.d?.openSheet}>
                                Edit Copy
                              </button>
                              <button
                                type="button"
                                className="ob-btn cp-mcta2"
                                disabled={!!t?.d?.form?.pauseDis}
                                onClick={t?.d?.form?.pause}
                              >
                                {t?.d?.form?.pauseShort}
                              </button>
                            </>
                          ) : null}
                          <div className="cp-mtipw">
                            <button
                              type="button"
                              className={`ob-btn cp-mheart ${t?.d?.tip?.heartCls ?? ''}`}
                              aria-label={t?.d?.tip?.aria}
                              aria-haspopup="menu"
                              aria-expanded={t?.d?.tip?.open}
                              onClick={t?.d?.tip?.toggle}
                            >
                              <svg
                                width="20"
                                height="20"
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
                                <path d="M12 21s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z" />
                              </svg>
                            </button>
                            {t?.d?.tip?.open ? (
                              <>
                                <button
                                  type="button"
                                  className="dd-scrim"
                                  aria-label="Close"
                                  onClick={t?.d?.tip?.close}
                                />
                                <div className="dd-menu cp-tipm cp-mtipm" role="menu" aria-label="Tip Amount (USDC)">
                                  <div className="cp-tipt">Tip Amount (USDC)</div>
                                  {(t?.d?.tip?.opts || []).map((y, ca) => (
                                    <Fragment key={ca}>
                                      <button type="button" role="menuitem" className="dd-opt num" onClick={y?.pick}>
                                        {y?.label}
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                          </div>
                        </div>
                        {t?.d?.sheetOpen ? (
                          <>
                            <button type="button" className="cp-scrim" aria-label="Close" onClick={t?.d?.closeSheet} />
                          </>
                        ) : null}
                        {t?.d?.pd?.open ? (
                          <>
                            <button
                              type="button"
                              className="hd-scrim cpd-scrim"
                              aria-label="Close details"
                              onClick={t?.d?.pd?.close}
                            />
                            <div
                              className="hd-sheet cpd-sheet"
                              role="dialog"
                              aria-label={`${t?.d?.pd?.title ?? ''} details`}
                            >
                              <span className="hm-grab" aria-hidden="true" />
                              <div className="hd-head">
                                <img className="logo" src={t?.d?.pd?.logo} alt="" />
                                <div className="hd-id">
                                  <b>
                                    {t?.d?.pd?.title}
                                    <span className="lev">{t?.d?.pd?.lev}</span>
                                  </b>
                                  <small>
                                    <span className={`dir ${t?.d?.pd?.sideCls ?? ''}`}>{t?.d?.pd?.side}</span>
                                    <img className="logo xxs" src={t?.d?.pd?.vLogo} data-venue="1" alt="" />
                                    {t?.d?.pd?.venue}
                                  </small>
                                </div>
                                <button type="button" className="hm-ibtn" aria-label="Close" onClick={t?.d?.pd?.close}>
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
                              <div className="hd-hero num">
                                <span>{t?.d?.pd?.heroLabel}</span>
                                <b className={t?.d?.pd?.heroCls}>{t?.d?.pd?.hero}</b>
                                <small className={t?.d?.pd?.heroCls}>{t?.d?.pd?.heroSub}</small>
                              </div>
                              <dl className="hd-grid num">
                                {(t?.d?.pd?.rows || []).map((y, ca) => (
                                  <Fragment key={ca}>
                                    <div>
                                      <dt>{y?.k}</dt>
                                      <dd>{y?.v}</dd>
                                    </div>
                                  </Fragment>
                                ))}
                              </dl>
                              <div className="hd-actions hd-2">
                                <button type="button" className="hm-act" onClick={t?.d?.pd?.goMarket}>
                                  {'Open '}
                                  {t?.d?.pd?.title}
                                </button>
                                <button type="button" className={t?.d?.pd?.act2Cls} onClick={t?.d?.pd?.act2}>
                                  {t?.d?.pd?.act2Label}
                                </button>
                              </div>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </>
                  ) : null}
                </div>
              </Fragment>
            )
          })}
          {s.cp?.empty ? (
            <>
              <div className="pt-empty">
                {s.cp?.emptyText}
                {s.cp?.emptyBtn ? (
                  <>
                    {' '}
                    <button type="button" className="mini cp-find" onClick={s.cp?.emptyGo}>
                      {s.cp?.emptyLabel}
                    </button>
                  </>
                ) : null}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  )
}
