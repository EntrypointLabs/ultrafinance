import { Fragment } from 'react'
import { styleFromCss as u } from '../../lib/styleFromCss'

export function Onboarding({ view: s }) {
  return s.ob?.open ? (
    <>
      <div className="ob-scrim" aria-hidden="true" />
      <section className="onb" role="dialog" aria-modal="true" aria-label="Welcome to OpenFutures">
        {s.ob?.isTerms ? (
          <>
            <div className="ob-terms">
              <span className="ob-mark">
                <svg width="26" height="26" viewBox="-6 -6 112 112" aria-hidden="true">
                  <path
                    className="bmark-g"
                    fillRule="evenodd"
                    d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                  />
                </svg>
              </span>
              <h2>Welcome to OpenFutures</h2>
              <p className="ob-sub">Before you trade, please review and accept the following.</p>
              <button
                type="button"
                className={s.ob?.t1Cls}
                role="checkbox"
                aria-checked={s.ob?.t1Str}
                onClick={s.ob?.toggleT1}
              >
                <span className="ob-box">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    strokeWidth="3"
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
                </span>
                <span>
                  {'I have read and agree to the '}
                  <a href="#" onClick={s.ob?.openTerms}>
                    Terms of Use
                  </a>
                  {' and '}
                  <a href="#" onClick={s.ob?.openPrivacy}>
                    Privacy Policy
                  </a>
                  , and I understand that perpetual futures carry a high risk of loss.
                </span>
              </button>
              <button
                type="button"
                className={s.ob?.t2Cls}
                role="checkbox"
                aria-checked={s.ob?.t2Str}
                onClick={s.ob?.toggleT2}
              >
                <span className="ob-box">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    strokeWidth="3"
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
                </span>
                <span>
                  {'I accept the use of essential cookies, as described in the '}
                  <a href="#" onClick={s.ob?.openCookies}>
                    Cookie Policy
                  </a>
                  .
                </span>
              </button>
              {s.ob?.declined ? (
                <>
                  <p className="ob-note">
                    OpenFutures needs both to open trading for you. You can read every policy first, then come back.
                  </p>
                </>
              ) : null}
              <div className="ob-actions">
                <button type="button" className="ob-btn ghost" onClick={s.ob?.decline}>
                  Decline
                </button>
                <button type="button" className="ob-btn primary" disabled={!!s.ob?.acceptDis} onClick={s.ob?.accept}>
                  Accept and continue
                </button>
              </div>
            </div>
          </>
        ) : null}
        {s.ob?.isTour ? (
          <>
            <div className="ob-top">
              <span className="ob-step num">{s.ob?.stepText}</span>
              <button type="button" className="ob-skip" onClick={s.ob?.skip}>
                Skip setup
              </button>
            </div>
            <div
              className="ob-viewport"
              id="ob-viewport"
              onPointerDown={s.ob?.down}
              onPointerMove={s.ob?.move}
              onPointerUp={s.ob?.up}
              onPointerCancel={s.ob?.up}
            >
              <div className="ob-track" id="ob-track" style={u(`--i: ${s.ob?.idx ?? ''}`)}>
                <div className="ob-slide" aria-hidden={s.ob?.h1}>
                  <div className="ob-art ob-art-route" aria-hidden="true">
                    <div className="oar-venues">
                      {(s.ob?.venues || []).map((t, m) => (
                        <Fragment key={m}>
                          <span className="oar-v">
                            <img className="logo" src={t?.logo} data-venue="1" alt="" />
                            <em className="num">{t?.px}</em>
                          </span>
                        </Fragment>
                      ))}
                    </div>
                    <div className="oar-lines">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="oar-best">
                      <span className="ob-mark sm">
                        <svg width="16" height="16" viewBox="-6 -6 112 112" aria-hidden="true">
                          <path
                            className="bmark-g"
                            fillRule="evenodd"
                            d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                          />
                        </svg>
                      </span>
                      <b>Best fill</b>
                      <span className="num">{s.ob?.bestName}</span>
                    </div>
                  </div>
                  <h2>Every Venue, One Ticket</h2>
                  <p>
                    OpenFutures compares price, fees and depth across Binance, OKX, Hyperliquid, Lighter, Variational
                    and dYdX for every order, then sends it to the cheapest one. One balance, one set of positions.
                  </p>
                </div>
                <div className="ob-slide" aria-hidden={s.ob?.h2}>
                  <div className="ob-art ob-art-panel">
                    <button
                      type="button"
                      className={s.ob?.routeCls}
                      role="switch"
                      aria-checked={s.ob?.routeStr}
                      onClick={s.ob?.toggleRoute}
                    >
                      <span>
                        <b>Smart routing</b>
                        <small>{s.ob?.routeSub}</small>
                      </span>
                      <span className="ob-sw" aria-hidden="true">
                        <i />
                      </span>
                    </button>
                    {s.ob?.routeOff ? (
                      <>
                        <p className="ob-lbl">Always trade on</p>
                        <div className="ob-venue-grid">
                          {(s.ob?.venuePick || []).map((t, m) => (
                            <Fragment key={m}>
                              <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                <img className="logo" src={t?.logo} data-venue="1" alt="" />
                                {t?.name}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    ) : null}
                  </div>
                  <h2>Routing Is Your Call</h2>
                  <p>
                    Smart routing is on by default. Turn it off to send every order to one venue you choose. Either way,
                    you can still pick a venue for a single order from the order panel.
                  </p>
                </div>
                <div className="ob-slide" aria-hidden={s.ob?.h3}>
                  <div className="ob-art ob-art-modes">
                    <button
                      type="button"
                      className={s.ob?.spotCls}
                      aria-pressed={s.ob?.spotStr}
                      onClick={s.ob?.pickSpot}
                    >
                      <span className="obm-ic">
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
                          <circle cx="12" cy="12" r="8.5" />
                          <path d="M14.6 9.4c-.5-.8-1.5-1.3-2.6-1.3-1.5 0-2.6.8-2.6 1.9 0 2.6 5.3 1.3 5.3 4 0 1.1-1.2 1.9-2.7 1.9-1.2 0-2.2-.5-2.7-1.3M12 6.6v1.5M12 15.9v1.5" />
                        </svg>
                      </span>
                      <b>Spot</b>
                      <small>Buy and hold the asset itself. No leverage.</small>
                    </button>
                    <button
                      type="button"
                      className={s.ob?.perpsCls}
                      aria-pressed={s.ob?.perpsStr}
                      onClick={s.ob?.pickPerps}
                    >
                      <span className="obm-ic">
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
                          <path d="M7 4v16M17 4v16" />
                          <rect x="4.5" y="8" width="5" height="7" rx="1" />
                          <rect x="14.5" y="6" width="5" height="9" rx="1" />
                        </svg>
                      </span>
                      <b>Perps</b>
                      <small>Go long or short with leverage.</small>
                    </button>
                  </div>
                  <h2>Pro or Prop</h2>
                  <p>
                    Pro trades your own balance. Prop trades capital from the OpenFutures Vault: pass an evaluation
                    within the loss limits, then keep 80% of profits. Anyone can supply the vault's liquidity. Switch
                    modes in the top bar.
                  </p>
                </div>
                <div className="ob-slide" aria-hidden={s.ob?.h4}>
                  <div className="ob-art ob-art-panel">
                    <p className="ob-lbl">Theme</p>
                    <div className="ob-themes">
                      {(s.ob?.themes || []).map((t, m) => (
                        <Fragment key={m}>
                          <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                            <i className={t?.sw} />
                            {t?.label}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <p className="ob-lbl">Start your watchlist</p>
                    <div className="ob-watch">
                      {(s.ob?.watch || []).map((t, m) => (
                        <Fragment key={m}>
                          <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                            <img className="logo" src={t?.logo} alt="" />
                            {t?.sym}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <h2>Make It Yours</h2>
                  <p>
                    Pick a look and the markets you want close at hand. Starred markets show up under Watchlist
                    everywhere.
                  </p>
                </div>
                <div className="ob-slide" aria-hidden={s.ob?.h5}>
                  <div className="ob-art ob-art-panel ob-summary">
                    {(s.ob?.summary || []).map((t, m) => (
                      <Fragment key={m}>
                        <div className="obs-row">
                          <span>{t?.k}</span>
                          <b>{t?.v}</b>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <h2>You Are All Set</h2>
                  <p>Everything here can be changed later in Settings, including replaying this introduction.</p>
                </div>
              </div>
            </div>
            <div className="ob-foot">
              <button
                type="button"
                className="ob-nav"
                aria-label="Previous"
                disabled={!!s.ob?.prevDis}
                onClick={s.ob?.prev}
              >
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
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <div className="ob-dots" role="tablist" aria-label="Steps">
                {(s.ob?.dots || []).map((t, m) => (
                  <Fragment key={m}>
                    <button
                      type="button"
                      role="tab"
                      className={t?.cls}
                      aria-label={t?.label}
                      aria-selected={t?.on}
                      onClick={t?.go}
                    />
                  </Fragment>
                ))}
              </div>
              {s.ob?.notLast ? (
                <>
                  <button type="button" className="ob-nav primary" aria-label="Next" onClick={s.ob?.next}>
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
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </>
              ) : null}
              {s.ob?.isLast ? (
                <>
                  <button type="button" className="ob-btn primary ob-finish" onClick={s.ob?.finish}>
                    Start trading
                  </button>
                </>
              ) : null}
            </div>
          </>
        ) : null}
      </section>
    </>
  ) : null
}
