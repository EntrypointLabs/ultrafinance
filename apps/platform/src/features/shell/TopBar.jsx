import { Fragment } from 'react'
export function TopBar({ view: s }) {
  return (
    <header className="topbar">
      <a className="brand" href="#">
        <span className="bmark" aria-hidden="true">
          <svg width="26" height="26" viewBox="-6 -6 112 112">
            <path
              className="bmark-g"
              fillRule="evenodd"
              d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
            />
          </svg>
        </span>
        <span>OpenFutures</span>
      </a>
      <button type="button" className="tb-back" aria-label="Back to profile" onClick={s.goProfile}>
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
      <span className="tb-title">{s.pageTitle}</span>
      <nav className="nav" aria-label="Main">
        {(s.navItems || []).map((t, m) => (
          <Fragment key={m}>
            <button type="button" className={t?.cls} aria-current={t?.current} onClick={t?.go}>
              {t?.label}
            </button>
          </Fragment>
        ))}
      </nav>
      <button type="button" className="tb-ai" aria-label="Ask OpenFutures AI" onClick={s.ai?.open}>
        <svg width="20" height="20" viewBox="-6 -6 112 112" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
            style={{
              fill: 'currentColor',
            }}
          />
        </svg>
      </button>
      <button
        type="button"
        className="srch-trigger"
        aria-haspopup="dialog"
        aria-expanded={s.srch?.openStr}
        aria-label="Search markets, venues and positions"
        onClick={s.srch?.open}
      >
        <svg
          width="16"
          height="16"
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
        <span>Search markets, venues, positions</span>
        <kbd>{s.srch?.kbd}</kbd>
      </button>
      <div className="top-actions">
        <button type="button" className="btn btn-icon sm srch-mobile" aria-label="Search" onClick={s.srch?.open}>
          <svg
            width="16"
            height="16"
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
        </button>
        <div className="modesw modesw-top" role="group" aria-label="App mode">
          <button
            type="button"
            className={s.mode?.spotCls}
            aria-pressed={s.mode?.spotPressed}
            onClick={s.mode?.setSpot}
          >
            <span className="ms-ic">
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
                <circle cx="12" cy="12" r="8.5" />
                <path d="M14.6 9.4c-.5-.8-1.5-1.3-2.6-1.3-1.5 0-2.6.8-2.6 1.9 0 2.6 5.3 1.3 5.3 4 0 1.1-1.2 1.9-2.7 1.9-1.2 0-2.2-.5-2.7-1.3M12 6.6v1.5M12 15.9v1.5" />
              </svg>
            </span>
            Spot
          </button>
          <button
            type="button"
            className={s.mode?.perpsCls}
            aria-pressed={s.mode?.perpsPressed}
            onClick={s.mode?.setPerps}
          >
            <span className="ms-ic">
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
                <path d="M7 4v16M17 4v16" />
                <rect x="4.5" y="8" width="5" height="7" rx="1" />
                <rect x="14.5" y="6" width="5" height="9" rx="1" />
              </svg>
            </span>
            Perps
          </button>
        </div>
        <button type="button" className="btn btn-primary btn-deposit" onClick={s.fund?.openDeposit}>
          Deposit
        </button>
        <button
          type="button"
          className="profile-btn"
          aria-haspopup="dialog"
          aria-expanded={s.profileOpen}
          onClick={s.toggleProfile}
        >
          <span className="avatar">
            <img src={s.pfp} alt="" />
          </span>
          <span className="profile-name">kai.trades</span>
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
      </div>
    </header>
  )
}
