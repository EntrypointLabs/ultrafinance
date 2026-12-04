import { Fragment } from 'react'
import { styleFromCss as u } from '../../lib/styleFromCss'

export function AssetDetailsSheet({ view: s }) {
  return s.asd?.open ? (
    <>
      <button type="button" className="fd-scrim" aria-label="Close" onClick={s.asd?.close} />
      <div className="fd-sheet asd" role="dialog" aria-label={`${s.asd?.name ?? ''} details`}>
        <span className="hm-grab" aria-hidden="true" />
        <div className="asd-head">
          <img className="logo" src={s.asd?.logo} alt="" />
          <div>
            <b>{s.asd?.name}</b>
            <span>
              {s.asd?.sym}
              {s.sfx}
              <span className="mi-cat">{s.asd?.cat}</span>
            </span>
          </div>
          <span className="asd-acts">
            <button
              type="button"
              className="btn btn-icon sm"
              aria-label={`Add ${s.asd?.sym ?? ''}${s.sfx ?? ''} to watchlist`}
              aria-pressed={s.asd?.favPressed}
              onClick={s.asd?.toggleFav}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
                style={u(`fill: ${s.asd?.favFill ?? ''}; stroke: currentColor`)}
              >
                <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" />
              </svg>
            </button>
            <button
              type="button"
              className="btn btn-icon sm"
              aria-label={`Share ${s.asd?.sym ?? ''}${s.sfx ?? ''}`}
              onClick={s.asd?.share}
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
            <button type="button" className="btn btn-icon sm" aria-label="Close" onClick={s.asd?.close}>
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
          </span>
        </div>
        <div className="asd-price num">
          <b>${s.asd?.price}</b>
          <span className={s.asd?.dir}>
            {s.asd?.chg}
            {' today'}
          </span>
        </div>
        <p className="mi-about">{s.asd?.about}</p>
        <dl className="mstat-grid num mi-grid">
          {(s.asd?.rows || []).map((t, m) => (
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
            {(s.asd?.venues || []).map((t, m) => (
              <Fragment key={m}>
                <img className="logo xs" src={t?.logo} data-venue="1" alt={t?.name} title={t?.name} />
              </Fragment>
            ))}
          </span>
        </div>
        <div className="mi-links">
          {(s.asd?.links || []).map((t, m) => (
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
        <div className="asd-cta">
          <button type="button" className="cta long" onClick={s.asd?.trade}>
            {'Trade '}
            {s.asd?.sym}
            {s.sfx}
          </button>
        </div>
      </div>
    </>
  ) : null
}
