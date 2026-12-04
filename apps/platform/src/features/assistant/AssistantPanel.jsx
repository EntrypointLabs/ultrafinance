import { Fragment } from 'react'
export function AssistantPanel({ view: s }) {
  return s.ai?.isOpen ? (
    <>
      <button type="button" className="ai-scrim" aria-label="Close assistant" onClick={s.ai?.close} />
      <section className={s.ai?.panelCls} role="dialog" aria-label="OpenFutures AI">
        <header className="ai-head">
          <button
            type="button"
            className="ai-chats-btn"
            aria-haspopup="menu"
            aria-expanded={s.ai?.menuOpenStr}
            onClick={s.ai?.toggleMenu}
          >
            <span>{s.ai?.title}</span>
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
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <span className="ai-head-r">
            <button type="button" className="ai-hb" aria-label="New chat" onClick={s.ai?.newChat}>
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
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            <button
              type="button"
              className="ai-hb ai-expand"
              aria-label={s.ai?.expandLabel}
              onClick={s.ai?.toggleExpand}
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
                <rect x="4" y="4" width="16" height="16" rx="1" />
                <path d="M4 15h16" />
              </svg>
            </button>
            <button type="button" className="ai-hb" aria-label="Minimize" onClick={s.ai?.close}>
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
                <path d="M5 12h14" />
              </svg>
            </button>
          </span>
          {s.ai?.menuOpen ? (
            <>
              <div className="ai-menu" role="menu">
                {(s.ai?.chats || []).map((t, m) => (
                  <Fragment key={m}>
                    <button type="button" role="menuitem" className={t?.cls} onClick={t?.pick}>
                      <b>{t?.title}</b>
                      <small>{t?.meta}</small>
                    </button>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
        </header>
        <div className="ai-body" id="ai-body">
          {s.ai?.empty ? (
            <>
              <div className="ai-hello">
                <span className="ai-mark lg">
                  <svg width="30" height="30" viewBox="-6 -6 112 112" aria-hidden="true">
                    <path
                      className="bmark-g"
                      fillRule="evenodd"
                      d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                    />
                  </svg>
                </span>
                <div>
                  <b>OpenFutures AI</b>
                  <p>
                    Ask about markets, funding, venues or your own positions. Answers use the live data on this screen.
                  </p>
                </div>
              </div>
            </>
          ) : null}
          {(s.ai?.msgs || []).map((t, m) => (
            <Fragment key={m}>
              <div className={t?.cls}>
                {t != null && t.isAi ? (
                  <>
                    <span className="ai-mark sm">
                      <svg width="14" height="14" viewBox="-6 -6 112 112" aria-hidden="true">
                        <path
                          className="bmark-g"
                          fillRule="evenodd"
                          d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                        />
                      </svg>
                    </span>
                  </>
                ) : null}
                <div className="ai-bubble">
                  {(t?.lines || []).map((M, ke) => (
                    <Fragment key={ke}>
                      <p className={M?.cls}>{M?.text}</p>
                    </Fragment>
                  ))}
                  {t != null && t.canCopy ? (
                    <>
                      <button type="button" className="ai-copy" onClick={t?.copy}>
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
                          <rect x="9" y="9" width="12" height="12" rx="1" />
                          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                        </svg>
                        Copy
                      </button>
                    </>
                  ) : null}
                </div>
              </div>
            </Fragment>
          ))}
        </div>
        {s.ai?.empty ? (
          <>
            <div className="ai-sugg" aria-label="Suggestions">
              {(s.ai?.rows || []).map((t, m) => (
                <Fragment key={m}>
                  <div className="ai-row">
                    <div className={t?.cls}>
                      {(t?.items || []).map((M, ke) => (
                        <Fragment key={ke}>
                          <button
                            type="button"
                            className="ai-chip"
                            tabIndex={M?.tab}
                            aria-hidden={M?.hidden}
                            onClick={M?.ask}
                          >
                            <span className="ai-chip-ic">{M?.ic}</span>
                            {M?.label}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </>
        ) : null}
        <form className="ai-input" onSubmit={s.ai?.submit}>
          <input
            type="text"
            placeholder="Ask OpenFutures AI"
            aria-label="Ask OpenFutures AI"
            value={s.ai?.input ?? ''}
            onChange={s.ai?.onInput}
            maxLength={400}
          />
          {s.ai?.busy ? (
            <>
              <button type="button" className="ai-send stop" aria-label="Stop" onClick={s.ai?.stop}>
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
                  <rect x="7" y="7" width="10" height="10" rx="1" />
                </svg>
              </button>
            </>
          ) : null}
          {s.ai?.idle ? (
            <>
              <button type="submit" className="ai-send" aria-label="Send" disabled={!!s.ai?.sendDisabled}>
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
                  <path d="M12 19V5" />
                  <path d="m6 11 6-6 6 6" />
                </svg>
              </button>
            </>
          ) : null}
        </form>
        <footer className="ai-foot">
          <span className="num">
            {s.ai?.left}
            {' questions left today'}
          </span>
          <span>Early access. Not financial advice.</span>
        </footer>
      </section>
    </>
  ) : null
}
