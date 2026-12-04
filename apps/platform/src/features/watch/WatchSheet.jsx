import { Fragment } from 'react'
import { styleFromCss as u } from '../../lib/styleFromCss'

export function WatchSheet({ view: s }) {
  return s.wsheetOpen ? (
    <>
      <div className="wsheet" role="dialog" aria-label={`${s.wd?.name ?? ''} across exchanges`}>
        <span className="grab" aria-hidden="true" />
        <div className="wsheet-head">
          <img className="logo sm" src={s.wd?.logo} alt="" />
          <div>
            <b>{s.wd?.sym}</b>
            <small className="num">
              ${s.wd?.vwap} <span className={s.wd?.dir}>{s.wd?.chgText}</span>
            </small>
          </div>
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
          <button type="button" className="btn btn-icon sm" aria-label="Close" onClick={s.closeAll}>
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
        <div className="md">
          <div className="md-main">
            <dl className="md-stats num">
              {(s.wd?.stats || []).map((t, m) => (
                <Fragment key={m}>
                  <div>
                    <dt>{t?.label}</dt>
                    <dd className={t?.cls}>{t?.value}</dd>
                  </div>
                </Fragment>
              ))}
            </dl>
            <div className="md-chart-head">
              <div className="md-ct">
                <span>{s.wd?.chart?.title}</span>
                <b className={`num ${s.wd?.chart?.valCls ?? ''}`}>{s.wd?.chart?.value}</b>
              </div>
              <div className="ttg seg-sm" role="group" aria-label="Chart">
                {(s.wdmetrics || []).map((t, m) => (
                  <Fragment key={m}>
                    <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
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
              {(s.wd?.chart?.lines || []).map((t, m) => (
                <Fragment key={m}>
                  <svg className="lc-svg" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                    <path d={t?.area} style={u(`fill: ${t?.fill ?? ''}`)} />
                    <path
                      d={t?.d}
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                      style={u(`fill: none; stroke: ${t?.c ?? ''}`)}
                    />
                  </svg>
                </Fragment>
              ))}
              <svg className="lc-svg" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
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
                    {(s.wd?.chart?.tip?.rows || []).map((t, m) => (
                      <Fragment key={m}>
                        <div className="tip-r">
                          <span>
                            <i style={u(`background: ${t?.color ?? ''}`)} />
                            {t?.name}
                          </span>
                          <span>{t?.val}</span>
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
              {(s.wd?.chart?.x || []).map((t, m) => (
                <Fragment key={m}>
                  <span>{t?.t}</span>
                </Fragment>
              ))}
            </div>
            <div className="md-legend num">
              {(s.wd?.chart?.legend || []).map((t, m) => (
                <Fragment key={m}>
                  <span>
                    <i style={u(`background: ${t?.c ?? ''}`)} />
                    {t?.label}
                    <b>{t?.value}</b>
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
              {(s.wd?.ex || []).map((t, m) => (
                <Fragment key={m}>
                  <button type="button" className={t?.cls} aria-pressed={t?.selected} onClick={t?.pick}>
                    <img className="logo sm" src={t?.logo} data-venue="1" alt="" />
                    <span className="mx-name">
                      <b>{t?.name}</b>
                      <small>{t?.native}</small>
                    </span>
                    <span className="mx-num num">
                      <b>{t?.price}</b>
                      <small className={t?.fundCls}>{t?.fund}</small>
                    </span>
                    <span className="mx-share num">
                      <i>
                        <span style={u(`width: ${t?.share ?? ''}%`)} />
                      </i>
                      <small>{t?.shareText}</small>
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
                  {(s.wdsel || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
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
                  {(s.wd?.sel?.book || []).map((t, m) => (
                    <Fragment key={m}>
                      <div className="vb-row num">
                        <div className="vb-half bid">
                          <i style={u(`width: ${t?.bd ?? ''}%`)} />
                          <span>{t?.bs}</span>
                          <span className="up">{t?.bp}</span>
                        </div>
                        <div className="vb-half ask">
                          <i style={u(`width: ${t?.ad ?? ''}%`)} />
                          <span className="down">{t?.ap}</span>
                          <span>{t?.as}</span>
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
                    {(s.wd?.sel?.specs || []).map((t, m) => (
                      <Fragment key={m}>
                        <div>
                          <dt>{t?.k}</dt>
                          <dd>{t?.v}</dd>
                        </div>
                      </Fragment>
                    ))}
                  </dl>
                </>
              ) : null}
              <button type="button" className="btn btn-primary md-trade" onClick={s.wd?.sel?.trade}>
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
  ) : null
}
