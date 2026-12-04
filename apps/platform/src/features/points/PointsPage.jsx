import { Fragment } from 'react'
import { styleFromCss as u } from '../../lib/styleFromCss'

export function PointsPage({ view: s }) {
  return (
    <section className="page page-pts" aria-label="Points">
      <div className="page-inner pt">
        <header className="page-head wh pt-head">
          <div>
            <h1 className="h-i">
              Points
              <button
                type="button"
                className="ib"
                aria-label="Earn weekly scores by trading and referring traders. Scores convert to points at midnight UTC every Sunday."
                data-tip="Earn weekly scores by trading and referring traders. Scores convert to points at midnight UTC every Sunday."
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
            <p className="feed num pt-line">{s.pts?.weekLine}</p>
          </div>
        </header>
        <section className="mw-card pth" aria-label="Your points">
          <header className="pth-h">
            <div className="pth-wk-t">
              <h2 className="h-i">
                {'Week '}
                {s.pts?.weekNo}
                <button
                  type="button"
                  className="ib"
                  aria-label="Scores build as you trade and refer traders. They convert to points every Sunday at 00:00 UTC, when 500,000 points are shared across all traders by score."
                  data-tip="Scores build as you trade and refer traders. They convert to points every Sunday at 00:00 UTC, when 500,000 points are shared across all traders by score."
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
              <span className="num">{s.pts?.range}</span>
            </div>
            <div className="pth-left num">
              <span>Converts in</span>
              <b>{s.pts?.left}</b>
            </div>
          </header>
          <div className="pth-prog" role="progressbar" aria-label="Week progress" aria-valuenow={s.pts?.prog}>
            <i style={u(`width: ${s.pts?.prog ?? ''}%`)} />
          </div>
          <div className="pth-kpis num">
            <div className="pth-k">
              <span className="pth-l">Trading Score</span>
              <b>{s.pts?.trd}</b>
              <div className="pth-f">
                <button type="button" className="btn sm btn-primary" onClick={s.pts?.goTrade}>
                  Trade
                </button>
              </div>
            </div>
            <div className="pth-k">
              <span className="pth-l">Referral Score</span>
              <b>{s.pts?.ref}</b>
              <div className="pth-f">
                <button type="button" className="btn sm" onClick={s.pts?.copyRef}>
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
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V5a1 1 0 0 1 1-1h10" />
                  </svg>
                  <span className="pth-full">Copy referral code</span>
                  <span className="pth-short">Copy code</span>
                </button>
              </div>
            </div>
            <div className="pth-k">
              <span className="pth-l">Overall Rank</span>
              <b>
                {s.pts?.rk}
                <small>
                  {'of '}
                  {s.pts?.rkOf}
                </small>
              </b>
              <div className="pth-f">
                <button type="button" className="pth-lnk" onClick={s.pts?.goBoard}>
                  Leaderboard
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
            </div>
            <div className="pth-k">
              <span className="pth-l">
                Total Points
                <button type="button" className="ib" aria-label={s.pts?.totTip} data-tip={s.pts?.totTip}>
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
              <b>{s.pts?.total}</b>
              <div className="pth-f">
                <span className="pth-sub">{s.pts?.lastWk}</span>
              </div>
            </div>
          </div>
          <div className="pth-ch">
            <div className="pth-ch-h">
              <h3 className="h-i">
                Points per Day
                <button
                  type="button"
                  className="ib"
                  aria-label="Points you earn each day across all sources. Days in the current week are estimates until they convert on Sunday. Dashed lines mark each weekly conversion."
                  data-tip="Points you earn each day across all sources. Days in the current week are estimates until they convert on Sunday. Dashed lines mark each weekly conversion."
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
              </h3>
              <span className="pth-chg num">
                <b className={s.pts?.chgCls}>{s.pts?.chg}</b>
                {' vs prior 7 days'}
              </span>
            </div>
            {s.pts?.rate?.has ? (
              <>
                <div className={s.pts?.rate?.cls}>
                  <div className="cp-plot">
                    {(s.pts?.rx?.ys || []).map((t, m) => (
                      <Fragment key={m}>
                        <i className="pth-gl" style={u(`top: ${t?.top ?? ''}%`)}>
                          <span>{t?.label}</span>
                        </i>
                      </Fragment>
                    ))}
                    {s.pts?.rx?.hasEst ? (
                      <>
                        <i className="pth-est" style={u(`left: ${s.pts?.rx?.estL ?? ''}%`)}>
                          <span>Estimated</span>
                        </i>
                      </>
                    ) : null}
                    <svg className="pth-wk" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                      <path d={s.pts?.rx?.weeks} vectorEffect="non-scaling-stroke" />
                    </svg>
                    <svg className="cp-asv" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                      <path className="cp-area" d={s.pts?.rate?.area} />
                    </svg>
                    <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                      <path className="cp-zero" d={s.pts?.rate?.zero} vectorEffect="non-scaling-stroke" />
                      <path className="cp-line" d={s.pts?.rate?.line} vectorEffect="non-scaling-stroke" />
                    </svg>
                    <i className="cp-end" style={u(`top: ${s.pts?.rate?.ey ?? ''}%`)} />
                    {s.pts?.rate?.hov ? (
                      <>
                        <i className="cp-vl" style={u(`left: ${s.pts?.rate?.hx ?? ''}%`)} />
                        <i
                          className="cp-dot"
                          style={u(`left: ${s.pts?.rate?.hx ?? ''}%; top: ${s.pts?.rate?.hy ?? ''}%`)}
                        />
                        <div
                          className={`cp-tip ${s.pts?.rate?.side ?? ''}`}
                          style={u(`left: ${s.pts?.rate?.hx ?? ''}%`)}
                        >
                          <span>{s.pts?.rate?.tipDate}</span>
                          <b className={s.pts?.rate?.tipCls}>{s.pts?.rate?.tipVal}</b>
                        </div>
                      </>
                    ) : null}
                    <div
                      className="cp-hit"
                      onPointerMove={s.pts?.rate?.move}
                      onPointerDown={s.pts?.rate?.move}
                      onPointerLeave={s.pts?.rate?.leave}
                    />
                  </div>
                  <div className="cp-x num">
                    <span>{s.pts?.rate?.x0}</span>
                    <span>{s.pts?.rate?.x1}</span>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </section>
        <div className="ttg pt-tabs" role="tablist" aria-label="Leaderboard">
          {(s.pts?.tabs || []).map((t, m) => (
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
        <div className="pt-boards" data-tab={s.pts?.tab}>
          <div className="pt-sec-h pt-c-trading pt-c-ref">
            <h2>
              {s.pts?.boardsTitle}
              <button
                type="button"
                className="ib"
                aria-label="Scores add up through the week and reset to zero once they convert into points."
                data-tip="Scores add up through the week and reset to zero once they convert into points."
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
          {(s.pts?.boards || []).map((t, m) => {
            return (
              <Fragment key={m}>
                <section className={`mw-card snap-card pt-card pt-c-${t?.key ?? ''}`} data-snap="points-weekly">
                  <div className="mw-card-h pt-flat-h">
                    <h2 className="h-i">
                      {t?.title}
                      <button type="button" className="ib" aria-label={t?.help} data-tip={t?.help}>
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
                    </button>
                  </div>
                  <div className="pt-table num" role="table" aria-label={t?.title}>
                    <div className="pt-tr pt-th" role="row">
                      <span>#</span>
                      <span>{t?.who}</span>
                      <span>{t?.unit}</span>
                    </div>
                    {(t?.rows || []).map((ft, Ws) => (
                      <Fragment key={Ws}>
                        <div className={ft?.cls} role="row">
                          <span className="pt-rk">{ft?.num}</span>
                          <span className="pt-who">
                            <img className="pt-av" src={ft?.av} alt="" width="36" height="36" />
                            <b>{ft?.name}</b>
                          </span>
                          <span className="pt-v">{ft?.score}</span>
                        </div>
                      </Fragment>
                    ))}
                    <div className="pt-tr pt-you" role="row">
                      <span className="pt-rk">{t?.rank}</span>
                      <span className="pt-who">
                        <img className="pt-av" src={s.pfp} alt="" width="36" height="36" />
                        <b>kai.trades</b>
                        <em className="pt-tag">You</em>
                      </span>
                      <span className="pt-v">{t?.score}</span>
                    </div>
                  </div>
                  <div className="pgx num">
                    <span className="ac-tfl">
                      <div className="dd ac-dd">
                        <button
                          type="button"
                          className={t?.per?.btnCls}
                          aria-haspopup="listbox"
                          aria-expanded={t?.per?.openStr}
                          aria-label={t?.per?.label}
                          onClick={t?.per?.toggle}
                        >
                          <svg
                            width="16"
                            height="16"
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
                            <path d={t?.per?.ic} />
                          </svg>
                          <span>{t?.per?.cur}</span>
                          <svg
                            className="dd-chev"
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
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </button>
                        {t?.per?.open ? (
                          <>
                            <button type="button" className="dd-scrim" aria-label="Close" onClick={t?.per?.close} />
                            <div className="dd-menu ac-menu" role="listbox" aria-label={t?.per?.label}>
                              {(t?.per?.opts || []).map((ft, Ws) => (
                                <Fragment key={Ws}>
                                  <button
                                    type="button"
                                    role="option"
                                    aria-selected={ft?.sel}
                                    className={ft?.cls}
                                    onClick={ft?.pick}
                                  >
                                    <span>{ft?.label}</span>
                                    <svg
                                      className="dd-tick"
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
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                      </div>
                    </span>
                    <span className="pgx-t">{t?.pager?.text}</span>
                    <span className="pgx-c">
                      <button
                        type="button"
                        className="pgx-a"
                        aria-label="Previous page"
                        disabled={!!t?.pager?.prevDis}
                        onClick={t?.pager?.prev}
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
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                      </button>
                      {(t?.pager?.nums || []).map((ft, Ws) => (
                        <Fragment key={Ws}>
                          <button type="button" className={ft?.cls} aria-current={ft?.cur} onClick={ft?.go}>
                            {ft?.label}
                          </button>
                        </Fragment>
                      ))}
                      <button
                        type="button"
                        className="pgx-a"
                        aria-label="Next page"
                        disabled={!!t?.pager?.nextDis}
                        onClick={t?.pager?.next}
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
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </button>
                    </span>
                  </div>
                </section>
              </Fragment>
            )
          })}
          <div className="pt-sec-h pt-gap pt-c-all">
            <h2>
              General Leaderboard
              <button
                type="button"
                className="ib"
                aria-label="Every trader ranked by total points across all sources. Search a name, pick a week, or sort any column. Rank always follows total."
                data-tip="Every trader ranked by total points across all sources. Search a name, pick a week, or sort any column. Rank always follows total."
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
          <section className="mw-card snap-card pt-card pt-full pt-gen pt-c-all" data-snap="points-general">
            <div className="mw-card-h pt-flat-h">
              <div>
                <h2>{s.pts?.gen?.title}</h2>
                <p>{s.pts?.gen?.sub}</p>
              </div>
              <div className="mw-card-a">
                <label className="search pt-search">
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
                    value={s.pts?.gen?.q ?? ''}
                    onChange={s.pts?.gen?.onQ}
                  />
                </label>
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
                </button>
              </div>
            </div>
            <div className="pt-table num" role="table" aria-label="General leaderboard">
              <div className="pt-tr pt-th" role="row">
                <span>#</span>
                <span>Trader</span>
                {(s.pts?.gen?.heads || []).map((t, m) => (
                  <Fragment key={m}>
                    <button type="button" className={t?.cls} onClick={t?.pick}>
                      {t?.label}
                      <i aria-hidden="true">{t?.arrow}</i>
                    </button>
                  </Fragment>
                ))}
              </div>
              {(s.pts?.gen?.rows || []).map((t, m) => (
                <Fragment key={m}>
                  <div className={t?.cls} role="row">
                    <span className="pt-rk">{t?.rk}</span>
                    <span className="pt-who">
                      <img className="pt-av" src={t?.av} alt="" width="36" height="36" />
                      <b>{t?.name}</b>
                    </span>
                    <span>{t?.c0}</span>
                    <span>{t?.c1}</span>
                    <span className="pt-v">{t?.total}</span>
                  </div>
                </Fragment>
              ))}
              {s.pts?.gen?.empty ? (
                <>
                  <div className="pt-empty">No traders found</div>
                </>
              ) : null}
              <div className="pt-tr pt-you" role="row">
                <span className="pt-rk">{s.pts?.gen?.you?.rk}</span>
                <span className="pt-who">
                  <img className="pt-av" src={s.pfp} alt="" width="36" height="36" />
                  <b>kai.trades</b>
                  <em className="pt-tag">You</em>
                </span>
                <span>{s.pts?.gen?.you?.c0}</span>
                <span>{s.pts?.gen?.you?.c1}</span>
                <span className="pt-v">{s.pts?.gen?.you?.total}</span>
              </div>
            </div>
            <div className="pgx num">
              <span className="ac-tfl">
                <div className="dd ac-dd">
                  <button
                    type="button"
                    className={s.pts?.gen?.per?.btnCls}
                    aria-haspopup="listbox"
                    aria-expanded={s.pts?.gen?.per?.openStr}
                    aria-label={s.pts?.gen?.per?.label}
                    onClick={s.pts?.gen?.per?.toggle}
                  >
                    <svg
                      width="16"
                      height="16"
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
                      <path d={s.pts?.gen?.per?.ic} />
                    </svg>
                    <span>{s.pts?.gen?.per?.cur}</span>
                    <svg
                      className="dd-chev"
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
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  {s.pts?.gen?.per?.open ? (
                    <>
                      <button type="button" className="dd-scrim" aria-label="Close" onClick={s.pts?.gen?.per?.close} />
                      <div className="dd-menu ac-menu" role="listbox" aria-label={s.pts?.gen?.per?.label}>
                        {(s.pts?.gen?.per?.opts || []).map((t, m) => (
                          <Fragment key={m}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={t?.sel}
                              className={t?.cls}
                              onClick={t?.pick}
                            >
                              <span>{t?.label}</span>
                              <svg
                                className="dd-tick"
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
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                </div>
              </span>
              <span className="pgx-t">{s.pts?.gen?.pager?.text}</span>
              <span className="pgx-c">
                <button
                  type="button"
                  className="pgx-a"
                  aria-label="Previous page"
                  disabled={!!s.pts?.gen?.pager?.prevDis}
                  onClick={s.pts?.gen?.pager?.prev}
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
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                {(s.pts?.gen?.pager?.nums || []).map((t, m) => (
                  <Fragment key={m}>
                    <button type="button" className={t?.cls} aria-current={t?.cur} onClick={t?.go}>
                      {t?.label}
                    </button>
                  </Fragment>
                ))}
                <button
                  type="button"
                  className="pgx-a"
                  aria-label="Next page"
                  disabled={!!s.pts?.gen?.pager?.nextDis}
                  onClick={s.pts?.gen?.pager?.next}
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </span>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
