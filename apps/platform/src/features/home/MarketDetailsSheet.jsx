import { Fragment } from 'react'
export function MarketDetailsSheet({ view: s }) {
  return s.home?.det?.open ? (
    <>
      <button type="button" className="hd-scrim" aria-label="Close details" onClick={s.home?.det?.close} />
      <div className="hd-sheet" role="dialog" aria-label={`${s.home?.det?.title ?? ''} details`}>
        <span className="hm-grab" aria-hidden="true" />
        <div className="hd-head">
          <img className="logo" src={s.home?.det?.logo} alt="" />
          <div className="hd-id">
            <b>
              {s.home?.det?.title}
              {s.home?.det?.hasLev ? (
                <>
                  <span className="lev">{s.home?.det?.lev}</span>
                </>
              ) : null}
            </b>
            <small>
              <span className={`dir ${s.home?.det?.sideCls ?? ''}`}>{s.home?.det?.side}</span>
              <img className="logo xxs" src={s.home?.det?.venueLogo} data-venue="1" alt="" />
              {s.home?.det?.venue}
            </small>
          </div>
          <button type="button" className="hm-ibtn" aria-label="Close" onClick={s.home?.det?.close}>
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
          <span>{s.home?.det?.heroLabel}</span>
          <b className={s.home?.det?.heroCls}>{s.home?.det?.hero}</b>
          <small className={s.home?.det?.heroCls}>{s.home?.det?.heroSub}</small>
        </div>
        <dl className="hd-grid num">
          {(s.home?.det?.rows || []).map((t, m) => (
            <Fragment key={m}>
              <div>
                <dt>{t?.k}</dt>
                <dd>{t?.v}</dd>
              </div>
            </Fragment>
          ))}
        </dl>
        <div className={s.home?.det?.actCls}>
          <button type="button" className="hm-act hd-share" aria-label="Share" onClick={s.home?.det?.share}>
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
          {s.home?.det?.hasTpsl ? (
            <>
              <button type="button" className="hm-act" onClick={s.home?.det?.tpsl}>
                TP / SL
              </button>
            </>
          ) : null}
          <button type="button" className="hm-act" onClick={s.home?.det?.goMarket}>
            Open
          </button>
          {s.home?.det?.hasPrimary ? (
            <>
              <button type="button" className="hm-act danger" onClick={s.home?.det?.primary}>
                {s.home?.det?.primaryLabel}
              </button>
            </>
          ) : null}
        </div>
      </div>
    </>
  ) : null
}
