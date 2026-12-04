import { Fragment } from 'react'
export function ProfilePanel({ view: s }) {
  return (
    <aside className="profile" aria-label="Profile">
      <div className="profile-head">
        <span className="avatar lg">
          <img src={s.pfp} alt="" />
        </span>
        <div className="profile-id">
          <b>kai.trades</b>
        </div>
        <button type="button" className="btn btn-icon sm profile-close" aria-label="Close profile" onClick={s.closeAll}>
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
      <div className="eq-card">
        <span>{s.acctTitle}</span>
        <b className="num">{s.acct?.equity}</b>
        <p className={`num ${s.acct?.upnlCls ?? ''}`}>
          {s.acct?.upnl}
          {' unrealized'}
        </p>
        <dl className="eq-grid num">
          <div>
            <dt>Margin Used</dt>
            <dd>{s.acct?.used}</dd>
          </div>
          <div>
            <dt>Free</dt>
            <dd>{s.acct?.free}</dd>
          </div>
          <div>
            <dt>Positions</dt>
            <dd>{s.acct?.count}</dd>
          </div>
        </dl>
        {s.isLive ? (
          <>
            <div className="eq-actions">
              <button type="button" className="btn btn-primary" onClick={s.fund?.openDeposit}>
                Deposit
              </button>
              <button type="button" className="btn" onClick={s.fund?.openWithdraw}>
                Withdraw
              </button>
            </div>
          </>
        ) : null}
      </div>
      <div className="profile-activity">
        <div className="ttg segmented" role="tablist" aria-label="Your activity">
          {(s.segTabs || []).map((t, m) => (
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
                <span>{t?.shortLabel}</span>
              </button>
            </Fragment>
          ))}
        </div>
        {s.tabPos ? (
          <>
            <div className="hm-list m-list-plain pc-list">
              {(s.mlist?.pos || []).map((t, m) => (
                <Fragment key={m}>
                  <button type="button" className="hm-row" aria-haspopup="dialog" onClick={t?.details}>
                    <span className="av">
                      <img className="logo" src={t?.logo} alt="" />
                      {t != null && t.hasVenue ? (
                        <>
                          <img className="av-badge" src={t?.venueLogo} data-venue="1" alt="" />
                        </>
                      ) : null}
                    </span>
                    <span className="hm-id">
                      <b className="hm-t2">
                        <span className="hm-tk">
                          {t?.sym}
                          {t?.sfx}
                        </span>
                        <span className="lev">{t?.lev}</span>
                      </b>
                      <small>
                        <span className={`dir ${t?.sideCls ?? ''}`}>{t?.side}</span>
                      </small>
                    </span>
                    <span className="hm-px num">
                      <b className={t?.pnlCls}>{t?.pnl}</b>
                      <small className={t?.pnlCls}>{t?.roeA}</small>
                    </span>
                  </button>
                </Fragment>
              ))}
            </div>
            {s.noPositions ? (
              <>
                <div className="dock-empty">
                  <b>No open positions</b>
                  <span>Pick a market and place an order to open one.</span>
                </div>
              </>
            ) : null}
          </>
        ) : null}
        {s.tabOrd ? (
          <>
            <div className="hm-list m-list-plain pc-list">
              {(s.mlist?.ord || []).map((t, m) => (
                <Fragment key={m}>
                  <button type="button" className="hm-row" aria-haspopup="dialog" onClick={t?.details}>
                    <span className="av">
                      <img className="logo" src={t?.logo} alt="" />
                      <img className="av-badge" src={t?.venueLogo} data-venue="1" alt="" />
                    </span>
                    <span className="hm-id">
                      <b className="hm-t2">
                        <span className="hm-tk">
                          {t?.sym}
                          {s.sfx}
                        </span>
                      </b>
                      <small>
                        <span className={`dir ${t?.sideCls ?? ''}`}>{t?.side}</span>
                        <span className="hm-vn2">Limit</span>
                      </small>
                    </span>
                    <span className="hm-px num">
                      <b>{t?.price}</b>
                      <small className="muted">
                        {t?.filled}
                        {' filled'}
                      </small>
                    </span>
                  </button>
                </Fragment>
              ))}
            </div>
            {s.noOrders ? (
              <>
                <div className="dock-empty">
                  <b>No open orders</b>
                  <span>Limit orders waiting to fill show up here.</span>
                </div>
              </>
            ) : null}
          </>
        ) : null}
        {s.tabHist ? (
          <>
            <div className="hm-list m-list-plain pc-list">
              {(s.mlist?.hist || []).map((t, m) => (
                <Fragment key={m}>
                  <button type="button" className="hm-row" aria-haspopup="dialog" onClick={t?.details}>
                    <span className="av">
                      <img className="logo" src={t?.logo} alt="" />
                      <img className="av-badge" src={t?.venueLogo} data-venue="1" alt="" />
                    </span>
                    <span className="hm-id">
                      <b className="hm-t2">
                        <span className="hm-tk">
                          {t?.sym}
                          {s.sfx}
                        </span>
                      </b>
                      <small>
                        <span className={`dir ${t?.sideCls ?? ''}`}>{t?.action}</span>
                        <span className="hm-vn2">{t?.time}</span>
                      </small>
                    </span>
                    <span className="hm-px num">
                      <b className={t?.pnlCls}>{t?.big}</b>
                      <small className="muted">{t?.sub}</small>
                    </span>
                  </button>
                </Fragment>
              ))}
            </div>
          </>
        ) : null}
      </div>
      <nav className="settings-list" aria-label="Account settings">
        <button type="button" onClick={s.goPoints}>
          Points
        </button>
        <button type="button" onClick={s.st?.openIt}>
          Settings
        </button>
        <button type="button" onClick={s.notInPreview}>
          Security
        </button>
        <button type="button" onClick={s.notInPreview}>
          Referrals
        </button>
        {s.devAvail ? (
          <>
            <button type="button" onClick={s.goDev}>
              Developers
            </button>
          </>
        ) : null}
        <button type="button" onClick={s.notInPreview}>
          Help and support
        </button>
        <button type="button" className="danger" onClick={s.notInPreview}>
          Sign out
        </button>
      </nav>
    </aside>
  )
}
