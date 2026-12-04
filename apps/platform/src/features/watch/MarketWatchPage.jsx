import { Fragment } from 'react'
import { styleFromCss as u } from '../../lib/styleFromCss'

export function MarketWatchPage({ view: s }) {
  return (
    <section className={`page page-watch pw-${s.wviewKey ?? ''}`} aria-label="Market Watch">
      <div className="page-inner">
        <header className="page-head wh">
          <div>
            <h1>Market Watch</h1>
            <p className="feed num">
              <span className={s.feed?.dotCls} />
              <span className="feed-l">{s.feed?.text}</span>
              <span className="feed-s">{s.feed?.short}</span>
            </p>
          </div>
          <div className="wh-r">
            <div className="ttg seg-sm wviews" role="tablist" aria-label="View">
              {(s.wviews || []).map((t, m) => (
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
          </div>
        </header>
        <div className="ttg mw-sticky" role="tablist" aria-label="View">
          {(s.wviews || []).map((t, m) => (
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
        <div className="mw-kpis">
          {(s.mw?.kpis || []).map((t, m) => (
            <Fragment key={m}>
              <div className="mw-kpi">
                <span className="kp-l">
                  {t?.label}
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
                </span>
                <b className="num">{t?.value}</b>
                {t != null && t.hasSpark ? (
                  <>
                    <svg className="kp-spark" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
                      <path
                        d={t?.spark}
                        strokeWidth="1.6"
                        vectorEffect="non-scaling-stroke"
                        style={u(`fill: none; stroke: ${t?.sparkCol ?? ''}`)}
                      />
                    </svg>
                  </>
                ) : null}
                <small className="num">
                  {t != null && t.hasChg ? (
                    <>
                      <em className={t?.chgCls}>{t?.chg}</em>{' '}
                    </>
                  ) : null}
                  {t?.sub}
                </small>
              </div>
            </Fragment>
          ))}
        </div>
        <div className="ac-grid">
          {(s.mw?.cards || []).map((t, m) => {
            return (
              <Fragment key={m}>
                <section className="mw-card snap-card ac" data-snap={t?.snap}>
                  <div className="mw-card-h">
                    <div>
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
                      <p>{t?.sub}</p>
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
                    </button>
                  </div>
                  <div className="ac-b">
                    <div className="ac-plot">
                      <div className="ac-y num" aria-hidden="true">
                        {(t?.yTicks || []).map((E, Fa) => (
                          <Fragment key={Fa}>
                            <span style={u(`top: ${E?.y ?? ''}%`)}>{E?.label}</span>
                          </Fragment>
                        ))}
                      </div>
                      <div className="ac-area">
                        <div className="ac-gh" aria-hidden="true">
                          {(t?.yTicks || []).map((E, Fa) => (
                            <Fragment key={Fa}>
                              <i style={u(`top: ${E?.y ?? ''}%`)} />
                            </Fragment>
                          ))}
                          {(t?.xTicks || []).map((E, Fa) => (
                            <Fragment key={Fa}>
                              <b className={E?.cls} style={u(`left: ${E?.x ?? ''}%`)} />
                            </Fragment>
                          ))}
                        </div>
                        <div className="wm" aria-hidden="true">
                          <svg viewBox="-6 -6 112 112">
                            <path
                              fillRule="evenodd"
                              d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                            />
                          </svg>
                          <span>UltraFinance</span>
                        </div>
                        <svg className="ac-svg" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
                          {t != null && t.hasBand ? (
                            <>
                              <rect x={t?.bandX} y="0" width={t?.bandW} height="300" className="ac-band" />
                            </>
                          ) : null}
                          {(t?.paths || []).map((E, Fa) => (
                            <Fragment key={Fa}>
                              <path
                                d={E?.d}
                                strokeWidth={E?.sw}
                                fillOpacity={E?.op}
                                strokeLinejoin="round"
                                vectorEffect="non-scaling-stroke"
                                style={u(`fill: ${E?.fill ?? ''}; stroke: ${E?.stroke ?? ''}`)}
                              />
                            </Fragment>
                          ))}
                        </svg>
                        {t?.tip?.show ? (
                          <>
                            {t != null && t.isLines ? (
                              <>
                                <i className="mwc-vline" style={u(`left: ${t?.tip?.left ?? ''}%`)} />
                              </>
                            ) : null}
                            <div
                              className={`${t?.tip?.side ?? ''} mwc-tip num`}
                              style={u(`left: ${t?.tip?.left ?? ''}%`)}
                            >
                              <div className="tip-h">
                                <b>{t?.tip?.date}</b>
                                <b>{t?.tip?.total}</b>
                              </div>
                              {(t?.tip?.rows || []).map((E, Fa) => (
                                <Fragment key={Fa}>
                                  <div className="tip-r">
                                    <span>
                                      <i style={u(`background: ${E?.color ?? ''}`)} />
                                      {E?.name}
                                    </span>
                                    <span>{E?.val}</span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                        <div
                          className="mwc-hit"
                          onPointerMove={t?.move}
                          onPointerDown={t?.move}
                          onPointerLeave={t?.leave}
                        />
                      </div>
                    </div>
                    <div className="ac-x num" aria-hidden="true">
                      {(t?.xTicks || []).map((E, Fa) => (
                        <Fragment key={Fa}>
                          <span className={E?.cls} style={u(`left: ${E?.x ?? ''}%`)}>
                            {E?.label}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div className="ac-f">
                    {t != null && t.hasGran ? (
                      <>
                        <div className="dd ac-dd">
                          <button
                            type="button"
                            className={t?.gran?.btnCls}
                            aria-haspopup="listbox"
                            aria-expanded={t?.gran?.openStr}
                            aria-label={t?.gran?.label}
                            onClick={t?.gran?.toggle}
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
                              <path d={t?.gran?.ic} />
                            </svg>
                            <span>{t?.gran?.cur}</span>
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
                          {t?.gran?.open ? (
                            <>
                              <button type="button" className="dd-scrim" aria-label="Close" onClick={t?.gran?.close} />
                              <div className="dd-menu ac-menu" role="listbox" aria-label={t?.gran?.label}>
                                {(t?.gran?.opts || []).map((E, Fa) => (
                                  <Fragment key={Fa}>
                                    <button
                                      type="button"
                                      role="option"
                                      aria-selected={E?.sel}
                                      className={E?.cls}
                                      onClick={E?.pick}
                                    >
                                      <span>{E?.label}</span>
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
                      </>
                    ) : null}
                    {t != null && t.hasModes ? (
                      <>
                        <div className="ac-seg" role="group" aria-label={t?.modes?.label}>
                          {(t?.modes?.items || []).map((E, Fa) => (
                            <Fragment key={Fa}>
                              <button
                                type="button"
                                className={E?.cls}
                                aria-pressed={E?.pressed}
                                aria-label={E?.aria}
                                title={E?.aria}
                                onClick={E?.pick}
                              >
                                {E != null && E.hasIc ? (
                                  <>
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
                                      <path d={E?.ic} />
                                    </svg>
                                  </>
                                ) : null}
                                {E != null && E.hasTxt ? (
                                  <>
                                    <span>{E?.txt}</span>
                                  </>
                                ) : null}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    ) : null}
                    <div className="ac-lg">
                      {(t?.legend || []).map((E, Fa) => (
                        <Fragment key={Fa}>
                          <button type="button" className={E?.cls} aria-pressed={E?.pressed} onClick={E?.toggle}>
                            {E != null && E.hasLogo ? (
                              <>
                                <img className="logo xxs" src={E?.logo} data-venue="1" alt="" />
                                {E?.name}
                                <i style={u(`background: ${E?.color ?? ''}`)} />
                              </>
                            ) : null}
                            {E != null && E.noLogo ? (
                              <>
                                <i style={u(`background: ${E?.color ?? ''}`)} />
                                {E?.name}
                              </>
                            ) : null}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </section>
              </Fragment>
            )
          })}
        </div>
        {s.viewMarkets ? (
          <>
            <section className="mw-card snap-card pf" data-snap="performance">
              <div className="mw-card-h">
                <div>
                  <h2 className="h-i">
                    Market Performance (%)
                    <button
                      type="button"
                      className="ib"
                      aria-label="Price change of each market over the selected period. Tap a row in the table to show or hide its line."
                      data-tip="Price change of each market over the selected period. Tap a row in the table to show or hide its line."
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
                  <p>{s.mw?.perf?.sub}</p>
                </div>
                <div className="mw-card-a">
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
              <div className="pf-body">
                <div className="pf-chart">
                  <div className="pf-y num" aria-hidden="true">
                    {(s.mw?.perf?.yTicks || []).map((t, m) => (
                      <Fragment key={m}>
                        <span style={u(`top: ${t?.y ?? ''}%`)}>{t?.label}</span>
                      </Fragment>
                    ))}
                  </div>
                  <div className="pf-area">
                    <div className="wm" aria-hidden="true">
                      <svg viewBox="-6 -6 112 112">
                        <path
                          fillRule="evenodd"
                          d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                        />
                      </svg>
                      <span>OpenFutures</span>
                    </div>
                    <div className="mwc-gridy" aria-hidden="true">
                      {(s.mw?.perf?.yTicks || []).map((t, m) => (
                        <Fragment key={m}>
                          <i style={u(`top: ${t?.y ?? ''}%`)} />
                        </Fragment>
                      ))}
                    </div>
                    <svg className="mwc-svg" viewBox="0 0 1000 280" preserveAspectRatio="none" aria-hidden="true">
                      {(s.mw?.perf?.lines || []).map((t, m) => (
                        <Fragment key={m}>
                          <path
                            d={t?.d}
                            strokeWidth={t?.w}
                            strokeOpacity={t?.op}
                            vectorEffect="non-scaling-stroke"
                            style={u(`fill: none; stroke: ${t?.color ?? ''}`)}
                          />
                        </Fragment>
                      ))}
                    </svg>
                    {s.mw?.perf?.tip?.show ? (
                      <>
                        <i className="mwc-vline" style={u(`left: ${s.mw?.perf?.tip?.left ?? ''}%`)} />
                        <div
                          className={`${s.mw?.perf?.tip?.side ?? ''} mwc-tip num`}
                          style={u(`left: ${s.mw?.perf?.tip?.left ?? ''}%`)}
                        >
                          <div className="tip-h">
                            <b>{s.mw?.perf?.tip?.date}</b>
                            <b>vs start</b>
                          </div>
                          {(s.mw?.perf?.tip?.rows || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="tip-r">
                                <span>
                                  <i style={u(`background: ${t?.color ?? ''}`)} />
                                  {t?.name}
                                </span>
                                <span className={t?.cls}>{t?.val}</span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    ) : null}
                    <div
                      className="mwc-hit"
                      onPointerMove={s.mw?.perf?.move}
                      onPointerDown={s.mw?.perf?.move}
                      onPointerLeave={s.mw?.perf?.leave}
                    />
                  </div>
                  <div className="pf-x num" aria-hidden="true">
                    {(s.mw?.perf?.xTicks || []).map((t, m) => (
                      <Fragment key={m}>
                        <span className={t?.cls} style={u(`left: ${t?.x ?? ''}%`)}>
                          {t?.label}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div className="pf-table num" role="table" aria-label="Returns by market">
                  <div className="pf-tr pf-th" role="row">
                    <span role="columnheader">
                      <span className="rk">#</span>Market
                    </span>
                    {(s.mw?.perf?.heads || []).map((t, m) => (
                      <Fragment key={m}>
                        <button type="button" role="columnheader" className={t?.cls} onClick={t?.pick}>
                          {t?.label}
                          <i aria-hidden="true">{t?.arrow}</i>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  {(s.mw?.perf?.rows || []).map((t, m) => (
                    <Fragment key={m}>
                      <button
                        type="button"
                        role="row"
                        className={t?.cls}
                        aria-pressed={t?.pressed}
                        onClick={t?.toggle}
                        onPointerEnter={t?.enter}
                        onPointerLeave={t?.leave}
                      >
                        <span className="pf-name">
                          <span className="rk num">{t?.num}</span>
                          <i style={u(`background: ${t?.color ?? ''}`)} />
                          <img className="logo" src={t?.logo} alt="" />
                          {t?.sym}
                        </span>
                        {(t?.cells || []).map((M, ke) => (
                          <Fragment key={ke}>
                            <span className={M?.cls}>{M?.v}</span>
                          </Fragment>
                        ))}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div className="mw-card-f ac-f ac-pf">
                <div className="dd ac-dd">
                  <button
                    type="button"
                    className={s.mw?.perf?.per?.btnCls}
                    aria-haspopup="listbox"
                    aria-expanded={s.mw?.perf?.per?.openStr}
                    aria-label={s.mw?.perf?.per?.label}
                    onClick={s.mw?.perf?.per?.toggle}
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
                      <path d={s.mw?.perf?.per?.ic} />
                    </svg>
                    <span>{s.mw?.perf?.per?.cur}</span>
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
                  {s.mw?.perf?.per?.open ? (
                    <>
                      <button type="button" className="dd-scrim" aria-label="Close" onClick={s.mw?.perf?.per?.close} />
                      <div className="dd-menu ac-menu" role="listbox" aria-label={s.mw?.perf?.per?.label}>
                        {(s.mw?.perf?.per?.opts || []).map((t, m) => (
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
                <span className="ac-asof">{s.mw?.perf?.asOf}</span>
              </div>
            </section>
            <section className="mw-card snap-card mw-tablecard" data-snap="markets-table">
              <div className="mw-card-h">
                <div>
                  <h2 className="h-i">
                    All Markets
                    <button type="button" className="ib" aria-label={s.wth?.mHelp} data-tip={s.wth?.mHelp}>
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
                  <p>{s.mwTableSub?.markets}</p>
                </div>
                <div className="mw-card-a">
                  <label className="search wsearch">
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
                      value={s.wq ?? ''}
                      onChange={s.onWq}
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
                    <span>Snapshot</span>
                  </button>
                </div>
              </div>
              <div className="wt wt2 num" role="table" aria-label="Markets">
                <div className="wt-row wt-head" role="row">
                  <div role="columnheader">
                    <span className="rk">#</span>Market
                  </div>
                  <div role="columnheader">
                    <button type="button" className={`sort-btn ${s.ws?.price?.cls ?? ''}`} onClick={s.ws?.price?.go}>
                      Price
                      <svg
                        width="10"
                        height="10"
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
                        <path d={s.ws?.price?.icon} />
                      </svg>
                    </button>
                  </div>
                  <div role="columnheader">
                    <button type="button" className={`sort-btn ${s.ws?.chg?.cls ?? ''}`} onClick={s.ws?.chg?.go}>
                      24h change
                      <svg
                        width="10"
                        height="10"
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
                        <path d={s.ws?.chg?.icon} />
                      </svg>
                    </button>
                  </div>
                  <div role="columnheader">7 Days</div>
                  <div role="columnheader">
                    <button type="button" className={`sort-btn ${s.ws?.vol?.cls ?? ''}`} onClick={s.ws?.vol?.go}>
                      24h volume
                      <svg
                        width="10"
                        height="10"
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
                        <path d={s.ws?.vol?.icon} />
                      </svg>
                    </button>
                  </div>
                  <div role="columnheader">
                    <button type="button" className={`sort-btn ${s.ws?.oi?.cls ?? ''}`} onClick={s.ws?.oi?.go}>
                      {s.wth?.oi}
                      <svg
                        width="10"
                        height="10"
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
                        <path d={s.ws?.oi?.icon} />
                      </svg>
                    </button>
                  </div>
                  <div role="columnheader">{s.wth?.split}</div>
                  <div role="columnheader">
                    <button type="button" className={`sort-btn ${s.ws?.fund?.cls ?? ''}`} onClick={s.ws?.fund?.go}>
                      {s.wth?.fund}
                      <svg
                        width="10"
                        height="10"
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
                        <path d={s.ws?.fund?.icon} />
                      </svg>
                    </button>
                  </div>
                  <div role="columnheader">Venues</div>
                  <div role="columnheader">
                    <span className="sr">Trade</span>
                  </div>
                </div>
                {(s.wrowsP || []).map((t, m) => {
                  return (
                    <Fragment key={m}>
                      <div className={`wt-group ${t?.groupCls ?? ''}`} role="rowgroup">
                        <div className="wt-row" role="row">
                          <div role="cell">
                            <span className="rk num">{t?.num}</span>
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
                              <img className="logo sm" src={t?.logo} alt="" />
                              <span className="wname">
                                <b>
                                  {t?.sym}
                                  <span className="lev">{t?.lev}</span>
                                </b>
                                <small>
                                  {t?.name}
                                  <span className="cat">{t?.cat}</span>
                                </small>
                              </span>
                            </button>
                          </div>
                          <div role="cell">
                            <span className={t?.flash}>${t?.price}</span>
                          </div>
                          <div role="cell" className={t?.dir}>
                            {t?.chgText}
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
                          <div role="cell">{t?.vol}</div>
                          <div role="cell">{t?.oi}</div>
                          <div role="cell">
                            <span className="oibar" aria-hidden="true">
                              {(t?.split || []).map((Ue, es) => (
                                <Fragment key={es}>
                                  <i style={u(`width: ${Ue?.w ?? ''}%; background: ${Ue?.c ?? ''}`)} />
                                </Fragment>
                              ))}
                            </span>
                            <small className="oitop">
                              <img className="logo xxs" src={t?.topLogo} data-venue="1" alt="" />
                              {t?.topText}
                            </small>
                          </div>
                          <div role="cell" className={t?.fundCls}>
                            {t?.fund}
                          </div>
                          <div role="cell">
                            <span className="stack">
                              {(t?.venues || []).map((Ue, es) => (
                                <Fragment key={es}>
                                  <img className="logo" src={Ue?.logo} data-venue="1" alt={Ue?.name} title={Ue?.name} />
                                </Fragment>
                              ))}
                            </span>
                          </div>
                          <div role="cell">
                            <button type="button" className="mini" onClick={t?.trade}>
                              Trade
                            </button>
                          </div>
                        </div>
                        {t != null && t.isOpen ? (
                          <>
                            <div className="wt-detail">
                              <div className="md">
                                <div className="md-main">
                                  <div className="md-top">
                                    <dl className="md-stats num">
                                      {(s.wd?.stats || []).map((Ue, es) => (
                                        <Fragment key={es}>
                                          <div>
                                            <dt>{Ue?.label}</dt>
                                            <dd className={Ue?.cls}>{Ue?.value}</dd>
                                          </div>
                                        </Fragment>
                                      ))}
                                    </dl>
                                    <div className="md-acts">
                                      <button
                                        type="button"
                                        className="btn btn-icon sm"
                                        aria-label={`Add ${s.wd?.sym ?? ''}${s.sfx ?? ''} to watchlist`}
                                        aria-pressed={s.wd?.favPressed}
                                        onClick={s.wd?.toggleFav}
                                      >
                                        <svg
                                          width="18"
                                          height="18"
                                          viewBox="0 0 24 24"
                                          strokeWidth="1.6"
                                          strokeLinejoin="round"
                                          aria-hidden="true"
                                          style={u(`fill: ${s.wd?.favFill ?? ''}; stroke: currentColor`)}
                                        >
                                          <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" />
                                        </svg>
                                      </button>
                                      <button
                                        type="button"
                                        className="btn btn-icon sm"
                                        aria-label={`Share ${s.wd?.sym ?? ''}${s.sfx ?? ''}`}
                                        onClick={s.wd?.share}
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
                                          <path d="M12 15V3" />
                                          <path d="m7 8 5-5 5 5" />
                                          <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
                                        </svg>
                                      </button>
                                    </div>
                                  </div>
                                  <div className="md-chart-head">
                                    <div className="md-ct">
                                      <span>{s.wd?.chart?.title}</span>
                                      <b className={`num ${s.wd?.chart?.valCls ?? ''}`}>{s.wd?.chart?.value}</b>
                                    </div>
                                    <div className="ttg seg-sm" role="group" aria-label="Chart">
                                      {(s.wdmetrics || []).map((Ue, es) => (
                                        <Fragment key={es}>
                                          <button
                                            type="button"
                                            className={Ue?.cls}
                                            aria-pressed={Ue?.pressed}
                                            onClick={Ue?.pick}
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
                                                <path d={Ue?.ic} />
                                              </svg>
                                            </span>
                                            <span>{Ue?.label}</span>
                                          </button>
                                        </Fragment>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="md-chart">
                                    <div className="wm" aria-hidden="true">
                                      <svg viewBox="-6 -6 112 112">
                                        <path
                                          fillRule="evenodd"
                                          d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                                        />
                                      </svg>
                                      <span>OpenFutures</span>
                                    </div>
                                    {(s.wd?.chart?.lines || []).map((Ue, es) => (
                                      <Fragment key={es}>
                                        <svg
                                          className="lc-svg"
                                          viewBox="0 0 1000 200"
                                          preserveAspectRatio="none"
                                          aria-hidden="true"
                                        >
                                          <path d={Ue?.area} style={u(`fill: ${Ue?.fill ?? ''}`)} />
                                          <path
                                            d={Ue?.d}
                                            strokeWidth="1.6"
                                            strokeLinejoin="round"
                                            vectorEffect="non-scaling-stroke"
                                            style={u(`fill: none; stroke: ${Ue?.c ?? ''}`)}
                                          />
                                        </svg>
                                      </Fragment>
                                    ))}
                                    <svg
                                      className="lc-svg"
                                      viewBox="0 0 1000 200"
                                      preserveAspectRatio="none"
                                      aria-hidden="true"
                                    >
                                      <path
                                        d={s.wd?.chart?.barsUp}
                                        style={{
                                          fill: 'var(--text)',
                                        }}
                                      />
                                      <path
                                        d={s.wd?.chart?.barsDown}
                                        style={{
                                          fill: '#d7303a',
                                        }}
                                      />
                                      <path
                                        d={s.wd?.chart?.zero}
                                        strokeDasharray="3 5"
                                        vectorEffect="non-scaling-stroke"
                                        style={{
                                          stroke: 'var(--line-3)',
                                        }}
                                      />
                                    </svg>
                                    <span className="md-y top num">{s.wd?.chart?.hi}</span>
                                    <span className="md-y bot num">{s.wd?.chart?.lo}</span>
                                    {s.wd?.chart?.tip?.show ? (
                                      <>
                                        <i className="mwc-vline" style={u(`left: ${s.wd?.chart?.tip?.left ?? ''}%`)} />
                                        <div
                                          className={`${s.wd?.chart?.tip?.side ?? ''} mwc-tip num`}
                                          style={u(`left: ${s.wd?.chart?.tip?.left ?? ''}%`)}
                                        >
                                          <div className="tip-h">
                                            <b>{s.wd?.chart?.tip?.when}</b>
                                          </div>
                                          {(s.wd?.chart?.tip?.rows || []).map((Ue, es) => (
                                            <Fragment key={es}>
                                              <div className="tip-r">
                                                <span>
                                                  <i style={u(`background: ${Ue?.color ?? ''}`)} />
                                                  {Ue?.name}
                                                </span>
                                                <span>{Ue?.val}</span>
                                              </div>
                                            </Fragment>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}
                                    <div
                                      className="mwc-hit"
                                      onPointerMove={s.wd?.chart?.move}
                                      onPointerDown={s.wd?.chart?.move}
                                      onPointerLeave={s.wd?.chart?.leave}
                                    />
                                  </div>
                                  <div className="md-x num">
                                    {(s.wd?.chart?.x || []).map((Ue, es) => (
                                      <Fragment key={es}>
                                        <span>{Ue?.t}</span>
                                      </Fragment>
                                    ))}
                                  </div>
                                  <div className="md-legend num">
                                    {(s.wd?.chart?.legend || []).map((Ue, es) => (
                                      <Fragment key={es}>
                                        <span>
                                          <i style={u(`background: ${Ue?.c ?? ''}`)} />
                                          {Ue?.label}
                                          <b>{Ue?.value}</b>
                                        </span>
                                      </Fragment>
                                    ))}
                                  </div>
                                </div>
                                <aside className="md-side">
                                  <div className="md-side-head">
                                    <b>Exchanges</b>
                                    <span>{s.wd?.sideSub}</span>
                                  </div>
                                  <div className="md-ex-list">
                                    {(s.wd?.ex || []).map((Ue, es) => (
                                      <Fragment key={es}>
                                        <button
                                          type="button"
                                          className={Ue?.cls}
                                          aria-pressed={Ue?.selected}
                                          onClick={Ue?.pick}
                                        >
                                          <img className="logo sm" src={Ue?.logo} data-venue="1" alt="" />
                                          <span className="mx-name">
                                            <b>{Ue?.name}</b>
                                            <small>{Ue?.native}</small>
                                          </span>
                                          <span className="mx-num num">
                                            <b>{Ue?.price}</b>
                                            <small className={Ue?.fundCls}>{Ue?.fund}</small>
                                          </span>
                                          <span className="mx-share num">
                                            <i>
                                              <span style={u(`width: ${Ue?.share ?? ''}%`)} />
                                            </i>
                                            <small>{Ue?.shareText}</small>
                                          </span>
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                  <div className="md-sel">
                                    <div className="md-sel-head">
                                      <span className="xcell">
                                        <img className="logo xs" src={s.wd?.sel?.logo} data-venue="1" alt="" />
                                        <b>{s.wd?.sel?.name}</b>
                                        <span className={s.wd?.sel?.dotCls} />
                                        <small className="num">{s.wd?.sel?.lat}</small>
                                      </span>
                                      <div className="ttg seg-sm" role="group" aria-label="Exchange detail">
                                        {(s.wdsel || []).map((Ue, es) => (
                                          <Fragment key={es}>
                                            <button
                                              type="button"
                                              className={Ue?.cls}
                                              aria-pressed={Ue?.pressed}
                                              onClick={Ue?.pick}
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
                                                  <path d={Ue?.ic} />
                                                </svg>
                                              </span>
                                              <span>{Ue?.label}</span>
                                            </button>
                                          </Fragment>
                                        ))}
                                      </div>
                                    </div>
                                    {s.wd?.selBook ? (
                                      <>
                                        <div className="vb-head">
                                          <div>
                                            <span>Size</span>
                                            <span>Bid</span>
                                          </div>
                                          <div>
                                            <span>Ask</span>
                                            <span>Size</span>
                                          </div>
                                        </div>
                                        {(s.wd?.sel?.book || []).map((Ue, es) => (
                                          <Fragment key={es}>
                                            <div className="vb-row num">
                                              <div className="vb-half bid">
                                                <i style={u(`width: ${Ue?.bd ?? ''}%`)} />
                                                <span>{Ue?.bs}</span>
                                                <span className="up">{Ue?.bp}</span>
                                              </div>
                                              <div className="vb-half ask">
                                                <i style={u(`width: ${Ue?.ad ?? ''}%`)} />
                                                <span className="down">{Ue?.ap}</span>
                                                <span>{Ue?.as}</span>
                                              </div>
                                            </div>
                                          </Fragment>
                                        ))}
                                        <div className="md-sel-foot num">
                                          <span>
                                            {'Spread '}
                                            {s.wd?.sel?.spread}
                                          </span>
                                          <span>{s.wd?.sel?.footR}</span>
                                        </div>
                                      </>
                                    ) : null}
                                    {s.wd?.selSpecs ? (
                                      <>
                                        <dl className="md-specs num">
                                          {(s.wd?.sel?.specs || []).map((Ue, es) => (
                                            <Fragment key={es}>
                                              <div>
                                                <dt>{Ue?.k}</dt>
                                                <dd>{Ue?.v}</dd>
                                              </div>
                                            </Fragment>
                                          ))}
                                        </dl>
                                      </>
                                    ) : null}
                                    <button
                                      type="button"
                                      className="btn btn-primary md-trade"
                                      onClick={s.wd?.sel?.trade}
                                    >
                                      {'Trade '}
                                      {s.wd?.sym}
                                      {' on '}
                                      {s.wd?.sel?.name}
                                    </button>
                                  </div>
                                </aside>
                              </div>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </Fragment>
                  )
                })}
                {s.noW ? (
                  <>
                    <div className="dock-empty">
                      <b>No markets match</b>
                      <span>Try a ticker like ETH, US500 or Gold.</span>
                    </div>
                  </>
                ) : null}
              </div>
              <div className="wlist pc-list">
                {(s.wrowsP || []).map((t, m) => (
                  <Fragment key={m}>
                    <button type="button" className="wrow-m" onClick={t?.toggle}>
                      <span className="av">
                        <img className="logo" src={t?.logo} alt="" />
                        <span className="av-badges">
                          {(t?.venuesM || []).map((M, ke) => (
                            <Fragment key={ke}>
                              <img className="av-badge" src={M?.logo} data-venue="1" alt={M?.name} title={M?.name} />
                            </Fragment>
                          ))}
                        </span>
                      </span>
                      <span className="wname">
                        <b className="hm-t2">
                          <span className="hm-tk">
                            {t?.sym}
                            {s.sfx}
                          </span>
                          <span className="lev">{t?.lev}</span>
                        </b>
                        <small className="num">
                          <span>
                            {t?.vol}
                            {' Vol'}
                          </span>
                        </small>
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
                        <span>${t?.price}</span>
                        <small className={t?.dir}>{t?.chgText}</small>
                      </span>
                    </button>
                  </Fragment>
                ))}
              </div>
              <div className="pgx num">
                <span className="ac-tfl">
                  <div className="dd ac-dd">
                    <button
                      type="button"
                      className={s.mw?.tdd?.mcat?.btnCls}
                      aria-haspopup="listbox"
                      aria-expanded={s.mw?.tdd?.mcat?.openStr}
                      aria-label={s.mw?.tdd?.mcat?.label}
                      onClick={s.mw?.tdd?.mcat?.toggle}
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
                        <path d={s.mw?.tdd?.mcat?.ic} />
                      </svg>
                      <span>{s.mw?.tdd?.mcat?.cur}</span>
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
                    {s.mw?.tdd?.mcat?.open ? (
                      <>
                        <button
                          type="button"
                          className="dd-scrim"
                          aria-label="Close"
                          onClick={s.mw?.tdd?.mcat?.close}
                        />
                        <div className="dd-menu ac-menu" role="listbox" aria-label={s.mw?.tdd?.mcat?.label}>
                          {(s.mw?.tdd?.mcat?.opts || []).map((t, m) => (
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
                <span className="pgx-t">{s.wrowsPager?.text}</span>
                <span className="pgx-c">
                  <button
                    type="button"
                    className="pgx-a"
                    aria-label="Previous page"
                    disabled={!!s.wrowsPager?.prevDis}
                    onClick={s.wrowsPager?.prev}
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
                  {(s.wrowsPager?.nums || []).map((t, m) => (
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
                    disabled={!!s.wrowsPager?.nextDis}
                    onClick={s.wrowsPager?.next}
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
          </>
        ) : null}
        {s.viewExchanges ? (
          <>
            <section className="mw-card snap-card mw-tablecard vx-card" data-snap="venues-table">
              <div className="mw-card-h">
                <div>
                  <h2 className="h-i">
                    Venues
                    <button type="button" className="ib" aria-label={s.wth?.vHelp} data-tip={s.wth?.vHelp}>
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
                  <p>{s.mwTableSub?.venues}</p>
                </div>
                <div className="mw-card-a">
                  <label className="search wsearch">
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
                      placeholder="Search venues"
                      enterKeyHint="search"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck="false"
                      aria-label="Search venues"
                      value={s.wq ?? ''}
                      onChange={s.onWq}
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
                    <span>Snapshot</span>
                  </button>
                </div>
              </div>
              <div className="wt wt-ex vx num" role="table" aria-label="Venues">
                <div className="wt-row wt-head" role="row">
                  <div role="columnheader">
                    <span className="rk">#</span>Venue
                  </div>
                  <div role="columnheader">Markets</div>
                  <div role="columnheader">{s.wth?.vOi}</div>
                  <div role="columnheader">24h Volume (USD)</div>
                  <div role="columnheader">30D (%)</div>
                  <div role="columnheader">{s.wth?.vShare}</div>
                  <div role="columnheader">{s.wth?.vFund}</div>
                  <div role="columnheader">Feed</div>
                </div>
                {(s.exListP || []).map((t, m) => {
                  return (
                    <Fragment key={m}>
                      <div className={`wt-group ${t?.groupCls ?? ''}`} role="rowgroup">
                        <div className="wt-row" role="row">
                          <div role="cell">
                            <span className="rk num">{t?.num}</span>
                            <button
                              type="button"
                              className="wasset vx-btn"
                              aria-expanded={t?.isOpen}
                              onClick={t?.toggle}
                            >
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
                              <img className="logo sm" src={t?.logo} data-venue="1" alt="" />
                              <span className="wname">
                                <b>
                                  {t?.name}
                                  <span className="lev xtype">{t?.type}</span>
                                </b>
                                <small>{t?.host}</small>
                              </span>
                            </button>
                          </div>
                          <div role="cell">{t?.markets}</div>
                          <div role="cell">{t?.oiN}</div>
                          <div role="cell">{t?.volN}</div>
                          <div role="cell" className={t?.d30Cls}>
                            {t?.d30}
                          </div>
                          <div role="cell">
                            <span className="vx-sh">
                              <em>{t?.shareN}</em>
                              <i>
                                <b style={u(`width: ${t?.shareW ?? ''}%; background: ${t?.color ?? ''}`)} />
                              </i>
                            </span>
                          </div>
                          <div role="cell">
                            <span className={t?.fMinCls}>{t?.fMinN}</span>
                            {t?.fTo}
                            {t?.fMaxN}
                          </div>
                          <div role="cell">
                            <span className="feedc r">
                              <span className={t?.dotCls} />
                              {t?.status}
                              {', '}
                              <span className={t?.latCls}>{t?.lat}</span>
                            </span>
                          </div>
                        </div>
                        {t != null && t.isOpen ? (
                          <>
                            <div className="vx-detail">
                              <div className="vx-oi">
                                <span className="vx-k">{s.wth?.vOi}</span>
                                <b className="num">{t?.oiN}</b>
                                <span className={`num vx-chg ${t?.chgCls ?? ''}`}>
                                  {t?.chg}
                                  {' in 30 days'}
                                </span>
                                <svg
                                  className="vx-spark"
                                  viewBox="0 0 100 28"
                                  preserveAspectRatio="none"
                                  aria-hidden="true"
                                >
                                  <path d={t?.area} fillOpacity="0.12" style={u(`fill: ${t?.sparkCol ?? ''}`)} />
                                  <path
                                    d={t?.spark}
                                    strokeWidth="1.8"
                                    vectorEffect="non-scaling-stroke"
                                    style={u(`fill: none; stroke: ${t?.sparkCol ?? ''}`)}
                                  />
                                </svg>
                                <span className="vx-k">Last 60 days</span>
                              </div>
                              <dl className="vx-grid num">
                                <div>
                                  <dt>{s.wth?.vTurn}</dt>
                                  <dd>{t?.turnN}</dd>
                                </div>
                                <div>
                                  <dt>{s.wth?.vLs}</dt>
                                  <dd className={t?.lsCls}>{t?.ls}</dd>
                                </div>
                                <div>
                                  <dt>{s.wth?.vFundK}</dt>
                                  <dd className={t?.fundCls}>{t?.funding}</dd>
                                </div>
                                <div>
                                  <dt>{s.wth?.vLiq}</dt>
                                  <dd>{t?.liqN}</dd>
                                </div>
                                <div>
                                  <dt>{s.wth?.vTop}</dt>
                                  <dd className="vx-mk">
                                    <img className="logo xxs" src={t?.topOiLogo} alt="" />
                                    {t?.topOi}
                                  </dd>
                                </div>
                                <div>
                                  <dt>Top by Volume</dt>
                                  <dd className="vx-mk">
                                    <img className="logo xxs" src={t?.topVolLogo} alt="" />
                                    {t?.topVol}
                                  </dd>
                                </div>
                                <div>
                                  <dt>Chain</dt>
                                  <dd>{t?.chain}</dd>
                                </div>
                                <div>
                                  <dt>Updated</dt>
                                  <dd>{t?.updated}</dd>
                                </div>
                              </dl>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </Fragment>
                  )
                })}
                {s.noEx ? (
                  <>
                    <div className="dock-empty">
                      <b>No venues match</b>
                      <span>Try Binance, DEX or Arbitrum.</span>
                    </div>
                  </>
                ) : null}
              </div>
              <div className="wlist vx-list">
                {(s.exListP || []).map((t, m) => {
                  return (
                    <Fragment key={m}>
                      <div className={`vx-m ${t?.groupCls ?? ''}`}>
                        <button type="button" className="wrow-m xrow-m" aria-expanded={t?.isOpen} onClick={t?.toggle}>
                          <img className="logo" src={t?.logo} data-venue="1" alt="" />
                          <span className="wname">
                            <b>
                              {t?.name}
                              <span className="lev xtype">{t?.type}</span>
                            </b>
                            <small className="num">
                              {t?.markets}
                              {' markets, '}
                              {t?.shareN}% of OI
                            </small>
                          </span>
                          <span className="mk-price num">
                            <span>{t?.oi}</span>
                            <small className={t?.chgCls}>{t?.chg}</small>
                          </span>
                        </button>
                        {t != null && t.isOpen ? (
                          <>
                            <div className="vx-detail">
                              <div className="vx-oi">
                                <span className="vx-k">{s.wth?.vOi}</span>
                                <b className="num">{t?.oiN}</b>
                                <span className={`num vx-chg ${t?.chgCls ?? ''}`}>
                                  {t?.chg}
                                  {' in 30 days'}
                                </span>
                                <svg
                                  className="vx-spark"
                                  viewBox="0 0 100 28"
                                  preserveAspectRatio="none"
                                  aria-hidden="true"
                                >
                                  <path d={t?.area} fillOpacity="0.12" style={u(`fill: ${t?.sparkCol ?? ''}`)} />
                                  <path
                                    d={t?.spark}
                                    strokeWidth="1.8"
                                    vectorEffect="non-scaling-stroke"
                                    style={u(`fill: none; stroke: ${t?.sparkCol ?? ''}`)}
                                  />
                                </svg>
                                <span className="vx-k">Last 60 days</span>
                              </div>
                              <dl className="vx-grid num">
                                <div>
                                  <dt>{s.wth?.vTurn}</dt>
                                  <dd>{t?.turnN}</dd>
                                </div>
                                <div>
                                  <dt>{s.wth?.vLs}</dt>
                                  <dd className={t?.lsCls}>{t?.ls}</dd>
                                </div>
                                <div>
                                  <dt>{s.wth?.vFundK}</dt>
                                  <dd className={t?.fundCls}>{t?.funding}</dd>
                                </div>
                                <div>
                                  <dt>{s.wth?.vLiq}</dt>
                                  <dd>{t?.liqN}</dd>
                                </div>
                                <div>
                                  <dt>{s.wth?.vTop}</dt>
                                  <dd className="vx-mk">
                                    <img className="logo xxs" src={t?.topOiLogo} alt="" />
                                    {t?.topOi}
                                  </dd>
                                </div>
                                <div>
                                  <dt>Top by Volume</dt>
                                  <dd className="vx-mk">
                                    <img className="logo xxs" src={t?.topVolLogo} alt="" />
                                    {t?.topVol}
                                  </dd>
                                </div>
                                <div>
                                  <dt>Chain</dt>
                                  <dd>{t?.chain}</dd>
                                </div>
                                <div>
                                  <dt>Updated</dt>
                                  <dd>{t?.updated}</dd>
                                </div>
                              </dl>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </Fragment>
                  )
                })}
              </div>
              <div className="pgx num">
                <span className="ac-tfl">
                  <div className="dd ac-dd">
                    <button
                      type="button"
                      className={s.mw?.tdd?.vtype?.btnCls}
                      aria-haspopup="listbox"
                      aria-expanded={s.mw?.tdd?.vtype?.openStr}
                      aria-label={s.mw?.tdd?.vtype?.label}
                      onClick={s.mw?.tdd?.vtype?.toggle}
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
                        <path d={s.mw?.tdd?.vtype?.ic} />
                      </svg>
                      <span>{s.mw?.tdd?.vtype?.cur}</span>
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
                    {s.mw?.tdd?.vtype?.open ? (
                      <>
                        <button
                          type="button"
                          className="dd-scrim"
                          aria-label="Close"
                          onClick={s.mw?.tdd?.vtype?.close}
                        />
                        <div className="dd-menu ac-menu" role="listbox" aria-label={s.mw?.tdd?.vtype?.label}>
                          {(s.mw?.tdd?.vtype?.opts || []).map((t, m) => (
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
                <span className="pgx-t">{s.exPager?.text}</span>
                <span className="pgx-c">
                  <button
                    type="button"
                    className="pgx-a"
                    aria-label="Previous page"
                    disabled={!!s.exPager?.prevDis}
                    onClick={s.exPager?.prev}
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
                  {(s.exPager?.nums || []).map((t, m) => (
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
                    disabled={!!s.exPager?.nextDis}
                    onClick={s.exPager?.next}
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
          </>
        ) : null}
        {s.viewFunding ? (
          <>
            <section className="mw-card snap-card mw-tablecard" data-snap="funding-grid">
              <div className="mw-card-h">
                <div>
                  <h2 className="h-i">
                    Funding by Market and Venue
                    <button
                      type="button"
                      className="ib"
                      aria-label="The funding rate for each market on each venue. Blue means longs pay shorts, red means shorts pay longs. Ranked by spread: go long where funding is cheapest and short where it is highest to collect it."
                      data-tip="The funding rate for each market on each venue. Blue means longs pay shorts, red means shorts pay longs. Ranked by spread: go long where funding is cheapest and short where it is highest to collect it."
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
                  <p>{s.mwTableSub?.funding}</p>
                </div>
                <div className="mw-card-a">
                  <label className="search wsearch">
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
                      value={s.wq ?? ''}
                      onChange={s.onWq}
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
                    <span>Snapshot</span>
                  </button>
                </div>
              </div>
              <div className="fm-cards" role="list" aria-label="Funding by market">
                {(s.fmRowsP || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className={`fmc ${t?.openCls ?? ''}`} role="listitem">
                      <button type="button" className="fmc-tap" aria-expanded={t?.isOpen} onClick={t?.toggle}>
                        <span className="fmc-top">
                          <span className="rk num">{t?.num}</span>
                          <img className="logo" src={t?.logo} alt="" />
                          <b>{t?.sym}-PERP</b>
                          <span className="fmc-spread num">
                            <small>Spread</small>
                            {t?.spread}
                          </span>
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
                        </span>
                        <span className="fmc-carry">
                          <span>
                            {'Long on '}
                            <img className="logo xxs" src={t?.longLogo} data-venue="1" alt="" />
                            {t?.longName}
                          </span>
                          <span>
                            {'Short on '}
                            <img className="logo xxs" src={t?.shortLogo} data-venue="1" alt="" />
                            {t?.shortName}
                          </span>
                          <span className="fmc-c10 num">
                            {t?.carry}
                            {' USD a year on 10K'}
                          </span>
                        </span>
                      </button>
                      {t != null && t.isOpen ? (
                        <>
                          <div className="fmc-rates num">
                            {(t?.cells || []).map((M, ke) => (
                              <Fragment key={ke}>
                                <span className={M?.mcls}>
                                  <img className="logo" src={M?.logo} data-venue="1" alt={M?.vn} />
                                  <span
                                    className="fchip"
                                    style={u(`background: ${M?.bg ?? ''}; color: ${M?.fg ?? ''}`)}
                                  >
                                    {M?.v}
                                  </span>
                                </span>
                              </Fragment>
                            ))}
                          </div>
                        </>
                      ) : null}
                    </div>
                  </Fragment>
                ))}
              </div>
              <div className="xscroll fm-wrap">
                <div className="fm num" role="table" aria-label="Funding by market and exchange">
                  <div className="fm-row fm-head" role="row">
                    <div role="columnheader">
                      <span className="rk">#</span>Market
                    </div>
                    {(s.fmHead || []).map((t, m) => (
                      <Fragment key={m}>
                        <div role="columnheader">
                          <img className="logo xs" src={t?.logo} alt="" />
                          <span>{t?.name}</span>
                        </div>
                      </Fragment>
                    ))}
                    <div role="columnheader">Spread</div>
                    <div role="columnheader">Carry on 10K (USD)</div>
                    <div role="columnheader">Best Carry</div>
                  </div>
                  {(s.fmRowsP || []).map((t, m) => (
                    <Fragment key={m}>
                      <div className="fm-row" role="row">
                        <div role="cell">
                          <span className="xcell">
                            <span className="rk num">{t?.num}</span>
                            <img className="logo xs" src={t?.logo} alt="" />
                            <b>{t?.sym}</b>
                          </span>
                        </div>
                        {(t?.cells || []).map((M, ke) => (
                          <Fragment key={ke}>
                            <div role="cell">
                              <span className="fchip" style={u(`background: ${M?.bg ?? ''}; color: ${M?.fg ?? ''}`)}>
                                {M?.v}
                              </span>
                            </div>
                          </Fragment>
                        ))}
                        <div role="cell">
                          <b>{t?.spread}</b>
                        </div>
                        <div role="cell">{t?.carry}</div>
                        <div role="cell">
                          <span className="carry2">
                            <span>
                              {'Long '}
                              <img className="logo xxs" src={t?.longLogo} data-venue="1" alt="" />
                              {t?.longName}
                            </span>
                            <span>
                              {'Short '}
                              <img className="logo xxs" src={t?.shortLogo} data-venue="1" alt="" />
                              {t?.shortName}
                            </span>
                          </span>
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div className="pgx num">
                <span className="ac-tfl">
                  <div className="ac-seg" role="group" aria-label={s.mw?.tdd?.rate?.label}>
                    {(s.mw?.tdd?.rate?.items || []).map((t, m) => (
                      <Fragment key={m}>
                        <button
                          type="button"
                          className={t?.cls}
                          aria-pressed={t?.pressed}
                          aria-label={t?.aria}
                          title={t?.aria}
                          onClick={t?.pick}
                        >
                          {t != null && t.hasIc ? (
                            <>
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
                            </>
                          ) : null}
                          {t != null && t.hasTxt ? (
                            <>
                              <span>{t?.txt}</span>
                            </>
                          ) : null}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <div className="dd ac-dd">
                    <button
                      type="button"
                      className={s.mw?.tdd?.fcat?.btnCls}
                      aria-haspopup="listbox"
                      aria-expanded={s.mw?.tdd?.fcat?.openStr}
                      aria-label={s.mw?.tdd?.fcat?.label}
                      onClick={s.mw?.tdd?.fcat?.toggle}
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
                        <path d={s.mw?.tdd?.fcat?.ic} />
                      </svg>
                      <span>{s.mw?.tdd?.fcat?.cur}</span>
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
                    {s.mw?.tdd?.fcat?.open ? (
                      <>
                        <button
                          type="button"
                          className="dd-scrim"
                          aria-label="Close"
                          onClick={s.mw?.tdd?.fcat?.close}
                        />
                        <div className="dd-menu ac-menu" role="listbox" aria-label={s.mw?.tdd?.fcat?.label}>
                          {(s.mw?.tdd?.fcat?.opts || []).map((t, m) => (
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
                <span className="pgx-t">{s.fmPager?.text}</span>
                <span className="pgx-c">
                  <button
                    type="button"
                    className="pgx-a"
                    aria-label="Previous page"
                    disabled={!!s.fmPager?.prevDis}
                    onClick={s.fmPager?.prev}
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
                  {(s.fmPager?.nums || []).map((t, m) => (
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
                    disabled={!!s.fmPager?.nextDis}
                    onClick={s.fmPager?.next}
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
          </>
        ) : null}
      </div>
    </section>
  )
}
