import { Fragment } from 'react'
export function InAppBrowser({ view: s }) {
  return s.iab?.open ? (
    <>
      <button type="button" className="iab-scrim" aria-label="Close" onClick={s.iab?.close} />
      <div className="iab sf" role="dialog" aria-label={s.iab?.siteName}>
        <div className="sf-top">
          <button type="button" className="sf-done" onClick={s.iab?.close}>
            Done
          </button>
          <div className="sf-nav-d">
            <button type="button" className="sf-ic" aria-label="Back" disabled={!!s.iab?.backDis} onClick={s.iab?.back}>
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
            <button
              type="button"
              className="sf-ic"
              aria-label="Forward"
              disabled={!!s.iab?.fwdDis}
              onClick={s.iab?.fwd}
            >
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
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
          <div className="sf-field">
            <button type="button" className="sf-aa" aria-label="Text size" onClick={s.iab?.cycleText}>
              <span>A</span>A
            </button>
            <span className="sf-url">
              <svg
                width="11"
                height="11"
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
                <rect x="5" y="11" width="14" height="10" rx="1" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <span>{s.iab?.domain}</span>
            </span>
            <button type="button" className="sf-ic sm" aria-label="Reload" onClick={s.iab?.reload}>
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
                <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                <path d="M20 4v7h-7" />
              </svg>
            </button>
          </div>
          <div className="sf-acts-d">
            <button type="button" className="sf-ic" aria-label="Share" onClick={s.iab?.share}>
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
                <path d="M12 15V3" />
                <path d="m7 8 5-5 5 5" />
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
              </svg>
            </button>
            <button type="button" className="sf-ic" aria-label="Copy link" onClick={s.iab?.copy}>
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
                <rect x="9" y="9" width="12" height="12" rx="1" />
                <path d="M5 15V5a2 2 0 0 1 2-2h10" />
              </svg>
            </button>
          </div>
        </div>
        <div className={s.iab?.progCls} aria-hidden="true">
          <i />
        </div>
        <div className="iab-body">
          {s.iab?.isReader ? (
            <>
              <article className={s.iab?.rdCls}>
                <div className="rd-src">
                  <span className="rd-src-ic">{s.iab?.srcIni}</span>
                  <span>
                    <b>{s.iab?.siteName}</b>
                    <small>
                      {s.iab?.date}
                      {' · '}
                      {s.iab?.readTime}
                    </small>
                  </span>
                </div>
                <h1>{s.iab?.title}</h1>
                <p className="rd-lede">{s.iab?.lede}</p>
                {(s.iab?.paras || []).map((t, m) => (
                  <Fragment key={m}>
                    <p>{t}</p>
                  </Fragment>
                ))}
                <div className="rd-assets">
                  <span>In this story</span>
                  {(s.iab?.assets || []).map((t, m) => (
                    <Fragment key={m}>
                      <div className="rd-asset">
                        <img className="logo" src={t?.logo} alt="" />
                        <span>
                          <b>
                            {t?.sym}
                            {s.sfx}
                          </b>
                          <small className="num">
                            ${t?.price} <span className={t?.dir}>{t?.chg}</span>
                          </small>
                        </span>
                        <button type="button" className="btn btn-primary" onClick={t?.trade}>
                          Trade
                        </button>
                      </div>
                    </Fragment>
                  ))}
                </div>
                <button type="button" className="rd-visit" onClick={s.iab?.visit}>
                  {'Visit '}
                  {s.iab?.siteName}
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
              </article>
            </>
          ) : null}
          {s.iab?.isPost ? (
            <>
              <article className={s.iab?.rdCls}>
                <div className="rd-post">
                  <img className="post-av" src={s.iab?.avatar} alt="" />
                  <span>
                    <b>{s.iab?.name}</b>
                    <small>
                      {s.iab?.handle}
                      {' · '}
                      {s.iab?.platform}
                      {' · '}
                      {s.iab?.date}
                    </small>
                  </span>
                </div>
                <p className="rd-posttext">{s.iab?.text}</p>
                <div className="post-foot num">
                  <span className={s.iab?.tagCls}>{s.iab?.tag}</span>
                  <span>
                    {s.iab?.likes}
                    {' likes'}
                  </span>
                  <span>
                    {s.iab?.replies}
                    {' replies'}
                  </span>
                </div>
                <h3 className="rd-h3">Replies</h3>
                {(s.iab?.thread || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="rd-reply">
                      <img className="post-av sm" src={t?.avatar} alt="" />
                      <span>
                        <b>{t?.handle}</b>
                        <small>{t?.ago}</small>
                        <span>{t?.text}</span>
                      </span>
                    </div>
                  </Fragment>
                ))}
                <div className="rd-assets">
                  {(s.iab?.assets || []).map((t, m) => (
                    <Fragment key={m}>
                      <div className="rd-asset">
                        <img className="logo" src={t?.logo} alt="" />
                        <span>
                          <b>
                            {t?.sym}
                            {s.sfx}
                          </b>
                          <small className="num">
                            ${t?.price} <span className={t?.dir}>{t?.chg}</span>
                          </small>
                        </span>
                        <button type="button" className="btn btn-primary" onClick={t?.trade}>
                          Trade
                        </button>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </article>
            </>
          ) : null}
          {s.iab?.isWeb ? (
            <>
              {s.iab?.canLoad ? (
                <>
                  <iframe
                    className="iab-frame"
                    src={s.iab?.frameSrc}
                    title={s.iab?.siteName}
                    referrerPolicy="no-referrer"
                    sandbox="allow-scripts allow-popups allow-forms"
                  />
                </>
              ) : null}
              {s.iab?.noLoad ? (
                <>
                  <div className="iab-off">
                    <span className="iab-off-ic">
                      <svg
                        width="11"
                        height="11"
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
                        <rect x="5" y="11" width="14" height="10" rx="1" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                      </svg>
                    </span>
                    <b>{s.iab?.domain}</b>
                    <p>
                      Pages open right here through the OpenFutures browser in the live app. This preview runs in a
                      sandbox that can't reach other websites, so the page can't be shown here.
                    </p>
                    <button type="button" className="hm-act" onClick={s.iab?.copy}>
                      Copy link
                    </button>
                  </div>
                </>
              ) : null}
            </>
          ) : null}
        </div>
        <div className="sf-bottom">
          <button type="button" className="sf-ic" aria-label="Back" disabled={!!s.iab?.backDis} onClick={s.iab?.back}>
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
          <button type="button" className="sf-ic" aria-label="Forward" disabled={!!s.iab?.fwdDis} onClick={s.iab?.fwd}>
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
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          <button type="button" className="sf-ic" aria-label="Share" onClick={s.iab?.share}>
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
              <path d="M12 15V3" />
              <path d="m7 8 5-5 5 5" />
              <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
            </svg>
          </button>
          <button type="button" className="sf-ic" aria-label="Copy link" onClick={s.iab?.copy}>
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
              <rect x="9" y="9" width="12" height="12" rx="1" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
          </button>
        </div>
      </div>
    </>
  ) : null
}
