export function MobileTabBar({ view: s }) {
  return (
    <nav className={s.tabbarCls} aria-label="App">
      <button type="button" className={s.tb?.trade} onClick={s.goTrade}>
        <svg
          width="24"
          height="24"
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
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
        Trade
      </button>
      <button type="button" className={s.tb?.watch} onClick={s.goWatch}>
        <svg
          width="24"
          height="24"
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
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        Watch
      </button>
      <button type="button" className={s.tb?.copy} onClick={s.goCopy}>
        <svg
          width="24"
          height="24"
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
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
        Copy
      </button>
      <button type="button" className={s.tb?.profile} onClick={s.goProfile}>
        <span className="avatar xs">
          <img src={s.pfp} alt="" />
        </span>
        Profile<span className="tb-count">{s.tbCount}</span>
      </button>
    </nav>
  )
}
