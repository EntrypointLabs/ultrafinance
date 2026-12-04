import { Fragment } from 'react'
import { styleFromCss as u } from '../../lib/styleFromCss'

export function DevelopersPage({ view: s }) {
  return (
    <section className="page page-dev" aria-label="UltraFinance">
      {s.dev?.noAuth ? (
        <>
          <div className="au" data-step={s.dev?.au?.step}>
            <div className="au-bg" aria-hidden="true">
              <i className="au-g" />
              <i className="au-b1" />
              <i className="au-b2" />
              <i className="au-gl" />
            </div>
            <header className="au-top">
              <div className="dv-brand">
                <span className="bmark" aria-hidden="true">
                  <svg width="22" height="22" viewBox="-6 -6 112 112">
                    <path
                      className="bmark-g"
                      fillRule="evenodd"
                      d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                    />
                  </svg>
                </span>
                <b>UltraFinance</b>
              </div>
              <button type="button" className="au-top-b" onClick={s.dev?.exit}>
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
                  <path d="M10 7 5 12l5 5M5 12h14" />
                </svg>
                <span>Back to OpenFutures</span>
              </button>
            </header>
            <div className="au-card">
              <div className="au-l">
                <div className="au-body">
                  <div className="au-form">
                    {s.dev?.au?.isStart ? (
                      <>
                        <div className="dv-env au-mode" role="group" aria-label="Log in or sign up">
                          <button
                            type="button"
                            className={s.dev?.au?.inCls}
                            aria-pressed={s.dev?.au?.inStr}
                            onClick={s.dev?.au?.toIn}
                          >
                            Log in
                          </button>
                          <button
                            type="button"
                            className={s.dev?.au?.upCls}
                            aria-pressed={s.dev?.au?.upStr}
                            onClick={s.dev?.au?.toUp}
                          >
                            Sign up
                          </button>
                        </div>
                        <h1 className="au-h">{s.dev?.au?.title}</h1>
                        <div className="au-fields">
                          <label className="au-f">
                            <span className="h-i">
                              Work email
                              <button
                                type="button"
                                className="ib"
                                aria-label="Use the email you use at work. If your company signs in with SSO, we take you there."
                                data-tip="Use the email you use at work. If your company signs in with SSO, we take you there."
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
                            </span>
                            <input
                              className={s.dev?.au?.emailCls}
                              type="email"
                              placeholder="you@company.com"
                              aria-label="Work email"
                              value={s.dev?.au?.email ?? ''}
                              onChange={s.dev?.au?.onEmail}
                              onKeyDown={s.dev?.au?.enter}
                              autoComplete="email"
                              autoCapitalize="none"
                              autoCorrect="off"
                              spellCheck="false"
                              autoFocus={!0}
                            />
                          </label>
                        </div>
                        {s.dev?.au?.hasErr ? (
                          <>
                            <p className="au-err" role="alert">
                              {s.dev?.au?.err}
                            </p>
                          </>
                        ) : null}
                        {s.dev?.au?.personal ? (
                          <>
                            <p className="au-hint">
                              Personal address. Teammates find your organization faster with a work email.
                            </p>
                          </>
                        ) : null}
                        {s.dev?.au?.isUp ? (
                          <>
                            <label className="au-chk">
                              <input type="checkbox" checked={!!s.dev?.au?.terms} onChange={s.dev?.au?.toggleTerms} />
                              <span>
                                {'I agree to the '}
                                <button type="button" className="au-a" onClick={s.dev?.au?.docTerms}>
                                  Terms of Service
                                </button>
                                {' and '}
                                <button type="button" className="au-a" onClick={s.dev?.au?.docPrivacy}>
                                  Privacy Policy
                                </button>
                              </span>
                            </label>
                          </>
                        ) : null}
                        <button
                          type="button"
                          className="btn btn-primary au-cta"
                          disabled={!!s.dev?.au?.ctaDis}
                          onClick={s.dev?.au?.submit}
                        >
                          {s.dev?.au?.ctaBusy ? (
                            <>
                              <span className="au-spin" aria-hidden="true" />
                            </>
                          ) : null}
                          <span>Continue with email</span>
                        </button>
                        <div className="au-or">
                          <span>or</span>
                        </div>
                        <div className="au-alts">
                          <button type="button" className="btn au-alt" onClick={s.dev?.au?.google}>
                            {s.dev?.au?.gBusy ? (
                              <>
                                <span className="au-spin" aria-hidden="true" />
                              </>
                            ) : null}
                            {s.dev?.au?.gIdle ? (
                              <>
                                <img className="au-bl" src={s.dev?.au?.gLogo} alt="" />
                              </>
                            ) : null}
                            <span>Continue with Google</span>
                          </button>
                          <button type="button" className="btn au-alt" onClick={s.dev?.au?.toSso}>
                            <svg
                              width="17"
                              height="17"
                              viewBox="0 0 24 24"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              style={{
                                fill: 'none',
                                stroke: 'currentColor',
                              }}
                            >
                              <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3" />
                            </svg>
                            <span>Continue with SSO</span>
                          </button>
                          {s.dev?.au?.isIn ? (
                            <>
                              <button type="button" className="btn au-alt" onClick={s.dev?.au?.passkey}>
                                {s.dev?.au?.pkBusy ? (
                                  <>
                                    <span className="au-spin" aria-hidden="true" />
                                  </>
                                ) : null}
                                {s.dev?.au?.pkIdle ? (
                                  <>
                                    <svg
                                      width="17"
                                      height="17"
                                      viewBox="0 0 24 24"
                                      strokeWidth="1.7"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      aria-hidden="true"
                                      style={{
                                        fill: 'none',
                                        stroke: 'currentColor',
                                      }}
                                    >
                                      <circle cx="8" cy="8" r="4.3" />
                                      <path d="M11.1 11.1 20 20M17 17l-2 2M14.2 14.2l-1.8 1.8" />
                                    </svg>
                                  </>
                                ) : null}
                                <span>Log in with a passkey</span>
                              </button>
                            </>
                          ) : null}
                        </div>
                      </>
                    ) : null}
                    {s.dev?.au?.isSsoFind ? (
                      <>
                        <button type="button" className="au-back" onClick={s.dev?.au?.toStart}>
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
                            <path d="M10 7 5 12l5 5M5 12h14" />
                          </svg>
                          <span>Back</span>
                        </button>
                        <h1 className="au-h">Log In With SSO</h1>
                        <div className="au-fields">
                          <label className="au-f">
                            <span>Work email</span>
                            <input
                              className={s.dev?.au?.emailCls}
                              type="email"
                              placeholder="you@company.com"
                              aria-label="Work email"
                              value={s.dev?.au?.email ?? ''}
                              onChange={s.dev?.au?.onEmail}
                              onKeyDown={s.dev?.au?.enterSso}
                              autoComplete="email"
                              autoCapitalize="none"
                              autoCorrect="off"
                              spellCheck="false"
                              autoFocus={!0}
                            />
                          </label>
                        </div>
                        {s.dev?.au?.hasErr ? (
                          <>
                            <p className="au-err" role="alert">
                              {s.dev?.au?.err}
                            </p>
                          </>
                        ) : null}
                        <button
                          type="button"
                          className="btn btn-primary au-cta"
                          disabled={!!s.dev?.au?.ctaDis}
                          onClick={s.dev?.au?.submitSso}
                        >
                          {s.dev?.au?.ctaBusy ? (
                            <>
                              <span className="au-spin" aria-hidden="true" />
                            </>
                          ) : null}
                          <span>Continue</span>
                        </button>
                      </>
                    ) : null}
                    {s.dev?.au?.isSso ? (
                      <>
                        <div className="au-wait">
                          <h1 className="au-h">
                            {'Taking You to '}
                            {s.dev?.au?.idp}
                          </h1>
                          <p className="au-sub">
                            <b>{s.dev?.au?.ssoOrg}</b>
                            {' requires single sign-on for '}
                            <b>{s.dev?.au?.dom}</b>.
                          </p>
                          <div className="au-wait-r">
                            <span className="au-spin" aria-hidden="true" />
                            <span>
                              {'Waiting for '}
                              {s.dev?.au?.idp}
                            </span>
                          </div>
                          <button type="button" className="btn au-alt au-w-auto" onClick={s.dev?.au?.cancelSso}>
                            Cancel
                          </button>
                        </div>
                      </>
                    ) : null}
                    {s.dev?.au?.isClaimed ? (
                      <>
                        <button type="button" className="au-back" onClick={s.dev?.au?.toStart}>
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
                            <path d="M10 7 5 12l5 5M5 12h14" />
                          </svg>
                          <span>Back</span>
                        </button>
                        <h1 className="au-h">
                          {s.dev?.au?.ssoOrg}
                          {' Already Uses UltraFinance'}
                        </h1>
                        <p className="au-sub">
                          <b>{s.dev?.au?.dom}</b>
                          {' belongs to '}
                          {s.dev?.au?.ssoOrg}. Log in with your company account, or ask an admin to add you.
                        </p>
                        <div className="au-alts au-mt">
                          <button type="button" className="btn btn-primary au-cta au-mt0" onClick={s.dev?.au?.claimSso}>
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
                              <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3" />
                            </svg>
                            <span>
                              {'Log in with '}
                              {s.dev?.au?.idp}
                            </span>
                          </button>
                          <button type="button" className="btn au-alt" onClick={s.dev?.au?.request}>
                            Request access
                          </button>
                        </div>
                      </>
                    ) : null}
                    {s.dev?.au?.isRequested ? (
                      <>
                        <div className="au-wait">
                          <h1 className="au-h">Request Sent</h1>
                          <p className="au-sub">
                            {'Admins of '}
                            <b>{s.dev?.au?.ssoOrg}</b>
                            {' will get your request from '}
                            <b>{s.dev?.au?.email}</b>. You get an email once they decide.
                          </p>
                          <button type="button" className="btn au-alt au-w-auto" onClick={s.dev?.au?.toStart}>
                            Back to log in
                          </button>
                        </div>
                      </>
                    ) : null}
                    {s.dev?.au?.isCode ? (
                      <>
                        <button type="button" className="au-back" onClick={s.dev?.au?.toStart}>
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
                            <path d="M10 7 5 12l5 5M5 12h14" />
                          </svg>
                          <span>Change email</span>
                        </button>
                        <h1 className="au-h">Check Your Email</h1>
                        <p className="au-sub">
                          {'Enter the 6 digit code we sent to '}
                          <b>{s.dev?.au?.email}</b>.
                        </p>
                        <label className={s.dev?.au?.otp?.cls}>
                          <span className="sr">Six digit code</span>
                          {(s.dev?.au?.otp?.cells || []).map((t, m) => (
                            <Fragment key={m}>
                              <span className={t?.cls} aria-hidden="true">
                                {t?.d}
                              </span>
                            </Fragment>
                          ))}
                          <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            aria-label="Six digit code"
                            value={s.dev?.au?.otp?.val ?? ''}
                            onChange={s.dev?.au?.otp?.on}
                            disabled={!!s.dev?.au?.otp?.dis}
                            autoFocus={!0}
                          />
                        </label>
                        {s.dev?.au?.hasErr ? (
                          <>
                            <p className="au-err" role="alert">
                              {s.dev?.au?.err}
                            </p>
                          </>
                        ) : null}
                        <div className="au-resend num">
                          {s.dev?.au?.canResend ? (
                            <>
                              <button type="button" className="au-link" onClick={s.dev?.au?.resend}>
                                Resend code
                              </button>
                            </>
                          ) : null}
                          {s.dev?.au?.waitResend ? (
                            <>
                              <span>
                                {'Resend code in '}
                                {s.dev?.au?.resendIn}
                              </span>
                            </>
                          ) : null}
                        </div>
                      </>
                    ) : null}
                    {s.dev?.au?.isMfa ? (
                      <>
                        <button type="button" className="au-back" onClick={s.dev?.au?.toStart}>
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
                            <path d="M10 7 5 12l5 5M5 12h14" />
                          </svg>
                          <span>Use a different account</span>
                        </button>
                        <h1 className="au-h h-i">
                          Two-Step Verification
                          <button
                            type="button"
                            className="ib"
                            aria-label="Every UltraFinance account needs a second step. Your organization can also require SSO."
                            data-tip="Every UltraFinance account needs a second step. Your organization can also require SSO."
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
                        </h1>
                        {s.dev?.au?.mPass ? (
                          <>
                            <p className="au-sub">Use the passkey saved on this device or your security key.</p>
                            <button type="button" className="btn btn-primary au-cta" onClick={s.dev?.au?.usePasskey}>
                              {s.dev?.au?.pkBusy ? (
                                <>
                                  <span className="au-spin" aria-hidden="true" />
                                </>
                              ) : null}
                              <span>Use passkey</span>
                            </button>
                          </>
                        ) : null}
                        {s.dev?.au?.mTotp ? (
                          <>
                            <p className="au-sub">Enter the 6 digit code from your authenticator app.</p>
                            <label className={s.dev?.au?.otp?.cls}>
                              <span className="sr">Six digit code</span>
                              {(s.dev?.au?.otp?.cells || []).map((t, m) => (
                                <Fragment key={m}>
                                  <span className={t?.cls} aria-hidden="true">
                                    {t?.d}
                                  </span>
                                </Fragment>
                              ))}
                              <input
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                aria-label="Six digit code"
                                value={s.dev?.au?.otp?.val ?? ''}
                                onChange={s.dev?.au?.otp?.on}
                                disabled={!!s.dev?.au?.otp?.dis}
                                autoFocus={!0}
                              />
                            </label>
                          </>
                        ) : null}
                        {s.dev?.au?.mRec ? (
                          <>
                            <p className="au-sub">Enter one of the recovery codes you saved. Each code works once.</p>
                            <div className="au-fields">
                              <input
                                className="au-in"
                                type="text"
                                placeholder="xxxx-xxxx"
                                aria-label="Recovery code"
                                value={s.dev?.au?.rec ?? ''}
                                onChange={s.dev?.au?.onRec}
                                onKeyDown={s.dev?.au?.enterRec}
                                autoCapitalize="none"
                                autoCorrect="off"
                                spellCheck="false"
                                autoFocus={!0}
                              />
                            </div>
                            <button
                              type="button"
                              className="btn btn-primary au-cta"
                              disabled={!!s.dev?.au?.recDis}
                              onClick={s.dev?.au?.submitRec}
                            >
                              {s.dev?.au?.ctaBusy ? (
                                <>
                                  <span className="au-spin" aria-hidden="true" />
                                </>
                              ) : null}
                              <span>Verify</span>
                            </button>
                          </>
                        ) : null}
                        {s.dev?.au?.hasErr ? (
                          <>
                            <p className="au-err" role="alert">
                              {s.dev?.au?.err}
                            </p>
                          </>
                        ) : null}
                        <label className="au-chk">
                          <input type="checkbox" checked={!!s.dev?.au?.trust} onChange={s.dev?.au?.toggleTrust} />
                          <span>Trust this device for 30 days</span>
                        </label>
                        <div className="au-links">
                          {(s.dev?.au?.mOthers || []).map((t, m) => (
                            <Fragment key={m}>
                              <button type="button" className="au-link" onClick={t?.pick}>
                                {t?.label}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    ) : null}
                    {s.dev?.au?.isOrg ? (
                      <>
                        <button type="button" className="au-back" onClick={s.dev?.au?.toStart}>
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
                            <path d="M10 7 5 12l5 5M5 12h14" />
                          </svg>
                          <span>Use a different account</span>
                        </button>
                        <h1 className="au-h">Choose an Organization</h1>
                        <p className="au-sub">
                          {'Signed in as '}
                          <b>{s.dev?.au?.email}</b>
                        </p>
                        <div className="au-orgs">
                          {(s.dev?.au?.orgs || []).map((t, m) => (
                            <Fragment key={m}>
                              <button type="button" className="au-org" onClick={t?.pick}>
                                <img className="au-org-logo" src={t?.logo} alt="" />
                                <span className="au-org-t">
                                  <b>{t?.name}</b>
                                  <small>{t?.role}</small>
                                </span>
                                {t != null && t.busy ? (
                                  <>
                                    <span className="au-spin" aria-hidden="true" />
                                  </>
                                ) : null}
                                {t != null && t.idle ? (
                                  <>
                                    <svg
                                      className="au-org-c"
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
                                      <path d="m9 6 6 6-6 6" />
                                    </svg>
                                  </>
                                ) : null}
                              </button>
                            </Fragment>
                          ))}
                          <button type="button" className="au-org au-org-new" onClick={s.dev?.au?.newOrg}>
                            <span className="au-org-t">
                              <b>Create organization</b>
                            </span>
                          </button>
                        </div>
                        {s.dev?.au?.hasInv ? (
                          <>
                            <h2 className="au-h2">Invitations</h2>
                            <div className="au-orgs au-invs">
                              <div className="au-org is-inv">
                                <img className="au-org-logo" src={s.dev?.au?.inv?.logo} alt="" />
                                <span className="au-org-t">
                                  <b>{s.dev?.au?.inv?.org}</b>
                                  <small>{s.dev?.au?.inv?.line}</small>
                                </span>
                                <button type="button" className="btn sm" onClick={s.dev?.au?.inv?.decline}>
                                  Decline
                                </button>
                                <button type="button" className="btn btn-primary sm" onClick={s.dev?.au?.inv?.accept}>
                                  Accept
                                </button>
                              </div>
                            </div>
                          </>
                        ) : null}
                      </>
                    ) : null}
                    {s.dev?.au?.isYou ? (
                      <>
                        <span className="au-stepn num">Step 1 of 3</span>
                        <h1 className="au-h">About You</h1>
                        <div className="au-fields">
                          <label className="au-f">
                            <span>Full name</span>
                            <input
                              className="au-in"
                              type="text"
                              placeholder="Ada Obi"
                              aria-label="Full name"
                              value={s.dev?.au?.name ?? ''}
                              onChange={s.dev?.au?.onName}
                              onKeyDown={s.dev?.au?.enterYou}
                              autoComplete="name"
                              autoFocus={!0}
                            />
                          </label>
                          <div className="au-f">
                            <span>Your role</span>
                            <div className="dd au-dd">
                              <button
                                type="button"
                                className={s.dev?.au?.roleDD?.btnCls}
                                aria-haspopup="listbox"
                                aria-expanded={s.dev?.au?.roleDD?.openStr}
                                aria-label={s.dev?.au?.roleDD?.label}
                                onClick={s.dev?.au?.roleDD?.toggle}
                              >
                                <span>{s.dev?.au?.roleDD?.cur}</span>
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
                                  <path d="m6 9 6 6 6-6" />
                                </svg>
                              </button>
                              {s.dev?.au?.roleDD?.open ? (
                                <>
                                  <button
                                    type="button"
                                    className="dd-scrim"
                                    aria-label="Close"
                                    onClick={s.dev?.au?.roleDD?.close}
                                  />
                                  <div className="dd-menu au-menu" role="listbox" aria-label="Your role">
                                    {(s.dev?.au?.roleDD?.opts || []).map((t, m) => (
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
                                            width="16"
                                            height="16"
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
                                            <path d="m5 12 5 5 9-10" />
                                          </svg>
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                </>
                              ) : null}
                            </div>
                          </div>
                        </div>
                        {s.dev?.au?.hasErr ? (
                          <>
                            <p className="au-err" role="alert">
                              {s.dev?.au?.err}
                            </p>
                          </>
                        ) : null}
                        <button
                          type="button"
                          className="btn btn-primary au-cta"
                          disabled={!!s.dev?.au?.youDis}
                          onClick={s.dev?.au?.submitYou}
                        >
                          {s.dev?.au?.ctaBusy ? (
                            <>
                              <span className="au-spin" aria-hidden="true" />
                            </>
                          ) : null}
                          <span>Continue</span>
                        </button>
                      </>
                    ) : null}
                    {s.dev?.au?.isCompany ? (
                      <>
                        {s.dev?.au?.coBack ? (
                          <>
                            <button type="button" className="au-back" onClick={s.dev?.au?.backCompany}>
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
                                <path d="M10 7 5 12l5 5M5 12h14" />
                              </svg>
                              <span>Back</span>
                            </button>
                          </>
                        ) : null}
                        {s.dev?.au?.isUp ? (
                          <>
                            <span className="au-stepn num">Step 2 of 3</span>
                          </>
                        ) : null}
                        <h1 className="au-h">Your Organization</h1>
                        <div className="au-fields">
                          <label className="au-f">
                            <span>Organization name</span>
                            <input
                              className="au-in"
                              type="text"
                              placeholder="Acme Markets"
                              aria-label="Organization name"
                              value={s.dev?.au?.co ?? ''}
                              onChange={s.dev?.au?.onCo}
                              autoComplete="organization"
                              autoFocus={!0}
                            />
                          </label>
                          <label className="au-f">
                            <span className="h-i">
                              Workspace URL
                              <button
                                type="button"
                                className="ib"
                                aria-label="Your team signs in here. You can change it later in Settings."
                                data-tip="Your team signs in here. You can change it later in Settings."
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
                            </span>
                            <span className="au-pre">
                              <span>platform.openfutures.app/</span>
                              <input
                                type="text"
                                aria-label="Workspace URL"
                                value={s.dev?.au?.slug ?? ''}
                                onChange={s.dev?.au?.onSlug}
                                autoCapitalize="none"
                                autoCorrect="off"
                                spellCheck="false"
                              />
                            </span>
                          </label>
                          <div className="au-f">
                            <span className="h-i">
                              Products
                              <button
                                type="button"
                                className="ib"
                                aria-label="What your users can trade through your app. You can turn either on later."
                                data-tip="What your users can trade through your app. You can turn either on later."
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
                            </span>
                            <div className="au-chips" role="radiogroup" aria-label="Products">
                              {(s.dev?.au?.prods || []).map((t, m) => (
                                <Fragment key={m}>
                                  <button
                                    type="button"
                                    role="radio"
                                    className={t?.cls}
                                    aria-checked={t?.on}
                                    onClick={t?.pick}
                                  >
                                    {t?.label}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                          {s.dev?.au?.showJoin ? (
                            <>
                              <div className="au-swr">
                                <span className="h-i">
                                  {'Let people at '}
                                  {s.dev?.au?.dom}
                                  {' ask to join'}
                                  <button
                                    type="button"
                                    className="ib"
                                    aria-label="They can request access from the sign up page. An admin approves each request."
                                    data-tip="They can request access from the sign up page. An admin approves each request."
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
                                </span>
                                <button
                                  type="button"
                                  className={s.dev?.au?.join?.cls}
                                  role="switch"
                                  aria-checked={s.dev?.au?.join?.str}
                                  aria-label="Let people at your domain ask to join"
                                  onClick={s.dev?.au?.toggleJoin}
                                >
                                  <i />
                                </button>
                              </div>
                            </>
                          ) : null}
                        </div>
                        {s.dev?.au?.hasErr ? (
                          <>
                            <p className="au-err" role="alert">
                              {s.dev?.au?.err}
                            </p>
                          </>
                        ) : null}
                        <button
                          type="button"
                          className="btn btn-primary au-cta"
                          disabled={!!s.dev?.au?.coDis}
                          onClick={s.dev?.au?.submitCo}
                        >
                          {s.dev?.au?.ctaBusy ? (
                            <>
                              <span className="au-spin" aria-hidden="true" />
                            </>
                          ) : null}
                          <span>Continue</span>
                        </button>
                      </>
                    ) : null}
                    {s.dev?.au?.isSecure ? (
                      <>
                        <button type="button" className="au-back" onClick={s.dev?.au?.backSecure}>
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
                            <path d="M10 7 5 12l5 5M5 12h14" />
                          </svg>
                          <span>Back</span>
                        </button>
                        <span className="au-stepn num">Step 3 of 3</span>
                        <h1 className="au-h h-i">
                          Secure Your Account
                          <button
                            type="button"
                            className="ib"
                            aria-label="Two-step verification is required for every member. You use it each time you log in on a new device."
                            data-tip="Two-step verification is required for every member. You use it each time you log in on a new device."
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
                        </h1>
                        <div className="au-opts" role="radiogroup" aria-label="Second step">
                          {(s.dev?.au?.secOpts || []).map((t, m) => (
                            <Fragment key={m}>
                              <button
                                type="button"
                                role="radio"
                                className={t?.cls}
                                aria-checked={t?.on}
                                onClick={t?.pick}
                              >
                                <span className="au-opt-t">
                                  <b>{t?.label}</b>
                                  {t != null && t.rec ? (
                                    <>
                                      <small>Recommended</small>
                                    </>
                                  ) : null}
                                </span>
                              </button>
                            </Fragment>
                          ))}
                        </div>
                        {s.dev?.au?.secPass ? (
                          <>
                            <button type="button" className="btn btn-primary au-cta" onClick={s.dev?.au?.addPasskey}>
                              {s.dev?.au?.pkBusy ? (
                                <>
                                  <span className="au-spin" aria-hidden="true" />
                                </>
                              ) : null}
                              <span>Add passkey</span>
                            </button>
                          </>
                        ) : null}
                        {s.dev?.au?.secTotp ? (
                          <>
                            <div className="au-qr">
                              <span className="au-qr-t">
                                <svg viewBox="-3 -3 31 31" aria-label="QR code for your authenticator app" role="img">
                                  <path d={s.dev?.au?.qr} />
                                </svg>
                              </span>
                              <div className="au-qr-r">
                                <span className="au-qr-l">Scan with your authenticator app, or enter this key</span>
                                <button type="button" className="au-secret" onClick={s.dev?.au?.copySecret}>
                                  <span>{s.dev?.au?.secret}</span>
                                  <svg
                                    width="15"
                                    height="15"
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
                                    <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                            <label className={s.dev?.au?.otp?.cls}>
                              <span className="sr">Six digit code</span>
                              {(s.dev?.au?.otp?.cells || []).map((t, m) => (
                                <Fragment key={m}>
                                  <span className={t?.cls} aria-hidden="true">
                                    {t?.d}
                                  </span>
                                </Fragment>
                              ))}
                              <input
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                aria-label="Six digit code"
                                value={s.dev?.au?.otp?.val ?? ''}
                                onChange={s.dev?.au?.otp?.on}
                                disabled={!!s.dev?.au?.otp?.dis}
                                autoFocus={!0}
                              />
                            </label>
                          </>
                        ) : null}
                        {s.dev?.au?.hasErr ? (
                          <>
                            <p className="au-err" role="alert">
                              {s.dev?.au?.err}
                            </p>
                          </>
                        ) : null}
                      </>
                    ) : null}
                    {s.dev?.au?.isRecovery ? (
                      <>
                        <h1 className="au-h h-i">
                          Save Your Recovery Codes
                          <button
                            type="button"
                            className="ib"
                            aria-label="Use one if you lose your passkey or phone. Each code works once. Store them somewhere only you can reach."
                            data-tip="Use one if you lose your passkey or phone. Each code works once. Store them somewhere only you can reach."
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
                        </h1>
                        <ol className="au-codes">
                          {(s.dev?.au?.codes || []).map((t, m) => (
                            <Fragment key={m}>
                              <li>{t?.c}</li>
                            </Fragment>
                          ))}
                        </ol>
                        <div className="au-code-acts">
                          <button type="button" className="btn sm" onClick={s.dev?.au?.copyCodes}>
                            <svg
                              width="15"
                              height="15"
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
                              <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                            </svg>
                            Copy
                          </button>
                          <button type="button" className="btn sm" onClick={s.dev?.au?.dlCodes}>
                            <svg
                              width="15"
                              height="15"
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
                              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                            </svg>
                            Download
                          </button>
                        </div>
                        <label className="au-chk">
                          <input type="checkbox" checked={!!s.dev?.au?.saved} onChange={s.dev?.au?.toggleSaved} />
                          <span>I saved these codes</span>
                        </label>
                        <button
                          type="button"
                          className="btn btn-primary au-cta"
                          disabled={!!s.dev?.au?.finDis}
                          onClick={s.dev?.au?.finish}
                        >
                          {s.dev?.au?.ctaBusy ? (
                            <>
                              <span className="au-spin" aria-hidden="true" />
                            </>
                          ) : null}
                          <span>Open UltraFinance</span>
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>
                {s.dev?.au?.docOpen ? (
                  <>
                    <div className="au-doc-s" onClick={s.dev?.au?.docClose} />
                    <div className="au-doc" role="dialog" aria-label={s.dev?.au?.docTitle}>
                      <div className="au-doc-h">
                        <h2>{s.dev?.au?.docTitle}</h2>
                        <button type="button" className="dv-icb" aria-label="Close" onClick={s.dev?.au?.docClose}>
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="au-doc-b">
                        {s.dev?.au?.docIsText ? (
                          <>
                            {(s.dev?.au?.docRows || []).map((t, m) => (
                              <Fragment key={m}>
                                <div className="au-doc-r">
                                  <b>{t?.k}</b>
                                  <span className={t?.cls}>{t?.v}</span>
                                </div>
                              </Fragment>
                            ))}
                          </>
                        ) : null}
                        {s.dev?.au?.docIsStatus ? (
                          <>
                            <div className="au-st-h">
                              <span className={s.dev?.au?.st?.allCls}>{s.dev?.au?.st?.all}</span>
                              <div className="dv-env au-st-seg" role="group" aria-label="Time frame">
                                {(s.dev?.au?.st?.ranges || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <button type="button" className={t?.cls} aria-pressed={t?.on} onClick={t?.pick}>
                                      {t?.label}
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                            <ul className="au-st-l">
                              {(s.dev?.au?.st?.rows || []).map((t, m) => {
                                return (
                                  <Fragment key={m}>
                                    <li>
                                      <div className="au-st-t">
                                        <b>{t?.name}</b>
                                        <span className={t?.cls}>{t?.status}</span>
                                      </div>
                                      <div className="au-st-b" role="img" aria-label={t?.alt}>
                                        {(t?.bars || []).map((Qt, Jt) => (
                                          <Fragment key={Jt}>
                                            <i className={Qt?.cls} title={Qt?.tip} />
                                          </Fragment>
                                        ))}
                                      </div>
                                      <div className="au-st-f">
                                        <span>{s.dev?.au?.st?.from}</span>
                                        <span className="num">{t?.up}% uptime</span>
                                        <span>Today</span>
                                      </div>
                                    </li>
                                  </Fragment>
                                )
                              })}
                            </ul>
                          </>
                        ) : null}
                        <p className="au-doc-n">{s.dev?.au?.docNote}</p>
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
              <aside className="au-r" aria-label="About UltraFinance">
                <div className="au-r-in">
                  <div className="au-stage" role="img" aria-label={s.dev?.au?.meshAlt}>
                    <div className="au-apps">
                      <div className="au-app">
                        <div className="au-app-t">
                          <b>Markets</b>
                          <span>24h</span>
                        </div>
                        {(s.dev?.au?.mkRows || []).map((t, m) => (
                          <Fragment key={m}>
                            <div className={t?.cls}>
                              <img src={t?.logo} alt="" />
                              <b>{t?.sym}</b>
                              <em>{t?.px}</em>
                              <i>{t?.ch}</i>
                            </div>
                          </Fragment>
                        ))}
                        <div className="au-lev au-mkf">
                          <span>42 markets</span>
                          <b>Perps and spot</b>
                        </div>
                        <i className="au-up u1" />
                      </div>
                      <div className="au-app">
                        <div className="au-app-t">
                          <b>BTC-PERP</b>
                          <span>86,412.50</span>
                        </div>
                        <div className="au-seg2">
                          <span className="on">Buy</span>
                          <span>Sell</span>
                        </div>
                        <div className="au-fld">
                          <em>250</em>
                          <span>USDC</span>
                        </div>
                        <div className="au-lev">
                          <span>Best fill</span>
                          <b>6 venues</b>
                        </div>
                        <div className="au-bars">
                          {(s.dev?.au?.vBars || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="au-bar2">
                                <img src={t?.logo} alt="" />
                                <span>
                                  <i className={t?.cls} style={u(`width: ${t?.w ?? ''}%`)} />
                                </span>
                                <em>{t?.px}</em>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <div className="au-cta2 au-hl h2">Buy BTC-PERP</div>
                        <i className="au-up u2" />
                      </div>
                      <div className="au-app">
                        <div className="au-app-t">
                          <b>Swap</b>
                          <span>Spot</span>
                        </div>
                        <div className="au-pane">
                          <img src={s.dev?.au?.usdcLogo} alt="" />
                          <em>2,500.00</em>
                          <span>USDC</span>
                        </div>
                        <div className="au-swap">
                          <svg
                            width="13"
                            height="13"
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
                            <path d="M12 5v14M6 13l6 6 6-6" />
                          </svg>
                        </div>
                        <div className="au-pane">
                          <img src={s.dev?.au?.solLogo} alt="" />
                          <em>13.56</em>
                          <span>SOL</span>
                        </div>
                        <div className="au-lev">
                          <span>Route</span>
                          <b>1 SOL = 184.27</b>
                        </div>
                        <div className="au-bars">
                          {(s.dev?.au?.sBars || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="au-bar2">
                                <img src={t?.logo} alt="" />
                                <span>
                                  <i className={t?.cls} style={u(`width: ${t?.w ?? ''}%`)} />
                                </span>
                                <em>{t?.px}</em>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <div className="au-cta2 au-hl h3">Swap</div>
                        <i className="au-up u3" />
                      </div>
                    </div>
                    <div className="au-band">
                      <span className="au-port p1" />
                      <span className="au-port p2" />
                      <span className="au-port p3" />
                      <svg width="30" height="30" viewBox="-6 -6 112 112" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                        />
                      </svg>
                      <i />
                    </div>
                    <div className="au-infra">
                      {(s.dev?.au?.venueLogos || []).map((t, m) => (
                        <Fragment key={m}>
                          <img src={t?.src} alt="" />
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
            <footer className="au-foot">
              <span className="au-foot-l">
                <button type="button" className="au-a-p" onClick={s.dev?.au?.docPrivacy}>
                  Privacy
                </button>
                <button type="button" className="au-a-p" onClick={s.dev?.au?.docTerms}>
                  Terms
                </button>
                <button type="button" className="au-a-p" onClick={s.dev?.au?.docStatus}>
                  Status
                </button>
              </span>
              <button
                type="button"
                className="btn btn-icon sm"
                aria-label={s.themeLabel}
                title={s.themeLabel}
                onClick={s.toggleTheme}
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
                  <path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z" />
                </svg>
              </button>
            </footer>
          </div>
        </>
      ) : null}
      {s.dev?.authed ? (
        <>
          <div className={s.dev?.shellCls}>
            <aside className="dv-side" aria-label="UltraFinance">
              <div className="dv-brand">
                <span className="bmark" aria-hidden="true">
                  <svg width="22" height="22" viewBox="-6 -6 112 112">
                    <path
                      className="bmark-g"
                      fillRule="evenodd"
                      d="M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z"
                    />
                  </svg>
                </span>
                <b>UltraFinance</b>
              </div>
              <div className="dd dv-org">
                <button
                  type="button"
                  className="dv-app dv-app-b"
                  aria-haspopup="menu"
                  aria-expanded={s.dev?.acct?.orgStr}
                  aria-label="Switch organization"
                  onClick={s.dev?.acct?.toggleOrg}
                >
                  <img className="dv-org-logo" src={s.dev?.acct?.logo} alt="" />
                  <span className="dv-app-t">
                    <b>{s.dev?.app}</b>
                    <small>{s.dev?.acct?.who}</small>
                  </span>
                  <svg
                    className="dv-org-c"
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
                    <path d="m7 9 5-5 5 5M7 15l5 5 5-5" />
                  </svg>
                </button>
                {s.dev?.acct?.orgOpen ? (
                  <>
                    <button type="button" className="dd-scrim" aria-label="Close" onClick={s.dev?.acct?.closeOrg} />
                    <div className="dd-menu dv-menu dv-org-m" role="menu" aria-label="Account and organizations">
                      <div className="dv-org-me">
                        <img className="dv-av" src={s.dev?.acct?.av} alt="" />
                        <span className="dv-org-t">
                          <b>{s.dev?.acct?.name}</b>
                          <small>{s.dev?.acct?.email}</small>
                        </span>
                      </div>
                      <span className="dv-org-h">Organizations</span>
                      {(s.dev?.acct?.orgs || []).map((t, m) => (
                        <Fragment key={m}>
                          <button
                            type="button"
                            role="menuitemradio"
                            aria-checked={t?.sel}
                            className={t?.cls}
                            onClick={t?.pick}
                          >
                            <img className="dv-org-logo" src={t?.logo} alt="" />
                            <span className="dv-org-t">
                              <b>{t?.name}</b>
                              <small>{t?.role}</small>
                            </span>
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
                      <button
                        type="button"
                        role="menuitem"
                        className="dd-opt dv-org-o dv-org-x"
                        onClick={s.dev?.acct?.goSec}
                      >
                        <span className="dv-org-t">
                          <b>Account security</b>
                        </span>
                      </button>
                      <button type="button" role="menuitem" className="dd-opt dv-org-o" onClick={s.dev?.acct?.signOut}>
                        <span className="dv-org-t">
                          <b>Sign out</b>
                        </span>
                      </button>
                    </div>
                  </>
                ) : null}
              </div>
              <div className="dv-env" role="group" aria-label="Environment">
                <button
                  type="button"
                  className={s.dev?.envTest?.cls}
                  aria-pressed={s.dev?.envTest?.pressed}
                  onClick={s.dev?.envTest?.pick}
                >
                  <i className="dv-dot t" />
                  Test
                </button>
                <button
                  type="button"
                  className={s.dev?.envLive?.cls}
                  aria-pressed={s.dev?.envLive?.pressed}
                  onClick={s.dev?.envLive?.pick}
                >
                  <i className="dv-dot l" />
                  Live
                </button>
              </div>
              <nav className="dv-nav" aria-label="Sections">
                {(s.dev?.groups || []).map((t, m) => (
                  <Fragment key={m}>
                    <div className="dv-nav-g">
                      <span className="dv-nav-t">{t?.title}</span>
                      {(t?.items || []).map((M, ke) => (
                        <Fragment key={ke}>
                          <button type="button" className={M?.cls} aria-current={M?.cur} onClick={M?.go}>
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
                              <path d={M?.ic} />
                            </svg>
                            <span>{M?.label}</span>
                            {M != null && M.hasBadge ? (
                              <>
                                <em className={M?.badgeCls}>{M?.badge}</em>
                              </>
                            ) : null}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </Fragment>
                ))}
              </nav>
              <div className="dv-side-f">
                <button type="button" className="dv-nav-i" onClick={s.dev?.openDocs}>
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
                    <path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4zM20 5h-6a3 3 0 0 0-3 3" />
                  </svg>
                  <span>API reference</span>
                  <svg
                    width="15"
                    height="15"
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
                    <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />
                  </svg>
                </button>
                <button type="button" className="dv-nav-i" onClick={s.dev?.exit}>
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
                    <path d="M10 7 5 12l5 5M5 12h14" />
                  </svg>
                  <span>Back to OpenFutures</span>
                </button>
              </div>
            </aside>
            <div className="dv-main">
              <header className="dv-mtop">
                <div className="dv-mtop-r1">
                  <button
                    type="button"
                    className="btn btn-icon sm dv-mback"
                    aria-label="Back to OpenFutures"
                    onClick={s.dev?.exit}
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
                      <path d="M10 7 5 12l5 5M5 12h14" />
                    </svg>
                  </button>
                  <span className="dv-app-i sm">{s.dev?.appInit}</span>
                  <b className="dv-mapp">{s.dev?.app}</b>
                  <div className="dv-env sm" role="group" aria-label="Environment">
                    <button
                      type="button"
                      className={s.dev?.envTest?.cls}
                      aria-pressed={s.dev?.envTest?.pressed}
                      onClick={s.dev?.envTest?.pick}
                    >
                      <i className="dv-dot t" />
                      Test
                    </button>
                    <button
                      type="button"
                      className={s.dev?.envLive?.cls}
                      aria-pressed={s.dev?.envLive?.pressed}
                      onClick={s.dev?.envLive?.pick}
                    >
                      <i className="dv-dot l" />
                      Live
                    </button>
                  </div>
                </div>
                <nav className="dv-mnav" aria-label="Sections">
                  {(s.dev?.flat || []).map((t, m) => (
                    <Fragment key={m}>
                      <button type="button" className={t?.cls} aria-current={t?.cur} onClick={t?.go}>
                        {t?.label}
                        {t != null && t.hasBadge ? (
                          <>
                            <em className={t?.badgeCls}>{t?.badge}</em>
                          </>
                        ) : null}
                      </button>
                    </Fragment>
                  ))}
                </nav>
              </header>
              {s.dev?.isTest ? (
                <>
                  <div className="dv-testbar">
                    <span>
                      <i className="dv-dot t" />
                      Test mode
                    </span>
                    <button
                      type="button"
                      className="ib"
                      aria-label="Test data and test keys. Orders fill against simulated books and nothing moves on a venue or chain."
                      data-tip="Test data and test keys. Orders fill against simulated books and nothing moves on a venue or chain."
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
                  </div>
                </>
              ) : null}
              <div className="dv-inner">
                <div className="dv-ph">
                  {s.dev?.ag?.detActs ? (
                    <>
                      <button type="button" className="dv-back" onClick={s.dev?.ag?.back}>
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
                          <path d="M10 7 5 12l5 5M5 12h14" />
                        </svg>
                        <span>All agents</span>
                      </button>
                    </>
                  ) : null}
                  {s.dev?.kit?.isDetail ? (
                    <>
                      <button type="button" className="dv-back" onClick={s.dev?.kit?.back}>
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
                          <path d="M10 7 5 12l5 5M5 12h14" />
                        </svg>
                        <span>All kits</span>
                      </button>
                    </>
                  ) : null}
                  <h1 className="h-i">
                    {s.dev?.title}
                    <button type="button" className="ib" aria-label={s.dev?.help} data-tip={s.dev?.help}>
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
                  </h1>
                  <div className="dv-ph-a">
                    {s.dev?.cp?.canOff ? (
                      <>
                        <button type="button" className="btn dv-pa" onClick={s.dev?.cp?.turnOff}>
                          Turn off copy trading
                        </button>
                      </>
                    ) : null}
                    {s.dev?.pTreasury ? (
                      <>
                        <button type="button" className="btn btn-primary dv-pa" onClick={s.dev?.tr?.request}>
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
                            <path d="M12 19V5M6 11l6-6 6 6" />
                          </svg>
                          Request withdrawal
                        </button>
                      </>
                    ) : null}
                    {s.dev?.ag?.listActs ? (
                      <>
                        {s.dev?.ag?.canPauseAll ? (
                          <>
                            <button type="button" className="btn dv-pa" onClick={s.dev?.ag?.pauseAll}>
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
                                <path d="M8 5v14M16 5v14" />
                              </svg>
                              Pause all agents
                            </button>
                          </>
                        ) : null}
                        <button type="button" className="btn btn-primary dv-pa" onClick={s.dev?.ag?.create}>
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
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Create agent
                        </button>
                      </>
                    ) : null}
                    {s.dev?.ag?.detActs ? (
                      <>
                        {s.dev?.ag?.d?.canPause ? (
                          <>
                            <button type="button" className="btn dv-pa" onClick={s.dev?.ag?.d?.pause}>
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
                                <path d="M8 5v14M16 5v14" />
                              </svg>
                              Pause
                            </button>
                          </>
                        ) : null}
                        {s.dev?.ag?.d?.paused ? (
                          <>
                            <button type="button" className="btn dv-pa" onClick={s.dev?.ag?.d?.resume}>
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
                                <path d="M7 5l12 7-12 7z" />
                              </svg>
                              Resume
                            </button>
                          </>
                        ) : null}
                        <button type="button" className="btn dv-pa dv-danger" onClick={s.dev?.ag?.d?.revoke}>
                          Revoke
                        </button>
                      </>
                    ) : null}
                    {s.dev?.pKeys ? (
                      <>
                        <button type="button" className="btn btn-primary dv-pa" onClick={s.dev?.ky?.create}>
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
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Create restricted key
                        </button>
                      </>
                    ) : null}
                    {s.dev?.pWebhooks ? (
                      <>
                        <button type="button" className="btn btn-primary dv-pa" onClick={s.dev?.wh?.add}>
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
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Add endpoint
                        </button>
                      </>
                    ) : null}
                    {s.dev?.pTeam ? (
                      <>
                        <button type="button" className="btn btn-primary dv-pa" onClick={s.dev?.tm?.invite}>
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
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Invite member
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>
                {s.dev?.pOverview ? (
                  <>
                    <div className={s.dev?.ov?.r1Cls}>
                      <section className="dv-card dv-attn">
                        <div className="dv-ch">
                          <h2 className="h-i">
                            Needs Attention
                            <button
                              type="button"
                              className="ib"
                              aria-label="Approvals and failures waiting on your team, money first. Each link opens the page where you act on it."
                              data-tip="Approvals and failures waiting on your team, money first. Each link opens the page where you act on it."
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
                        </div>
                        {s.dev?.ov?.hasAttn ? (
                          <>
                            <ul className="dv-list">
                              {(s.dev?.ov?.attn || []).map((t, m) => (
                                <Fragment key={m}>
                                  <li className={t?.cls}>
                                    <span>
                                      <b className="num">{t?.n}</b>
                                      {t?.text}
                                    </span>
                                    <button type="button" className="dv-link" onClick={t?.go}>
                                      {t?.cta}
                                    </button>
                                  </li>
                                </Fragment>
                              ))}
                            </ul>
                          </>
                        ) : null}
                        {s.dev?.ov?.noAttn ? (
                          <>
                            <p className="dv-list-none">Nothing needs attention.</p>
                          </>
                        ) : null}
                      </section>
                      {s.dev?.ov?.showSetup ? (
                        <>
                          <section className="dv-card dv-setup">
                            <div className="dv-ch">
                              <h2 className="h-i">
                                Setup
                                <button
                                  type="button"
                                  className="ib"
                                  aria-label="What is left before your app is fully set up. Each step opens the page where you finish it."
                                  data-tip="What is left before your app is fully set up. Each step opens the page where you finish it."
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
                              <span className="dv-muted num">{s.dev?.ov?.stepsDone}</span>
                            </div>
                            <div className="dv-prog" aria-hidden="true">
                              <i style={u(`width: ${s.dev?.ov?.stepsPct ?? ''}%`)} />
                            </div>
                            <ul className="dv-list">
                              {(s.dev?.ov?.todo || []).map((t, m) => (
                                <Fragment key={m}>
                                  <li>
                                    <span>
                                      <b className="num">{t?.n}</b>
                                      {t?.label}
                                    </span>
                                    <button type="button" className="dv-link" onClick={t?.go}>
                                      Start
                                    </button>
                                  </li>
                                </Fragment>
                              ))}
                              {s.dev?.ov?.showDone ? (
                                <>
                                  {(s.dev?.ov?.doneSteps || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <li className="is-done">
                                        <span>
                                          <b>
                                            <svg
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
                                          </b>
                                          {t?.label}
                                        </span>
                                      </li>
                                    </Fragment>
                                  ))}
                                </>
                              ) : null}
                            </ul>
                            <button type="button" className="dv-link dv-setup-t" onClick={s.dev?.ov?.toggleDone}>
                              {s.dev?.ov?.doneLabel}
                            </button>
                          </section>
                        </>
                      ) : null}
                    </div>
                    <div className="dv-ovbar">
                      <span className="dv-ovbar-k">{s.dev?.ov?.prodNote}</span>
                      <div className="dv-env" role="group" aria-label="Product">
                        {(s.dev?.ov?.prod || []).map((t, m) => (
                          <Fragment key={m}>
                            <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                              {t?.label}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="dv-kpis dv-kpis-4">
                      {(s.dev?.ov?.kpis || []).map((t, m) => (
                        <Fragment key={m}>
                          <div className="dv-kpi">
                            <span className="dv-kl h-i">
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
                            <small className="num">
                              <span className={t?.chgCls}>{t?.chg}</span> {t?.sub}
                            </small>
                            {t != null && t.hasSplit ? (
                              <>
                                <span className="dv-kpi-sp" title={t?.split}>
                                  <i className="dv-spb" aria-hidden="true">
                                    <i className="p" style={u(`width: ${t?.pct ?? ''}%`)} />
                                    <i className="s" />
                                  </i>
                                  <small>{t?.split}</small>
                                </span>
                              </>
                            ) : null}
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <div className="dv-ov-r3">
                      <section className="dv-card">
                        <div className="dv-ch">
                          <h2 className="h-i">
                            Volume, 30 Days (USD)
                            <button
                              type="button"
                              className="ib"
                              aria-label="Daily notional traded by your users, split by product."
                              data-tip="Daily notional traded by your users, split by product."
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
                          <div className="dv-lg num">
                            <span className={s.dev?.ov?.lgP}>
                              <i className="dv-lp" />
                              Perps
                            </span>
                            <span className={s.dev?.ov?.lgS}>
                              <i className="dv-ls" />
                              Spot
                            </span>
                            <b>{s.dev?.ov?.total30}</b>
                          </div>
                        </div>
                        <div className="dv-chart">
                          <svg className="dv-svg" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
                            <defs>
                              <linearGradient id="dvSpotG" x1="0" y1="0" x2="0" y2="1">
                                <stop className="dv-gs0" offset="0" />
                                <stop className="dv-gs1" offset="1" />
                              </linearGradient>
                              <linearGradient id="dvPerpG" x1="0" y1="0" x2="0" y2="1">
                                <stop className="dv-gp0" offset="0" />
                                <stop className="dv-gp1" offset="1" />
                              </linearGradient>
                            </defs>
                            <path d="M0 110H1000M0 20H1000" className="dv-grid" />
                            <path d={s.dev?.ov?.barsP} className="dv-bp" />
                            <path d={s.dev?.ov?.barsS} className="dv-bs" />
                          </svg>
                          <span className="dv-y t num">{s.dev?.ov?.yTop}</span>
                          <span className="dv-y m num">{s.dev?.ov?.yMid}</span>
                          {s.dev?.ov?.hasTip ? (
                            <>
                              <i className="dv-vl" style={u(`left: ${s.dev?.ov?.tipLeft ?? ''}%`)} />
                              <div
                                className={`${s.dev?.ov?.tipSide ?? ''} dv-tip num`}
                                style={u(`left: ${s.dev?.ov?.tipLeft ?? ''}%`)}
                              >
                                <b>{s.dev?.ov?.tipDate}</b>
                                <span>
                                  <i className="dv-lp" />
                                  Perps<em>{s.dev?.ov?.tipP}</em>
                                </span>
                                <span>
                                  <i className="dv-ls" />
                                  Spot<em>{s.dev?.ov?.tipS}</em>
                                </span>
                              </div>
                            </>
                          ) : null}
                          <div
                            className="dv-hit"
                            onPointerMove={s.dev?.ov?.move}
                            onPointerDown={s.dev?.ov?.move}
                            onPointerLeave={s.dev?.ov?.leave}
                          />
                        </div>
                        <div className="dv-x num">
                          {(s.dev?.ov?.x || []).map((t, m) => (
                            <Fragment key={m}>
                              <span style={u(`left: ${t?.x ?? ''}%`)}>{t?.t}</span>
                            </Fragment>
                          ))}
                        </div>
                        <div className="dv-topv">
                          <b>Top venues, 24h</b>
                          {(s.dev?.ov?.topVen || []).map((t, m) => (
                            <Fragment key={m}>
                              <span className="dv-tv">
                                <img src={t?.logo} alt="" />
                                <em>{t?.name}</em>
                                <i>{t?.share}</i>
                              </span>
                            </Fragment>
                          ))}
                          <span className="dv-tv-m">{s.dev?.ov?.topVenMore}</span>
                        </div>
                      </section>
                      <section className="dv-card">
                        <div className="dv-ch">
                          <h2 className="h-i">
                            API Health, 24h
                            <button
                              type="button"
                              className="ib"
                              aria-label="Traffic from every key on this app in the selected environment."
                              data-tip="Traffic from every key on this app in the selected environment."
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
                          <button type="button" className="dv-link" onClick={s.dev?.ov?.goLogs}>
                            View logs
                          </button>
                        </div>
                        <dl className="dv-stats num">
                          {(s.dev?.ov?.health || []).map((t, m) => (
                            <Fragment key={m}>
                              <div>
                                <dt>{t?.k}</dt>
                                <dd className={t?.cls}>{t?.v}</dd>
                              </div>
                            </Fragment>
                          ))}
                        </dl>
                      </section>
                    </div>
                    {s.dev?.ov?.showQs ? (
                      <>
                        <section className="dv-card dv-req dv-qs">
                          <div className="dv-ch">
                            <h2 className="h-i">
                              Quickstart
                              <button
                                type="button"
                                className="ib"
                                aria-label="Your first call with your test key filled in. REST places an order; WebSocket streams order and position events."
                                data-tip="Your first call with your test key filled in. REST places an order; WebSocket streams order and position events."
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
                            <div className="dv-ch-r">
                              <span className="dv-ep">
                                <em className="dv-m">{s.dev?.ov?.qs?.m}</em>
                                {s.dev?.ov?.qs?.path}
                              </span>
                              <div className="dv-env dv-qs-seg" role="group" aria-label="Protocol">
                                {(s.dev?.ov?.qs?.seg || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <button
                                      type="button"
                                      className={t?.cls}
                                      aria-pressed={t?.pressed}
                                      onClick={t?.pick}
                                    >
                                      {t?.label}
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="dv-req-b">
                            <div className="dv-cg">
                              <div className="dv-cg-h">
                                <div className="dv-cg-tabs" role="tablist" aria-label="Language">
                                  {(s.dev?.ov?.qs?.tabs || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <button
                                        type="button"
                                        role="tab"
                                        className={t?.cls}
                                        aria-selected={t?.pressed}
                                        onClick={t?.pick}
                                      >
                                        {t?.label}
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                                <button
                                  type="button"
                                  className="dv-icb"
                                  aria-label="Copy code"
                                  onClick={s.dev?.ov?.qs?.copy}
                                >
                                  <svg
                                    width="15"
                                    height="15"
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
                                    <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                                  </svg>
                                </button>
                              </div>
                              <pre className="dv-cg-b mono">
                                {(s.dev?.ov?.qs?.lines || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span className="dv-cl">
                                      {(t?.toks || []).map((M, ke) => (
                                        <Fragment key={ke}>
                                          <span className={M?.k}>{M?.t}</span>
                                        </Fragment>
                                      ))}
                                    </span>
                                  </Fragment>
                                ))}
                              </pre>
                            </div>
                            <div className="dv-cg dv-cg-r">
                              <div className="dv-cg-h">
                                <span className="dv-cg-t">{s.dev?.ov?.qs?.respTitle}</span>
                                <button
                                  type="button"
                                  className="dv-icb"
                                  aria-label="Copy response"
                                  onClick={s.dev?.ov?.qs?.copyResp}
                                >
                                  <svg
                                    width="15"
                                    height="15"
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
                                    <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                                  </svg>
                                </button>
                              </div>
                              <pre className="dv-cg-b mono">
                                {(s.dev?.ov?.qs?.resp || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span className="dv-cl">
                                      {(t?.toks || []).map((M, ke) => (
                                        <Fragment key={ke}>
                                          <span className={M?.k}>{M?.t}</span>
                                        </Fragment>
                                      ))}
                                    </span>
                                  </Fragment>
                                ))}
                              </pre>
                            </div>
                          </div>
                        </section>
                      </>
                    ) : null}
                  </>
                ) : null}
                {s.dev?.pAnalytics ? (
                  <>
                    <div className="dv-anbar">
                      <div className="dv-anbar-r">
                        <div className="dv-seg" role="group" aria-label="Range">
                          {(s.dev?.an?.ranges || []).map((t, m) => (
                            <Fragment key={m}>
                              <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                {t?.label}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                        <div className="dd dv-dd dv-dd-r dv-anp">
                          <button
                            type="button"
                            className={s.dev?.an?.prod?.btnCls}
                            aria-haspopup="listbox"
                            aria-expanded={s.dev?.an?.prod?.openStr}
                            aria-label={s.dev?.an?.prod?.label}
                            onClick={s.dev?.an?.prod?.toggle}
                          >
                            <span>{s.dev?.an?.prod?.cur}</span>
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
                          {s.dev?.an?.prod?.open ? (
                            <>
                              <button
                                type="button"
                                className="dd-scrim"
                                aria-label="Close"
                                onClick={s.dev?.an?.prod?.close}
                              />
                              <div className="dd-menu dv-menu" role="listbox" aria-label={s.dev?.an?.prod?.label}>
                                {(s.dev?.an?.prod?.opts || []).map((t, m) => (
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
                        <label className="dv-swl">
                          <span>Compare</span>
                          <button
                            type="button"
                            className={s.dev?.an?.cmp?.cls}
                            role="switch"
                            aria-checked={s.dev?.an?.cmp?.str}
                            aria-label="Compare to the previous period"
                            onClick={s.dev?.an?.toggleCmp}
                          >
                            <i />
                          </button>
                        </label>
                      </div>
                      <div className="dv-seg" role="group" aria-label="Analytics view">
                        {(s.dev?.an?.tabs || []).map((t, m) => (
                          <Fragment key={m}>
                            <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                              {t?.label}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="dv-kpis">
                      {(s.dev?.an?.kpis || []).map((t, m) => (
                        <Fragment key={m}>
                          <div className="dv-kpi">
                            <span className="dv-kl h-i">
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
                            {t != null && t.has ? (
                              <>
                                <small className="num">
                                  <span className={t?.chgCls}>{t?.chg}</span> {t?.sub}
                                </small>
                              </>
                            ) : null}
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    {s.dev?.an?.hasCards ? (
                      <>
                        <div className="ac-grid dv-acg">
                          {(s.dev?.an?.cards || []).map((t, m) => {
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
                                        <svg
                                          className="ac-svg"
                                          viewBox="0 0 1000 300"
                                          preserveAspectRatio="none"
                                          aria-hidden="true"
                                        >
                                          {t != null && t.hasBand ? (
                                            <>
                                              <rect
                                                x={t?.bandX}
                                                y="0"
                                                width={t?.bandW}
                                                height="300"
                                                className="ac-band"
                                              />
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
                                              <button
                                                type="button"
                                                className="dd-scrim"
                                                aria-label="Close"
                                                onClick={t?.gran?.close}
                                              />
                                              <div
                                                className="dd-menu ac-menu"
                                                role="listbox"
                                                aria-label={t?.gran?.label}
                                              >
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
                                          <button
                                            type="button"
                                            className={E?.cls}
                                            aria-pressed={E?.pressed}
                                            onClick={E?.toggle}
                                          >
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
                      </>
                    ) : null}
                    {s.dev?.an?.isTrading ? (
                      <>
                        <section className="dv-card dv-tcard">
                          <div className="dv-ch">
                            <h2 className="h-i">
                              Top Markets
                              <button
                                type="button"
                                className="ib"
                                aria-label="The markets your users traded most in the selected range."
                                data-tip="The markets your users traded most in the selected range."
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
                          </div>
                          <div className="dv-tw">
                            <div className="dv-t dv-t-anm" role="table" aria-label="Top markets">
                              <div className="dv-tr dv-th" role="row">
                                {(s.dev?._h?.anm || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span role="columnheader" aria-sort={t?.aria}>
                                      {t != null && t.has ? (
                                        <>
                                          <button type="button" className={t?.cls} onClick={t?.toggle}>
                                            {t?.label}
                                            <svg
                                              width="13"
                                              height="13"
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
                                              <path d={t?.arrow} />
                                            </svg>
                                          </button>
                                        </>
                                      ) : null}
                                      {t != null && t.plain ? <>{t?.label}</> : null}
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                              {(s.dev?.an?.mkts || []).map((t, m) => (
                                <Fragment key={m}>
                                  <div className="dv-tr" role="row">
                                    <span role="cell" className="dv-mc">
                                      <img className="logo sm" src={t?.logo} alt="" />
                                      <span>
                                        <b>{t?.sym}</b>
                                        <small>{t?.name}</small>
                                      </span>
                                    </span>
                                    <span role="cell">{t?.prod}</span>
                                    <span role="cell" className="num">
                                      {t?.vol}
                                    </span>
                                    <span role="cell" className="num">
                                      {t?.trades}
                                    </span>
                                    <span role="cell" className="num">
                                      {t?.traders}
                                    </span>
                                    <span role="cell" className="num">
                                      {t?.fees}
                                    </span>
                                    <span role="cell" className={`num ${t?.chgCls ?? ''}`}>
                                      {t?.chg}
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                              {s.dev?.an?.noMkts ? (
                                <>
                                  <div className="dv-empty">
                                    <b>No markets for this product</b>
                                    <span>Pick another product above.</span>
                                  </div>
                                </>
                              ) : null}
                            </div>
                          </div>
                        </section>
                      </>
                    ) : null}
                    {s.dev?.an?.isRevenue ? (
                      <>
                        <section className="dv-card dv-tcard">
                          <div className="dv-ch">
                            <div>
                              <h2 className="h-i">
                                Top Traders by Fees
                                <button
                                  type="button"
                                  className="ib"
                                  aria-label="Shows how much of your revenue depends on a few traders."
                                  data-tip="Shows how much of your revenue depends on a few traders."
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
                              <p className="dv-chs">{s.dev?.an?.topShare}</p>
                            </div>
                          </div>
                          <div className="dv-tw">
                            <div className="dv-t dv-t-ant" role="table" aria-label="Top traders by fees">
                              <div className="dv-tr dv-th" role="row">
                                {(s.dev?._h?.ant || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span role="columnheader" aria-sort={t?.aria}>
                                      {t != null && t.has ? (
                                        <>
                                          <button type="button" className={t?.cls} onClick={t?.toggle}>
                                            {t?.label}
                                            <svg
                                              width="13"
                                              height="13"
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
                                              <path d={t?.arrow} />
                                            </svg>
                                          </button>
                                        </>
                                      ) : null}
                                      {t != null && t.plain ? <>{t?.label}</> : null}
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                              {(s.dev?.an?.top || []).map((t, m) => (
                                <Fragment key={m}>
                                  <div className="dv-tr" role="row">
                                    <span role="cell" className="dv-uc">
                                      <img className="dv-av" src={t?.av} alt="" />
                                      <span>
                                        <b>{t?.handle}</b>
                                      </span>
                                    </span>
                                    <span role="cell" className="num">
                                      {t?.fees}
                                    </span>
                                    <span role="cell" className="num">
                                      <span className="dv-bar">
                                        <i style={u(`width: ${t?.share ?? ''}%`)} />
                                      </span>
                                      {t?.share}
                                    </span>
                                    <span role="cell">{t?.prods}</span>
                                    <span role="cell" className="dv-muted">
                                      {t?.last}
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </section>
                      </>
                    ) : null}
                    {s.dev?.an?.isTraders ? (
                      <>
                        <div className="dv-g2">
                          <section className="dv-card">
                            <div className="dv-ch">
                              <h2 className="h-i">
                                Activation Funnel
                                <button
                                  type="button"
                                  className="ib"
                                  aria-label="Signups in the selected range and how far they got."
                                  data-tip="Signups in the selected range and how far they got."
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
                            </div>
                            <ol className="dv-fun">
                              {(s.dev?.an?.funnel || []).map((t, m) => (
                                <Fragment key={m}>
                                  <li>
                                    <div className="dv-fun-h">
                                      <b>{t?.label}</b>
                                      <span className="num">
                                        <b>{t?.n}</b>
                                        <small>{t?.pct}%</small>
                                      </span>
                                    </div>
                                    <span className="dv-fun-b">
                                      <i style={u(`width: ${t?.w ?? ''}%`)} />
                                    </span>
                                    <small className="dv-fun-s">{t?.step}</small>
                                  </li>
                                </Fragment>
                              ))}
                            </ol>
                          </section>
                          <section className="dv-card dv-tcard">
                            <div className="dv-ch">
                              <h2 className="h-i">
                                Acquisition by Source
                                <button
                                  type="button"
                                  className="ib"
                                  aria-label="Where your signups came from, and how well each source turns into revenue."
                                  data-tip="Where your signups came from, and how well each source turns into revenue."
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
                            </div>
                            <div className="dv-tw">
                              <div className="dv-t dv-t-src" role="table" aria-label="Acquisition by source">
                                <div className="dv-tr dv-th" role="row">
                                  {(s.dev?._h?.src || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <span role="columnheader" aria-sort={t?.aria}>
                                        {t != null && t.has ? (
                                          <>
                                            <button type="button" className={t?.cls} onClick={t?.toggle}>
                                              {t?.label}
                                              <svg
                                                width="13"
                                                height="13"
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
                                                <path d={t?.arrow} />
                                              </svg>
                                            </button>
                                          </>
                                        ) : null}
                                        {t != null && t.plain ? <>{t?.label}</> : null}
                                      </span>
                                    </Fragment>
                                  ))}
                                </div>
                                {(s.dev?.an?.src || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <div className="dv-tr" role="row">
                                      <span role="cell">
                                        <b>{t?.src}</b>
                                      </span>
                                      <span role="cell" className="num">
                                        {t?.signups}
                                      </span>
                                      <span role="cell" className="num">
                                        {t?.funded}
                                      </span>
                                      <span role="cell" className="num">
                                        {t?.rev}
                                      </span>
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          </section>
                        </div>
                        <section className="dv-card dv-tcard">
                          <div className="dv-ch">
                            <h2 className="h-i">
                              Weekly Cohort Retention (%)
                              <button
                                type="button"
                                className="ib"
                                aria-label="Each row is the traders who placed a first order that week. Each column shows the share still trading N weeks later."
                                data-tip="Each row is the traders who placed a first order that week. Each column shows the share still trading N weeks later."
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
                          </div>
                          <div className="dv-tw">
                            <div className="dv-t dv-t-coh" role="table" aria-label="Weekly cohort retention">
                              <div className="dv-tr dv-th" role="row">
                                <span role="columnheader">Cohort</span>
                                <span role="columnheader">Traders</span>
                                {(s.dev?.an?.cohHead || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span role="columnheader">{t?.w}</span>
                                  </Fragment>
                                ))}
                              </div>
                              {(s.dev?.an?.coh || []).map((t, m) => (
                                <Fragment key={m}>
                                  <div className="dv-tr" role="row">
                                    <span role="cell">
                                      <b>{t?.week}</b>
                                    </span>
                                    <span role="cell" className="num dv-muted">
                                      {t?.size}
                                    </span>
                                    {(t?.cells || []).map((M, ke) => (
                                      <Fragment key={ke}>
                                        <span
                                          role="cell"
                                          className={`${M?.cls ?? ''} num`}
                                          style={u(`background: ${M?.bg ?? ''}`)}
                                        >
                                          {M?.v}
                                        </span>
                                      </Fragment>
                                    ))}
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </section>
                      </>
                    ) : null}
                    {s.dev?.an?.isExecution ? (
                      <>
                        <div className="dv-g2 dv-g-ex">
                          <section className="dv-card">
                            <div className="dv-ch">
                              <h2 className="h-i">
                                Slippage by Order Size (bps)
                                <button
                                  type="button"
                                  className="ib"
                                  aria-label="Median and 95th percentile gap between the quoted price and the fill price."
                                  data-tip="Median and 95th percentile gap between the quoted price and the fill price."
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
                              <div className="dv-lg num">
                                <span>
                                  <i className="dv-ls" />
                                  p50
                                </span>
                                <span>
                                  <i className="dv-lq" />
                                  p95
                                </span>
                              </div>
                            </div>
                            <ul className="dv-slip">
                              {(s.dev?.an?.slip || []).map((t, m) => (
                                <Fragment key={m}>
                                  <li>
                                    <b>{t?.size}</b>
                                    <span className="dv-slip-b">
                                      <i className="p95" style={u(`width: ${t?.w95 ?? ''}%`)} />
                                      <i className="p50" style={u(`width: ${t?.w50 ?? ''}%`)} />
                                    </span>
                                    <span className="num dv-slip-v">
                                      {t?.p50}
                                      <small>{t?.p95}</small>
                                    </span>
                                  </li>
                                </Fragment>
                              ))}
                            </ul>
                          </section>
                          <section className="dv-card dv-tcard">
                            <div className="dv-ch">
                              <h2 className="h-i">
                                Venues
                                <button
                                  type="button"
                                  className="ib"
                                  aria-label={'Execution on each venue your users\\u2019 orders reached.'}
                                  data-tip={'Execution on each venue your users\\u2019 orders reached.'}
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
                            </div>
                            <div className="dv-tw">
                              <div className="dv-t dv-t-ven" role="table" aria-label="Venues">
                                <div className="dv-tr dv-th" role="row">
                                  {(s.dev?._h?.ven || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <span role="columnheader" aria-sort={t?.aria}>
                                        {t != null && t.has ? (
                                          <>
                                            <button type="button" className={t?.cls} onClick={t?.toggle}>
                                              {t?.label}
                                              <svg
                                                width="13"
                                                height="13"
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
                                                <path d={t?.arrow} />
                                              </svg>
                                            </button>
                                          </>
                                        ) : null}
                                        {t != null && t.plain ? <>{t?.label}</> : null}
                                      </span>
                                    </Fragment>
                                  ))}
                                </div>
                                {(s.dev?.an?.vens || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <div className="dv-tr" role="row">
                                      <span role="cell" className="dv-mc">
                                        <img className="logo xs" src={t?.logo} data-venue="1" alt="" />
                                        <span>
                                          <b>{t?.name}</b>
                                        </span>
                                      </span>
                                      <span role="cell" className="num">
                                        {t?.share}
                                      </span>
                                      <span role="cell" className="num">
                                        {t?.fill}
                                      </span>
                                      <span role="cell" className="num">
                                        {t?.partial}
                                      </span>
                                      <span role="cell" className="num">
                                        {t?.slip}
                                      </span>
                                      <span role="cell" className="num">
                                        {t?.lat}
                                      </span>
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          </section>
                        </div>
                      </>
                    ) : null}
                  </>
                ) : null}
                {s.dev?.pMarkets ? (
                  <>
                    <section className="dv-card">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Venue by Product
                          <button
                            type="button"
                            className="ib"
                            aria-label="Smart routing sends each order to the venue with the best all-in price. Pick a venue to pin a product to it."
                            data-tip="Smart routing sends each order to the venue with the best all-in price. Pick a venue to pin a product to it."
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
                      </div>
                      <div className="dv-prods">
                        {(s.dev?.mk?.prods || []).map((t, m) => {
                          return (
                            <Fragment key={m}>
                              <div className={t?.rowCls}>
                                <div className="dv-prod-l">
                                  <b>{t?.name}</b>
                                  <small>{t?.sub}</small>
                                </div>
                                <span className="dv-stack">
                                  {(t?.logos || []).map((Qa, Ns) => (
                                    <Fragment key={Ns}>
                                      <img
                                        className="logo xs"
                                        src={Qa?.logo}
                                        data-venue="1"
                                        alt={Qa?.name}
                                        title={Qa?.name}
                                      />
                                    </Fragment>
                                  ))}
                                </span>
                                <span className="dv-prod-c num">{t?.count}</span>
                                <div className="dd dv-dd ">
                                  <button
                                    type="button"
                                    className={t?.venue?.btnCls}
                                    aria-haspopup="listbox"
                                    aria-expanded={t?.venue?.openStr}
                                    aria-label={t?.venue?.label}
                                    onClick={t?.venue?.toggle}
                                  >
                                    <span>{t?.venue?.cur}</span>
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
                                  {t?.venue?.open ? (
                                    <>
                                      <button
                                        type="button"
                                        className="dd-scrim"
                                        aria-label="Close"
                                        onClick={t?.venue?.close}
                                      />
                                      <div className="dd-menu dv-menu" role="listbox" aria-label={t?.venue?.label}>
                                        {(t?.venue?.opts || []).map((Qa, Ns) => (
                                          <Fragment key={Ns}>
                                            <button
                                              type="button"
                                              role="option"
                                              aria-selected={Qa?.sel}
                                              className={Qa?.cls}
                                              onClick={Qa?.pick}
                                            >
                                              <span>{Qa?.label}</span>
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
                                <button
                                  type="button"
                                  className={t?.sw?.cls}
                                  role="switch"
                                  aria-checked={t?.sw?.str}
                                  aria-label={`Offer ${t?.name ?? ''} to your users`}
                                  onClick={t?.toggle}
                                >
                                  <i />
                                </button>
                              </div>
                            </Fragment>
                          )
                        })}
                      </div>
                    </section>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch dv-ch-t">
                        <h2 className="h-i">
                          Markets
                          <button
                            type="button"
                            className="ib"
                            aria-label="Delisted markets disappear for your users. Open positions can still be closed."
                            data-tip="Delisted markets disappear for your users. Open positions can still be closed."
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
                        <div className="dv-ch-a">
                          <label className="search dv-search">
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
                              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5" />
                            </svg>
                            <input
                              type="text"
                              placeholder="Search markets"
                              aria-label="Search markets"
                              value={s.dev?.mk?.q ?? ''}
                              onChange={s.dev?.mk?.onQ}
                              autoCapitalize="none"
                              autoCorrect="off"
                              spellCheck="false"
                            />
                          </label>
                          <div className="dv-seg" role="group" aria-label="Product">
                            {(s.dev?.mk?.tabs || []).map((t, m) => (
                              <Fragment key={m}>
                                <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                  {t?.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-mk" role="table" aria-label="Markets">
                          <div className="dv-tr dv-th" role="row">
                            {(s.dev?.mk?.heads || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader" aria-sort={t?.aria}>
                                  {t != null && t.has ? (
                                    <>
                                      <button type="button" className={t?.cls} onClick={t?.toggle}>
                                        {t?.label}
                                        <svg
                                          width="13"
                                          height="13"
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
                                          <path d={t?.arrow} />
                                        </svg>
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.plain ? <>{t?.label}</> : null}
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.mk?.rows || []).map((t, m) => {
                            return (
                              <Fragment key={m}>
                                <div className={t?.rowCls} role="row">
                                  <span role="cell" className="dv-mc">
                                    <img className="logo sm" src={t?.logo} alt="" />
                                    <span>
                                      <b>{t?.sym}</b>
                                      <small>{t?.name}</small>
                                    </span>
                                  </span>
                                  <span role="cell">{t?.cat}</span>
                                  <span role="cell">
                                    <span className="dv-stack">
                                      {(t?.vlogos || []).map((we, Qt) => (
                                        <Fragment key={Qt}>
                                          <img
                                            className="logo xs"
                                            src={we?.logo}
                                            data-venue="1"
                                            alt={we?.name}
                                            title={we?.name}
                                          />
                                        </Fragment>
                                      ))}
                                      <small className="dv-more">{t?.vmore}</small>
                                    </span>
                                  </span>
                                  <span role="cell" className="num">
                                    {t?.lev}
                                  </span>
                                  <span role="cell" className="num">
                                    {t?.vol}
                                  </span>
                                  <span role="cell">
                                    <button
                                      type="button"
                                      className={t?.sw?.cls}
                                      role="switch"
                                      aria-checked={t?.sw?.str}
                                      aria-label={`List ${t?.sym ?? ''}`}
                                      onClick={t?.toggle}
                                    >
                                      <i />
                                    </button>
                                  </span>
                                </div>
                              </Fragment>
                            )
                          })}
                          {s.dev?.mk?.none ? (
                            <>
                              <div className="dv-empty">
                                <b>No markets match</b>
                                <span>Try another ticker or product.</span>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </div>
                      {s.dev?.mk?.pager?.multi ? (
                        <>
                          <div className="dv-pg num">
                            <span className="pgx-t">{s.dev?.mk?.pager?.text}</span>
                            <span className="pgx-c">
                              <button
                                type="button"
                                className="pgx-a"
                                aria-label="Previous page"
                                disabled={!!s.dev?.mk?.pager?.prevDis}
                                onClick={s.dev?.mk?.pager?.prev}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m15 18-6-6 6-6" />
                                </svg>
                              </button>
                              {(s.dev?.mk?.pager?.nums || []).map((t, m) => (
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
                                disabled={!!s.dev?.mk?.pager?.nextDis}
                                onClick={s.dev?.mk?.pager?.next}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </>
                      ) : null}
                    </section>
                  </>
                ) : null}
                {s.dev?.pUsers ? (
                  <>
                    <div className="dv-kpis">
                      {(s.dev?.us?.kpis || []).map((t, m) => (
                        <Fragment key={m}>
                          <div className="dv-kpi">
                            <span className="dv-kl h-i">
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
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch dv-ch-t">
                        <h2>All Users</h2>
                        <div className="dv-ch-a">
                          <label className="search dv-search">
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
                              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5" />
                            </svg>
                            <input
                              type="text"
                              placeholder="Search users, IDs or countries"
                              aria-label="Search users, IDs or countries"
                              value={s.dev?.us?.q ?? ''}
                              onChange={s.dev?.us?.onQ}
                              autoCapitalize="none"
                              autoCorrect="off"
                              spellCheck="false"
                            />
                          </label>
                          <div className="dv-seg" role="group" aria-label="Filter users">
                            {(s.dev?.us?.filters || []).map((t, m) => (
                              <Fragment key={m}>
                                <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                  {t?.label}
                                  <em className="num">{t?.count}</em>
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-us" role="table" aria-label="Users">
                          <div className="dv-tr dv-th" role="row">
                            {(s.dev?.us?.heads || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader" aria-sort={t?.aria}>
                                  {t != null && t.has ? (
                                    <>
                                      <button type="button" className={t?.cls} onClick={t?.toggle}>
                                        {t?.label}
                                        <svg
                                          width="13"
                                          height="13"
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
                                          <path d={t?.arrow} />
                                        </svg>
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.plain ? <>{t?.label}</> : null}
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.us?.rows || []).map((t, m) => (
                            <Fragment key={m}>
                              <button type="button" className="dv-tr dv-tr-b" role="row" onClick={t?.open}>
                                <span role="cell" className="dv-uc">
                                  <img className="dv-av" src={t?.av} alt="" />
                                  <span>
                                    <b>{t?.handle}</b>
                                    <small>{t?.id}</small>
                                  </span>
                                </span>
                                <span role="cell">
                                  <span className="dv-ctry">
                                    <img className="dv-flag" src={t?.flag} alt="" />
                                    {t?.country}
                                  </span>
                                </span>
                                <span role="cell">
                                  <em className={t?.tierCls}>{t?.tier}</em>
                                </span>
                                <span role="cell" className="num">
                                  {t?.bal}
                                </span>
                                <span role="cell" className="num">
                                  {t?.vol}
                                </span>
                                <span role="cell">
                                  <em className={t?.stCls}>{t?.st}</em>
                                </span>
                                <span role="cell" className="dv-muted">
                                  {t?.joined}
                                </span>
                              </button>
                            </Fragment>
                          ))}
                          {s.dev?.us?.none ? (
                            <>
                              <div className="dv-empty">
                                <b>No users match</b>
                                <span>Try a handle, a user ID or a country.</span>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </div>
                      {s.dev?.us?.pager?.multi ? (
                        <>
                          <div className="dv-pg num">
                            <span className="pgx-t">{s.dev?.us?.pager?.text}</span>
                            <span className="pgx-c">
                              <button
                                type="button"
                                className="pgx-a"
                                aria-label="Previous page"
                                disabled={!!s.dev?.us?.pager?.prevDis}
                                onClick={s.dev?.us?.pager?.prev}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m15 18-6-6 6-6" />
                                </svg>
                              </button>
                              {(s.dev?.us?.pager?.nums || []).map((t, m) => (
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
                                disabled={!!s.dev?.us?.pager?.nextDis}
                                onClick={s.dev?.us?.pager?.next}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </>
                      ) : null}
                    </section>
                  </>
                ) : null}
                {s.dev?.pTreasury ? (
                  <>
                    <div className="dv-kpis">
                      {(s.dev?.tr?.kpis || []).map((t, m) => (
                        <Fragment key={m}>
                          <div className="dv-kpi">
                            <span className="dv-kl h-i">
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
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Waiting for Approval
                          <button
                            type="button"
                            className="ib"
                            aria-label={s.dev?.tr?.thrHelp}
                            data-tip={s.dev?.tr?.thrHelp}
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
                      </div>
                      {s.dev?.tr?.hasAppr ? (
                        <>
                          <div className="dv-apprs">
                            {(s.dev?.tr?.appr || []).map((t, m) => (
                              <Fragment key={m}>
                                <div className="dv-appr">
                                  <div className="dv-appr-l">
                                    <b>{t?.kind}</b>
                                    <small>
                                      {'To '}
                                      {t?.dest}
                                      {' on '}
                                      {t?.net}
                                    </small>
                                  </div>
                                  <div className="dv-appr-a num">
                                    <b>{t?.amt}</b>
                                    <small>USD</small>
                                  </div>
                                  <div className="dv-appr-by">
                                    {t != null && t.person ? (
                                      <>
                                        <img className="dv-av sm" src={t?.av} alt="" />
                                      </>
                                    ) : null}
                                    <span>
                                      <b>{t?.by}</b>
                                      <small>{t?.byLine}</small>
                                    </span>
                                  </div>
                                  <span className="dv-chip num">
                                    {t?.prog}
                                    {' approvals'}
                                  </span>
                                  <div className="dv-appr-act">
                                    <button type="button" className="btn sm dv-rej" onClick={t?.reject}>
                                      Reject
                                    </button>
                                    {t != null && t.canApprove ? (
                                      <>
                                        <button type="button" className="btn btn-primary sm" onClick={t?.approve}>
                                          Approve
                                        </button>
                                      </>
                                    ) : null}
                                    {t != null && t.cantApprove ? (
                                      <>
                                        <span className="dv-wait h-i">
                                          Needs another approver
                                          <button type="button" className="ib" aria-label={t?.why} data-tip={t?.why}>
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
                                      </>
                                    ) : null}
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </>
                      ) : null}
                      {s.dev?.tr?.noAppr ? (
                        <>
                          <div className="dv-empty">
                            <b>Nothing waiting</b>
                            <span>Moves above your threshold show up here for a second approver.</span>
                          </div>
                        </>
                      ) : null}
                    </section>
                    <div className="dv-g1">
                      <section className="dv-card dv-tcard">
                        <div className="dv-ch">
                          <h2 className="h-i">
                            Balances by Network
                            <button
                              type="button"
                              className="ib"
                              aria-label="USDC held for your app on each network. UltraFinance moves funds to the venue that fills each order."
                              data-tip="USDC held for your app on each network. UltraFinance moves funds to the venue that fills each order."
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
                        </div>
                        <div className="dv-tw">
                          <div className="dv-t dv-t-net" role="table" aria-label="Balances by network">
                            <div className="dv-tr dv-th" role="row">
                              {(s.dev?.tr?.netHeads || []).map((t, m) => (
                                <Fragment key={m}>
                                  <span role="columnheader" aria-sort={t?.aria}>
                                    {t != null && t.has ? (
                                      <>
                                        <button type="button" className={t?.cls} onClick={t?.toggle}>
                                          {t?.label}
                                          <svg
                                            width="13"
                                            height="13"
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
                                            <path d={t?.arrow} />
                                          </svg>
                                        </button>
                                      </>
                                    ) : null}
                                    {t != null && t.plain ? <>{t?.label}</> : null}
                                  </span>
                                </Fragment>
                              ))}
                            </div>
                            {(s.dev?.tr?.nets || []).map((t, m) => (
                              <Fragment key={m}>
                                <div className="dv-tr" role="row">
                                  <span role="cell" className="dv-mc">
                                    <img className="logo xs" src={t?.logo} alt="" />
                                    <span>
                                      <b>{t?.net}</b>
                                      <small>{t?.asset}</small>
                                    </span>
                                  </span>
                                  <span role="cell" className="num">
                                    {t?.bal}
                                  </span>
                                  <span role="cell" className="num">
                                    <span className="dv-bar">
                                      <i style={u(`width: ${t?.w ?? ''}%`)} />
                                    </span>
                                    {t?.share}
                                  </span>
                                  <span role="cell" className="dv-muted">
                                    {t?.last}
                                  </span>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </section>
                      <section className="dv-card dv-tcard">
                        <div className="dv-ch">
                          <h2>Recent Activity</h2>
                        </div>
                        <div className="dv-tw">
                          <div className="dv-t dv-t-tx" role="table" aria-label="Recent activity">
                            <div className="dv-tr dv-th" role="row">
                              {(s.dev?._h?.tx || []).map((t, m) => (
                                <Fragment key={m}>
                                  <span role="columnheader" aria-sort={t?.aria}>
                                    {t != null && t.has ? (
                                      <>
                                        <button type="button" className={t?.cls} onClick={t?.toggle}>
                                          {t?.label}
                                          <svg
                                            width="13"
                                            height="13"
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
                                            <path d={t?.arrow} />
                                          </svg>
                                        </button>
                                      </>
                                    ) : null}
                                    {t != null && t.plain ? <>{t?.label}</> : null}
                                  </span>
                                </Fragment>
                              ))}
                            </div>
                            {(s.dev?.tr?.tx || []).map((t, m) => (
                              <Fragment key={m}>
                                <div className="dv-tr" role="row">
                                  <span role="cell">
                                    <b className={`dv-tx ${t?.sign ?? ''}`}>{t?.kind}</b>
                                  </span>
                                  <span role="cell" className="num">
                                    {t?.amt}
                                  </span>
                                  <span role="cell">{t?.net}</span>
                                  <span role="cell">
                                    <em className={t?.stCls}>{t?.st}</em>
                                  </span>
                                  <span role="cell" className="dv-muted num">
                                    {t?.when}
                                  </span>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </section>
                    </div>
                  </>
                ) : null}
                {s.dev?.pPolicies ? (
                  <>
                    <section className={s.dev?.pol?.e?.tiers?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Access by KYC Tier
                          <button
                            type="button"
                            className="ib"
                            aria-label="What each verification tier can do. Users move up a tier when they pass the checks for it."
                            data-tip="What each verification tier can do. Users move up a tier when they pass the checks for it."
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
                        <div className="dv-ech">
                          {s.dev?.pol?.e?.tiers?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.pol?.e?.tiers?.dis}
                                onClick={s.dev?.pol?.e?.tiers?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.pol?.e?.tiers?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.pol?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.pol?.saveDis}
                                onClick={s.dev?.pol?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-tier" role="table" aria-label="Access by KYC tier">
                          <div className="dv-tr dv-th" role="row">
                            <span role="columnheader">Tier</span>
                            <span role="columnheader">Requirement</span>
                            <span role="columnheader">Spot</span>
                            <span role="columnheader">Perps</span>
                            <span role="columnheader">Daily Withdrawal (USD)</span>
                            <span role="columnheader">Max Leverage (x)</span>
                          </div>
                          {(s.dev?.pol?.tiers || []).map((t, m) => {
                            return (
                              <Fragment key={m}>
                                <div className="dv-tr" role="row">
                                  <span role="cell">
                                    <b>{t?.name}</b>
                                  </span>
                                  <span role="cell" className="dv-muted">
                                    {t?.req}
                                  </span>
                                  <span role="cell">
                                    {s.dev?.pol?.e?.tiers?.view ? (
                                      <>
                                        {t != null && t.spotOn ? (
                                          <>
                                            <span className="dv-yes" aria-label="Allowed">
                                              <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                strokeWidth="2.6"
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
                                          </>
                                        ) : null}
                                        {t != null && t.spotOff ? (
                                          <>
                                            <span className="dv-no" aria-label="Not allowed" />
                                          </>
                                        ) : null}
                                      </>
                                    ) : null}
                                    {s.dev?.pol?.e?.tiers?.on ? (
                                      <>
                                        <button
                                          type="button"
                                          className={t?.spot?.cls}
                                          role="switch"
                                          aria-checked={t?.spot?.str}
                                          aria-label={`${t?.name ?? ''} can trade Spot`}
                                          onClick={t?.toggleSpot}
                                        >
                                          <i />
                                        </button>
                                      </>
                                    ) : null}
                                  </span>
                                  <span role="cell">
                                    {s.dev?.pol?.e?.tiers?.view ? (
                                      <>
                                        {t != null && t.perpsOn ? (
                                          <>
                                            <span className="dv-yes" aria-label="Allowed">
                                              <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                strokeWidth="2.6"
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
                                          </>
                                        ) : null}
                                        {t != null && t.perpsOff ? (
                                          <>
                                            <span className="dv-no" aria-label="Not allowed" />
                                          </>
                                        ) : null}
                                      </>
                                    ) : null}
                                    {s.dev?.pol?.e?.tiers?.on ? (
                                      <>
                                        <button
                                          type="button"
                                          className={t?.perps?.cls}
                                          role="switch"
                                          aria-checked={t?.perps?.str}
                                          aria-label={`${t?.name ?? ''} can trade Perps`}
                                          onClick={t?.togglePerps}
                                        >
                                          <i />
                                        </button>
                                      </>
                                    ) : null}
                                  </span>
                                  <span role="cell">
                                    {s.dev?.pol?.e?.tiers?.view ? (
                                      <>
                                        <span className="num dv-val">{t?.wdTxt}</span>
                                      </>
                                    ) : null}
                                    {s.dev?.pol?.e?.tiers?.on ? (
                                      <>
                                        <input
                                          className="dv-in num"
                                          type="text"
                                          inputMode="numeric"
                                          aria-label={`${t?.name ?? ''} daily withdrawal`}
                                          value={t?.wd ?? ''}
                                          onChange={t?.onWd}
                                        />
                                      </>
                                    ) : null}
                                  </span>
                                  <span role="cell">
                                    {s.dev?.pol?.e?.tiers?.view ? (
                                      <>
                                        <span className="num dv-val">{t?.levTxt}</span>
                                      </>
                                    ) : null}
                                    {s.dev?.pol?.e?.tiers?.on ? (
                                      <>
                                        <input
                                          className="dv-in num sm"
                                          type="text"
                                          inputMode="numeric"
                                          aria-label={`${t?.name ?? ''} max leverage`}
                                          value={t?.lev ?? ''}
                                          disabled={!!(t != null && t.levDis)}
                                          onChange={t?.onLev}
                                        />
                                      </>
                                    ) : null}
                                  </span>
                                </div>
                              </Fragment>
                            )
                          })}
                        </div>
                      </div>
                    </section>
                    <section className={s.dev?.pol?.e?.caps?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Leverage Caps
                          <button
                            type="button"
                            className="ib"
                            aria-label="The highest leverage any user can pick. The tier cap and the venue maximum can be lower."
                            data-tip="The highest leverage any user can pick. The tier cap and the venue maximum can be lower."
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
                        <div className="dv-ech">
                          {s.dev?.pol?.e?.caps?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.pol?.e?.caps?.dis}
                                onClick={s.dev?.pol?.e?.caps?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.pol?.e?.caps?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.pol?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.pol?.saveDis}
                                onClick={s.dev?.pol?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div className="dv-cap">
                        <div className="dv-cap-h">
                          <span>All markets (x)</span>
                          <b className="num">{s.dev?.pol?.cap}</b>
                        </div>
                        {s.dev?.pol?.e?.caps?.on ? (
                          <>
                            <input
                              className="range"
                              type="range"
                              min="1"
                              max="100"
                              step="1"
                              aria-label="Global leverage cap"
                              value={s.dev?.pol?.cap ?? ''}
                              onChange={s.dev?.pol?.onCap}
                              style={u(`--fill: ${s.dev?.pol?.capFill ?? ''}%`)}
                            />
                            <div className="range-scale num">
                              <span>1x</span>
                              <span>100x</span>
                            </div>
                          </>
                        ) : null}
                      </div>
                      <div className="dv-caps">
                        {(s.dev?.pol?.caps || []).map((t, m) => {
                          return (
                            <Fragment key={m}>
                              <label className="dv-field">
                                <span>
                                  {t?.cat}
                                  {' (x)'}
                                </span>
                                {s.dev?.pol?.e?.caps?.view ? (
                                  <>
                                    <b className="num dv-val">{t?.v}</b>
                                  </>
                                ) : null}
                                {s.dev?.pol?.e?.caps?.on ? (
                                  <>
                                    <input
                                      className="dv-in num"
                                      type="text"
                                      inputMode="numeric"
                                      value={t?.v ?? ''}
                                      onChange={t?.on}
                                    />
                                  </>
                                ) : null}
                              </label>
                            </Fragment>
                          )
                        })}
                      </div>
                    </section>
                    <section className={s.dev?.pol?.e?.regions?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Blocked Regions
                          <button
                            type="button"
                            className="ib"
                            aria-label="People in these places cannot sign up or trade the listed products. Location comes from KYC and IP."
                            data-tip="People in these places cannot sign up or trade the listed products. Location comes from KYC and IP."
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
                        <div className="dv-ech">
                          {s.dev?.pol?.e?.regions?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.pol?.e?.regions?.dis}
                                onClick={s.dev?.pol?.e?.regions?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.pol?.e?.regions?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.pol?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.pol?.saveDis}
                                onClick={s.dev?.pol?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      {s.dev?.pol?.e?.regions?.on ? (
                        <>
                          <div className="dv-regadd">
                            <div className="dd dv-dd dv-dd-l">
                              <button
                                type="button"
                                className={s.dev?.pol?.addRegion?.btnCls}
                                aria-haspopup="listbox"
                                aria-expanded={s.dev?.pol?.addRegion?.openStr}
                                aria-label={s.dev?.pol?.addRegion?.label}
                                onClick={s.dev?.pol?.addRegion?.toggle}
                              >
                                <span>{s.dev?.pol?.addRegion?.cur}</span>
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
                              {s.dev?.pol?.addRegion?.open ? (
                                <>
                                  <button
                                    type="button"
                                    className="dd-scrim"
                                    aria-label="Close"
                                    onClick={s.dev?.pol?.addRegion?.close}
                                  />
                                  <div
                                    className="dd-menu dv-menu"
                                    role="listbox"
                                    aria-label={s.dev?.pol?.addRegion?.label}
                                  >
                                    {(s.dev?.pol?.addRegion?.opts || []).map((t, m) => (
                                      <Fragment key={m}>
                                        <button
                                          type="button"
                                          role="option"
                                          aria-selected={t?.sel}
                                          className={t?.cls}
                                          onClick={t?.pick}
                                        >
                                          {t != null && t.hasImg ? (
                                            <>
                                              <img className="dv-flag dd-flag" src={t?.img} alt="" />
                                            </>
                                          ) : null}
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
                          </div>
                        </>
                      ) : null}
                      <ul className="dv-regs">
                        {(s.dev?.pol?.regPager?.rows || []).map((t, m) => {
                          return (
                            <Fragment key={m}>
                              <li>
                                <span>
                                  <img className="dv-flag" src={t?.flag} alt="" />
                                  <b>{t?.name}</b>
                                  <small>{t?.scope}</small>
                                </span>
                                {s.dev?.pol?.e?.regions?.on ? (
                                  <>
                                    <button
                                      type="button"
                                      className="dv-icb"
                                      aria-label={`Unblock ${t?.name ?? ''}`}
                                      onClick={t?.remove}
                                    >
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
                                        <path d="M6 6l12 12M18 6 6 18" />
                                      </svg>
                                    </button>
                                  </>
                                ) : null}
                              </li>
                            </Fragment>
                          )
                        })}
                      </ul>
                      {s.dev?.pol?.regPager?.multi ? (
                        <>
                          <div className="dv-pg num">
                            <span className="pgx-t">{s.dev?.pol?.regPager?.text}</span>
                            <span className="pgx-c">
                              <button
                                type="button"
                                className="pgx-a"
                                aria-label="Previous page"
                                disabled={!!s.dev?.pol?.regPager?.prevDis}
                                onClick={s.dev?.pol?.regPager?.prev}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m15 18-6-6 6-6" />
                                </svg>
                              </button>
                              {(s.dev?.pol?.regPager?.nums || []).map((t, m) => (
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
                                disabled={!!s.dev?.pol?.regPager?.nextDis}
                                onClick={s.dev?.pol?.regPager?.next}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </>
                      ) : null}
                    </section>
                    <section className={s.dev?.pol?.e?.wd?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Withdrawals
                          <button
                            type="button"
                            className="ib"
                            aria-label="Rules for users taking money out. Limits per tier are set above."
                            data-tip="Rules for users taking money out. Limits per tier are set above."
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
                        <div className="dv-ech">
                          {s.dev?.pol?.e?.wd?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.pol?.e?.wd?.dis}
                                onClick={s.dev?.pol?.e?.wd?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.pol?.e?.wd?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.pol?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.pol?.saveDis}
                                onClick={s.dev?.pol?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div className="dv-rows">
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Cooldown after first deposit (h)</b>
                            <small>New accounts wait this long before their first withdrawal.</small>
                          </span>
                          {s.dev?.pol?.e?.wd?.view ? (
                            <>
                              <b className="num dv-val">{s.dev?.pol?.cooldownTxt}</b>
                            </>
                          ) : null}
                          {s.dev?.pol?.e?.wd?.on ? (
                            <>
                              <input
                                className="dv-in num"
                                type="text"
                                inputMode="numeric"
                                aria-label="Cooldown in hours"
                                value={s.dev?.pol?.cooldown ?? ''}
                                onChange={s.dev?.pol?.onCooldown}
                              />
                            </>
                          ) : null}
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Saved addresses only</b>
                            <small>Users can only withdraw to addresses they saved at least 24 hours ago.</small>
                          </span>
                          {s.dev?.pol?.e?.wd?.view ? (
                            <>
                              <b className="dv-val">{s.dev?.pol?.allowTxt}</b>
                            </>
                          ) : null}
                          {s.dev?.pol?.e?.wd?.on ? (
                            <>
                              <button
                                type="button"
                                className={s.dev?.pol?.allow?.cls}
                                role="switch"
                                aria-checked={s.dev?.pol?.allow?.str}
                                aria-label="Saved addresses only"
                                onClick={s.dev?.pol?.toggleAllow}
                              >
                                <i />
                              </button>
                            </>
                          ) : null}
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Manual review above (USD)</b>
                            <small>Larger withdrawals wait for your team in Users.</small>
                          </span>
                          {s.dev?.pol?.e?.wd?.view ? (
                            <>
                              <b className="num dv-val">{s.dev?.pol?.reviewTxt}</b>
                            </>
                          ) : null}
                          {s.dev?.pol?.e?.wd?.on ? (
                            <>
                              <input
                                className="dv-in num"
                                type="text"
                                inputMode="numeric"
                                aria-label="Manual review threshold"
                                value={s.dev?.pol?.review ?? ''}
                                onChange={s.dev?.pol?.onReview}
                              />
                            </>
                          ) : null}
                        </div>
                      </div>
                    </section>
                  </>
                ) : null}
                {s.dev?.pCopy ? (
                  <>
                    {s.dev?.cp?.off ? (
                      <>
                        <div className="dv-note dv-note-row">
                          <span>
                            <b>Copy trading is off.</b>
                            {' Open positions stay open, and no new orders are copied until you turn it back on.'}
                          </span>
                          <button type="button" className="btn sm" onClick={s.dev?.cp?.turnOn}>
                            Turn on
                          </button>
                        </div>
                      </>
                    ) : null}
                    <div className="dv-kpis">
                      {(s.dev?.cp?.kpis || []).map((t, m) => (
                        <Fragment key={m}>
                          <div className="dv-kpi">
                            <span className="dv-kl h-i">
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
                            <small className="num">{t?.sub}</small>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <section className="dv-card">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          How a Copy Is Placed
                          <button
                            type="button"
                            className="ib"
                            aria-label="The same four steps for perps, spot and prediction markets."
                            data-tip="The same four steps for perps, spot and prediction markets."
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
                      </div>
                      <ol className="cp-steps">
                        {(s.dev?.cp?.steps || []).map((t, m) => (
                          <Fragment key={m}>
                            <li>
                              <em>{t?.n}</em>
                              <b>{t?.t}</b>
                              <span>{t?.d}</span>
                            </li>
                          </Fragment>
                        ))}
                      </ol>
                    </section>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Traders
                          <button
                            type="button"
                            className="ib"
                            aria-label="Customers of yours that other customers can copy. Each shows under the public name you gave them. Copying never crosses to another business."
                            data-tip="Customers of yours that other customers can copy. Each shows under the public name you gave them. Copying never crosses to another business."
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
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-cpl" role="table" aria-label="Traders that can be copied">
                          <div className="dv-tr dv-th" role="row">
                            {(s.dev?._h?.cpl || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader" aria-sort={t?.aria}>
                                  {t != null && t.has ? (
                                    <>
                                      <button type="button" className={t?.cls} onClick={t?.toggle}>
                                        {t?.label}
                                        <svg
                                          width="13"
                                          height="13"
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
                                          <path d={t?.arrow} />
                                        </svg>
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.plain ? <>{t?.label}</> : null}
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.cp?.pager?.rows || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="dv-tr" role="row">
                                <span role="cell" className="dv-ucol">
                                  <b>{t?.alias}</b>
                                  <small>{t?.products}</small>
                                </span>
                                <span role="cell" className="num">
                                  {t?.copiers}
                                </span>
                                <span role="cell" className="num">
                                  {t?.aum}
                                </span>
                                <span role="cell" className="num">
                                  {t?.ret}
                                </span>
                                <span role="cell" className="num">
                                  {t?.dd}
                                </span>
                                <span role="cell" className="num">
                                  {t?.fees}
                                </span>
                                <span role="cell" className={t?.stCls}>
                                  {t?.status}
                                </span>
                                <span role="cell" className="dv-acts">
                                  <button type="button" className={t?.actCls} onClick={t?.act}>
                                    {t?.actLbl}
                                  </button>
                                </span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      {s.dev?.cp?.pager?.multi ? (
                        <>
                          <div className="dv-pg num">
                            <span className="pgx-t">{s.dev?.cp?.pager?.text}</span>
                            <span className="pgx-c">
                              <button
                                type="button"
                                className="pgx-a"
                                aria-label="Previous page"
                                disabled={!!s.dev?.cp?.pager?.prevDis}
                                onClick={s.dev?.cp?.pager?.prev}
                              >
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
                                  <path d="m15 6-6 6 6 6" />
                                </svg>
                              </button>
                              {(s.dev?.cp?.pager?.nums || []).map((t, m) => (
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
                                disabled={!!s.dev?.cp?.pager?.nextDis}
                                onClick={s.dev?.cp?.pager?.next}
                              >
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
                                  <path d="m9 6 6 6-6 6" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </>
                      ) : null}
                    </section>
                    {(s.dev?.cp?.secs || []).map((t, m) => {
                      return (
                        <Fragment key={m}>
                          <section className={t?.cls}>
                            <div className="dv-ch">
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
                              <div className="dv-ech">
                                {t != null && t.view ? (
                                  <>
                                    <button
                                      type="button"
                                      className="btn sm dv-editb"
                                      disabled={!!(t != null && t.dis)}
                                      onClick={t?.edit}
                                    >
                                      <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.9"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                        style={{
                                          fill: 'none',
                                          stroke: 'currentColor',
                                        }}
                                      >
                                        <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                      </svg>
                                      Edit
                                    </button>
                                  </>
                                ) : null}
                                {t != null && t.on ? (
                                  <>
                                    <span className="dv-editing">Editing</span>
                                    <button type="button" className="btn sm" onClick={s.dev?.cp?.cancel}>
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-primary sm"
                                      disabled={!!s.dev?.cp?.saveDis}
                                      onClick={s.dev?.cp?.save}
                                    >
                                      Save
                                    </button>
                                  </>
                                ) : null}
                              </div>
                            </div>
                            <div className="dv-rows">
                              {(t?.rows || []).map((Le, wa) => {
                                return (
                                  <Fragment key={wa}>
                                    <div className="dv-row">
                                      <span className="dv-row-l">
                                        <b>{Le?.label}</b>
                                        <small>{Le?.help}</small>
                                      </span>
                                      {Le != null && Le.view ? (
                                        <>
                                          <b className="num dv-val">{Le?.txt}</b>
                                        </>
                                      ) : null}
                                      {Le != null && Le.edNum ? (
                                        <>
                                          <input
                                            className="dv-in num"
                                            type="text"
                                            inputMode="numeric"
                                            aria-label={Le?.label}
                                            value={Le?.val ?? ''}
                                            onChange={Le?.onNum}
                                          />
                                        </>
                                      ) : null}
                                      {Le != null && Le.edSw ? (
                                        <>
                                          <button
                                            type="button"
                                            className={Le?.sw?.cls}
                                            role="switch"
                                            aria-checked={Le?.sw?.str}
                                            aria-label={Le?.label}
                                            onClick={Le?.toggle}
                                          >
                                            <i />
                                          </button>
                                        </>
                                      ) : null}
                                      {Le != null && Le.edDd ? (
                                        <>
                                          <div className="dd dv-dd">
                                            <button
                                              type="button"
                                              className={Le?.dd?.btnCls}
                                              aria-haspopup="listbox"
                                              aria-expanded={Le?.dd?.openStr}
                                              aria-label={Le?.dd?.label}
                                              onClick={Le?.dd?.toggle}
                                            >
                                              <span>{Le?.dd?.cur}</span>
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
                                            {Le?.dd?.open ? (
                                              <>
                                                <button
                                                  type="button"
                                                  className="dd-scrim"
                                                  aria-label="Close"
                                                  onClick={Le?.dd?.close}
                                                />
                                                <div
                                                  className="dd-menu dv-menu"
                                                  role="listbox"
                                                  aria-label={Le?.dd?.label}
                                                >
                                                  {(Le?.dd?.opts || []).map((Gn, E) => (
                                                    <Fragment key={E}>
                                                      <button
                                                        type="button"
                                                        role="option"
                                                        aria-selected={Gn?.sel}
                                                        className={Gn?.cls}
                                                        onClick={Gn?.pick}
                                                      >
                                                        <span>{Gn?.label}</span>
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
                                    </div>
                                  </Fragment>
                                )
                              })}
                            </div>
                          </section>
                        </Fragment>
                      )
                    })}
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          API
                          <button
                            type="button"
                            className="ib"
                            aria-label="REST and WebSockets, the same keys as the rest of your app. Your backend calls these for your customer, who never signs in to UltraFinance."
                            data-tip="REST and WebSockets, the same keys as the rest of your app. Your backend calls these for your customer, who never signs in to UltraFinance."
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
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-cpa" role="table" aria-label="Copy trading API">
                          <div className="dv-tr dv-th" role="row">
                            <span role="columnheader">Method</span>
                            <span role="columnheader">Path</span>
                            <span role="columnheader">What It Does</span>
                          </div>
                          {(s.dev?.cp?.api || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="dv-tr" role="row">
                                <span role="cell" className="dv-muted">
                                  {t?.m}
                                </span>
                                <span role="cell">
                                  <em className="dv-code">{t?.p}</em>
                                </span>
                                <span role="cell" className="dv-muted">
                                  {t?.d}
                                </span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </section>
                  </>
                ) : null}
                {s.dev?.pKits ? (
                  <>
                    {s.dev?.kit?.isList ? (
                      <>
                        <div className="kg-bar">
                          <div className="kg-l">
                            <div className="dv-seg" role="group" aria-label="Experience">
                              {(s.dev?.kit?.gx || []).map((t, m) => (
                                <Fragment key={m}>
                                  <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                    {t?.label}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                            <button
                              type="button"
                              className="ib"
                              aria-label="Pro is the full terminal with an order book and order types. Lite removes the book and asks for an amount and one tap. Every kit ships both."
                              data-tip="Pro is the full terminal with an order book and order types. Lite removes the book and asks for an amount and one tap. Every kit ships both."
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
                          </div>
                          <div className="dv-seg" role="tablist" aria-label="Library">
                            {(s.dev?.kit?.gtabs || []).map((t, m) => (
                              <Fragment key={m}>
                                <button
                                  type="button"
                                  role="tab"
                                  className={t?.cls}
                                  aria-selected={t?.pressed}
                                  onClick={t?.pick}
                                >
                                  {t?.label}
                                  <em>{t?.n}</em>
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        {s.dev?.kit?.gKits ? (
                          <>
                            <div className="kg-grid">
                              {(s.dev?.kit?.tiles || []).map((t, m) => (
                                <Fragment key={m}>
                                  <button type="button" className="kg-tile" aria-label={t?.aria} onClick={t?.open}>
                                    <span className="kg-pv" data-kit-mount={t?.dSig} data-fit="css" />
                                    <span className="kg-ph" data-kit-mount={t?.mSig} data-fit="h" />
                                    <span className="kg-ft">
                                      <b>{t?.name}</b>
                                      <small>{t?.tag}</small>
                                      <i className="kg-go" aria-hidden="true">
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
                                          <path d="M7 17 17 7M9 7h8v8" />
                                        </svg>
                                      </i>
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                        {s.dev?.kit?.gBlocks ? (
                          <>
                            <div className="kg-grid kg-blocks">
                              {(s.dev?.kit?.blocks || []).map((t, m) => (
                                <Fragment key={m}>
                                  <button type="button" className={t?.cls} aria-label={t?.aria} onClick={t?.open}>
                                    <span className="kg-bv" data-kit-mount={t?.sig} data-fit="in" />
                                    <span className="kg-ft">
                                      <b>{t?.name}</b>
                                      <small>{t?.kit}</small>
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                      </>
                    ) : null}
                    {s.dev?.kit?.isDetail ? (
                      <>
                        <div className={s.dev?.kit?.d?.cls}>
                          <section className="kd-stage" aria-label="Preview">
                            <div className="kd-top">
                              <div className="kd-g">
                                <div className="dd dv-dd dv-dd-l">
                                  <button
                                    type="button"
                                    className={s.dev?.kit?.d?.view?.btnCls}
                                    aria-haspopup="listbox"
                                    aria-expanded={s.dev?.kit?.d?.view?.openStr}
                                    aria-label={s.dev?.kit?.d?.view?.label}
                                    onClick={s.dev?.kit?.d?.view?.toggle}
                                  >
                                    <span>{s.dev?.kit?.d?.view?.cur}</span>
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
                                  {s.dev?.kit?.d?.view?.open ? (
                                    <>
                                      <button
                                        type="button"
                                        className="dd-scrim"
                                        aria-label="Close"
                                        onClick={s.dev?.kit?.d?.view?.close}
                                      />
                                      <div
                                        className="dd-menu dv-menu"
                                        role="listbox"
                                        aria-label={s.dev?.kit?.d?.view?.label}
                                      >
                                        {(s.dev?.kit?.d?.view?.opts || []).map((t, m) => (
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
                                {s.dev?.kit?.d?.hasDev ? (
                                  <>
                                    <div className="dv-seg sm" role="group" aria-label="Device">
                                      {(s.dev?.kit?.d?.devs || []).map((t, m) => (
                                        <Fragment key={m}>
                                          <button
                                            type="button"
                                            className={t?.cls}
                                            aria-pressed={t?.pressed}
                                            onClick={t?.pick}
                                          >
                                            {t?.label}
                                          </button>
                                        </Fragment>
                                      ))}
                                    </div>
                                  </>
                                ) : null}
                              </div>
                              <div className="kd-g">
                                <div className="dv-seg sm" role="tablist" aria-label="Preview or code">
                                  {(s.dev?.kit?.d?.tabs || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <button
                                        type="button"
                                        role="tab"
                                        className={t?.cls}
                                        aria-selected={t?.pressed}
                                        onClick={t?.pick}
                                      >
                                        {t?.label}
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                                <button
                                  type="button"
                                  className="dv-icb kd-tg"
                                  aria-label={s.dev?.kit?.d?.panelLbl}
                                  data-tip={s.dev?.kit?.d?.panelLbl}
                                  onClick={s.dev?.kit?.d?.togglePanel}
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
                                    <path d="M4 5h16v14H4zM15 5v14" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                            {s.dev?.kit?.d?.isPreview ? (
                              <>
                                <div className="kd-pv">
                                  <div
                                    className={s.dev?.kit?.d?.mCls}
                                    data-kit-mount={s.dev?.kit?.d?.sig}
                                    data-fit={s.dev?.kit?.d?.fit}
                                  />
                                </div>
                              </>
                            ) : null}
                            {s.dev?.kit?.d?.isCode ? (
                              <>
                                <div className="kd-code">
                                  {(s.dev?.kit?.d?.parts || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <div className="kc-part">
                                        <div className="kc-h">
                                          <span>
                                            <b>{t?.t}</b>
                                            <small>{t?.s}</small>
                                          </span>
                                          <button
                                            type="button"
                                            className="dv-icb"
                                            aria-label={t?.aria}
                                            onClick={t?.copy}
                                          >
                                            <svg
                                              width="15"
                                              height="15"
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
                                              <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                                            </svg>
                                          </button>
                                        </div>
                                        <pre className="kc-code mono">{t?.c}</pre>
                                      </div>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                          </section>
                          {s.dev?.kit?.d?.panelOn ? (
                            <>
                              <aside className="kd-panel" aria-label="Customise">
                                <div className="kd-kn">
                                  {(s.dev?.kit?.d?.knobs || []).map((t, m) => {
                                    return (
                                      <Fragment key={m}>
                                        <div className={t?.cls}>
                                          <span>{t?.label}</span>
                                          {t != null && t.isSeg ? (
                                            <>
                                              <div className="dv-seg sm" role="group" aria-label={t?.label}>
                                                {(t?.opts || []).map((Pe, xn) => (
                                                  <Fragment key={xn}>
                                                    <button
                                                      type="button"
                                                      className={Pe?.cls}
                                                      aria-pressed={Pe?.pressed}
                                                      onClick={Pe?.pick}
                                                    >
                                                      {Pe?.label}
                                                    </button>
                                                  </Fragment>
                                                ))}
                                              </div>
                                            </>
                                          ) : null}
                                          {t != null && t.isDd ? (
                                            <>
                                              <div className="dd dv-dd">
                                                <button
                                                  type="button"
                                                  className={t?.dd?.btnCls}
                                                  aria-haspopup="listbox"
                                                  aria-expanded={t?.dd?.openStr}
                                                  aria-label={t?.dd?.label}
                                                  onClick={t?.dd?.toggle}
                                                >
                                                  <span>{t?.dd?.cur}</span>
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
                                                {t?.dd?.open ? (
                                                  <>
                                                    <button
                                                      type="button"
                                                      className="dd-scrim"
                                                      aria-label="Close"
                                                      onClick={t?.dd?.close}
                                                    />
                                                    <div
                                                      className="dd-menu dv-menu"
                                                      role="listbox"
                                                      aria-label={t?.dd?.label}
                                                    >
                                                      {(t?.dd?.opts || []).map((Pe, xn) => (
                                                        <Fragment key={xn}>
                                                          <button
                                                            type="button"
                                                            role="option"
                                                            aria-selected={Pe?.sel}
                                                            className={Pe?.cls}
                                                            onClick={Pe?.pick}
                                                          >
                                                            <span>{Pe?.label}</span>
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
                                          {t != null && t.isRange ? (
                                            <>
                                              <b className="kn-rv num">{t?.txt}</b>
                                              <input
                                                className="range"
                                                type="range"
                                                min="0"
                                                max="28"
                                                step="1"
                                                aria-label={t?.label}
                                                value={t?.val ?? ''}
                                                onChange={t?.onRange}
                                                style={u(`--fill: ${t?.fill ?? ''}%`)}
                                              />
                                            </>
                                          ) : null}
                                          {t != null && t.isColor ? (
                                            <>
                                              <input
                                                className="dv-in kn-hex mono"
                                                type="text"
                                                spellcheck="false"
                                                aria-label="Accent hex"
                                                value={t?.hex ?? ''}
                                                onChange={t?.onHex}
                                              />
                                              <div className="kn-sw" role="group" aria-label="Accent presets">
                                                {(t?.sws || []).map((Pe, xn) => (
                                                  <Fragment key={xn}>
                                                    <button
                                                      type="button"
                                                      className={Pe?.cls}
                                                      aria-label={Pe?.c}
                                                      aria-pressed={Pe?.pressed}
                                                      style={u(`background: ${Pe?.c ?? ''}`)}
                                                      onClick={Pe?.pick}
                                                    />
                                                  </Fragment>
                                                ))}
                                              </div>
                                            </>
                                          ) : null}
                                        </div>
                                      </Fragment>
                                    )
                                  })}
                                </div>
                                <div className="kd-pf">
                                  <div className="dd dv-dd">
                                    <button
                                      type="button"
                                      className={s.dev?.kit?.d?.target?.btnCls}
                                      aria-haspopup="listbox"
                                      aria-expanded={s.dev?.kit?.d?.target?.openStr}
                                      aria-label={s.dev?.kit?.d?.target?.label}
                                      onClick={s.dev?.kit?.d?.target?.toggle}
                                    >
                                      <span>{s.dev?.kit?.d?.target?.cur}</span>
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
                                    {s.dev?.kit?.d?.target?.open ? (
                                      <>
                                        <button
                                          type="button"
                                          className="dd-scrim"
                                          aria-label="Close"
                                          onClick={s.dev?.kit?.d?.target?.close}
                                        />
                                        <div
                                          className="dd-menu dv-menu"
                                          role="listbox"
                                          aria-label={s.dev?.kit?.d?.target?.label}
                                        >
                                          {(s.dev?.kit?.d?.target?.opts || []).map((t, m) => (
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
                                  <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={s.dev?.kit?.d?.copyInstall}
                                  >
                                    Copy install command
                                  </button>
                                  <button
                                    type="button"
                                    className="btn"
                                    disabled={!!s.dev?.kit?.d?.resetDis}
                                    onClick={s.dev?.kit?.d?.reset}
                                  >
                                    Reset to default
                                  </button>
                                </div>
                              </aside>
                            </>
                          ) : null}
                        </div>
                        <section className="dv-card">
                          <div className="dv-ch">
                            <h2 className="h-i">
                              In the Box
                              <button
                                type="button"
                                className="ib"
                                aria-label="Kits are source files copied into your project, so you can change anything. They call the REST API and WebSockets directly with your publishable key. There is no SDK underneath."
                                data-tip="Kits are source files copied into your project, so you can change anything. They call the REST API and WebSockets directly with your publishable key. There is no SDK underneath."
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
                          </div>
                          <div className="dv-rows">
                            {(s.dev?.kit?.d?.box || []).map((t, m) => (
                              <Fragment key={m}>
                                <div className="dv-row">
                                  <span className="dv-row-l">
                                    <b>{t?.k}</b>
                                  </span>
                                  <span className="dv-muted">{t?.v}</span>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </section>
                      </>
                    ) : null}
                  </>
                ) : null}
                {s.dev?.pAgents ? (
                  <>
                    {s.dev?.ag?.isList ? (
                      <>
                        {s.dev?.ag?.allPaused ? (
                          <>
                            <div className="dv-note dv-note-row">
                              <span>
                                <b>All agents are paused.</b>
                                {' Their keys return 403 agent_paused and their MCP sessions are closed.'}
                              </span>
                              <button type="button" className="btn sm" onClick={s.dev?.ag?.resumeAll}>
                                Resume agents
                              </button>
                            </div>
                          </>
                        ) : null}
                        {s.dev?.ag?.hasAppr ? (
                          <>
                            <section className="dv-card dv-tcard">
                              <div className="dv-ch">
                                <h2 className="h-i">
                                  Waiting for Approval
                                  <button
                                    type="button"
                                    className="ib"
                                    aria-label="Agent requests over their allowance. Money moves also show in Treasury. An agent never approves, and a sponsor cannot approve their own agent."
                                    data-tip="Agent requests over their allowance. Money moves also show in Treasury. An agent never approves, and a sponsor cannot approve their own agent."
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
                              </div>
                              <div className="dv-tw">
                                <div
                                  className="dv-t dv-t-agq"
                                  role="table"
                                  aria-label="Agent requests waiting for approval"
                                >
                                  <div className="dv-tr dv-th" role="row">
                                    {(s.dev?._h?.agq || []).map((t, m) => (
                                      <Fragment key={m}>
                                        <span role="columnheader" aria-sort={t?.aria}>
                                          {t != null && t.has ? (
                                            <>
                                              <button type="button" className={t?.cls} onClick={t?.toggle}>
                                                {t?.label}
                                                <svg
                                                  width="13"
                                                  height="13"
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
                                                  <path d={t?.arrow} />
                                                </svg>
                                              </button>
                                            </>
                                          ) : null}
                                          {t != null && t.plain ? <>{t?.label}</> : null}
                                        </span>
                                      </Fragment>
                                    ))}
                                  </div>
                                  {(s.dev?.ag?.appr || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <div className="dv-tr" role="row">
                                        <span role="cell" className="dv-ucol">
                                          <b>{t?.agent}</b>
                                          <small>{t?.sponsorLine}</small>
                                        </span>
                                        <span role="cell" className="dv-ucol">
                                          <b>{t?.kind}</b>
                                          <small>{t?.dest}</small>
                                        </span>
                                        <span role="cell" className="num">
                                          {t?.amt}
                                        </span>
                                        <span role="cell" className="dv-muted num">
                                          {t?.exp}
                                        </span>
                                        <span role="cell" className="dv-acts">
                                          <button type="button" className="btn sm dv-rej" onClick={t?.reject}>
                                            Reject
                                          </button>
                                          {t != null && t.canApprove ? (
                                            <>
                                              <button type="button" className="btn btn-primary sm" onClick={t?.approve}>
                                                Approve
                                              </button>
                                            </>
                                          ) : null}
                                          {t != null && t.cantApprove ? (
                                            <>
                                              <span className="dv-wait h-i">
                                                Needs another approver
                                                <button
                                                  type="button"
                                                  className="ib"
                                                  aria-label={t?.why}
                                                  data-tip={t?.why}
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
                                              </span>
                                            </>
                                          ) : null}
                                        </span>
                                      </div>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                            </section>
                          </>
                        ) : null}
                        <section className="dv-card dv-tcard">
                          <div className="dv-ch">
                            <h2 className="h-i">
                              Agents
                              <button
                                type="button"
                                className="ib"
                                aria-label="Each agent has its own keys, a sponsor on your team and an allowance. Agents can trade and move funds within it, and never approve, change keys, team, security, policies or webhooks."
                                data-tip="Each agent has its own keys, a sponsor on your team and an allowance. Agents can trade and move funds within it, and never approve, change keys, team, security, policies or webhooks."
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
                          </div>
                          {s.dev?.ag?.hasRows ? (
                            <>
                              <div className="dv-tw">
                                <div className="dv-t dv-t-ag" role="table" aria-label="Agents">
                                  <div className="dv-tr dv-th" role="row">
                                    {(s.dev?.ag?.heads || []).map((t, m) => (
                                      <Fragment key={m}>
                                        <span role="columnheader" aria-sort={t?.aria}>
                                          {t != null && t.has ? (
                                            <>
                                              <button type="button" className={t?.cls} onClick={t?.toggle}>
                                                {t?.label}
                                                <svg
                                                  width="13"
                                                  height="13"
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
                                                  <path d={t?.arrow} />
                                                </svg>
                                              </button>
                                            </>
                                          ) : null}
                                          {t != null && t.plain ? <>{t?.label}</> : null}
                                        </span>
                                      </Fragment>
                                    ))}
                                  </div>
                                  {(s.dev?.ag?.rows || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <div className="dv-tr" role="row">
                                        <span role="cell" className="dv-ucol">
                                          <button type="button" className="dv-lnk" onClick={t?.open}>
                                            <b>{t?.name}</b>
                                          </button>
                                          <small>{t?.purpose}</small>
                                        </span>
                                        <span role="cell">{t?.sponsor}</span>
                                        <span role="cell" className={t?.stCls}>
                                          {t?.status}
                                        </span>
                                        <span role="cell" className="num dv-usedc">
                                          <span>
                                            {t?.used}
                                            <small className="dv-of">
                                              {' of '}
                                              {t?.perDay}
                                            </small>
                                          </span>
                                          <i className={t?.usedCls} aria-hidden="true">
                                            <i style={u(`width: ${t?.usedPct ?? ''}%`)} />
                                          </i>
                                        </span>
                                        <span role="cell" className="dv-muted num">
                                          {t?.last}
                                        </span>
                                        <span role="cell" className="dv-acts">
                                          {t != null && t.canPause ? (
                                            <>
                                              <button type="button" className="btn sm" onClick={t?.pause}>
                                                Pause
                                              </button>
                                            </>
                                          ) : null}
                                          {t != null && t.canResume ? (
                                            <>
                                              <button type="button" className="btn sm" onClick={t?.resume}>
                                                Resume
                                              </button>
                                            </>
                                          ) : null}
                                        </span>
                                      </div>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                            </>
                          ) : null}
                          {s.dev?.ag?.noRows ? (
                            <>
                              <div className="dv-empty">
                                <b>No agents yet</b>
                                <span>Create one to give an AI agent its own keys and allowance on this account.</span>
                                <button type="button" className="btn btn-primary sm" onClick={s.dev?.ag?.create}>
                                  Create agent
                                </button>
                              </div>
                            </>
                          ) : null}
                          {s.dev?.ag?.pager?.multi ? (
                            <>
                              <div className="dv-pg num">
                                <span className="pgx-t">{s.dev?.ag?.pager?.text}</span>
                                <span className="pgx-c">
                                  <button
                                    type="button"
                                    className="pgx-a"
                                    aria-label="Previous page"
                                    disabled={!!s.dev?.ag?.pager?.prevDis}
                                    onClick={s.dev?.ag?.pager?.prev}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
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
                                      <path d="m15 18-6-6 6-6" />
                                    </svg>
                                  </button>
                                  {(s.dev?.ag?.pager?.nums || []).map((t, m) => (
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
                                    disabled={!!s.dev?.ag?.pager?.nextDis}
                                    onClick={s.dev?.ag?.pager?.next}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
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
                                      <path d="m9 18 6-6-6-6" />
                                    </svg>
                                  </button>
                                </span>
                              </div>
                            </>
                          ) : null}
                        </section>
                      </>
                    ) : null}
                    {s.dev?.ag?.isDetail ? (
                      <>
                        {s.dev?.ag?.d?.paused ? (
                          <>
                            <div className="dv-note dv-note-row">
                              <span>
                                <b>
                                  {s.dev?.ag?.d?.name}
                                  {' is paused.'}
                                </b>
                                {' Its keys return 403 agent_paused. Reads still work.'}
                              </span>
                              <button type="button" className="btn sm" onClick={s.dev?.ag?.d?.resume}>
                                Resume
                              </button>
                            </div>
                          </>
                        ) : null}
                        <section className={s.dev?.ag?.e?.det?.cls}>
                          <div className="dv-ch">
                            <h2 className="h-i">
                              Details
                              <button
                                type="button"
                                className="ib"
                                aria-label="Who this agent is and who answers for it. The sponsor gets every alert and cannot approve this agent's requests."
                                data-tip="Who this agent is and who answers for it. The sponsor gets every alert and cannot approve this agent's requests."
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
                            <div className="dv-ech">
                              {s.dev?.ag?.e?.det?.view ? (
                                <>
                                  <button
                                    type="button"
                                    className="btn sm dv-editb"
                                    disabled={!!s.dev?.ag?.e?.det?.dis}
                                    onClick={s.dev?.ag?.e?.det?.edit}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
                                      viewBox="0 0 24 24"
                                      strokeWidth="1.9"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      aria-hidden="true"
                                      style={{
                                        fill: 'none',
                                        stroke: 'currentColor',
                                      }}
                                    >
                                      <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                    </svg>
                                    Edit
                                  </button>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.det?.on ? (
                                <>
                                  <span className="dv-editing">Editing</span>
                                  <button type="button" className="btn sm" onClick={s.dev?.ag?.e?.det?.cancel}>
                                    Cancel
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-primary sm"
                                    disabled={!!s.dev?.ag?.e?.det?.saveDis}
                                    onClick={s.dev?.ag?.e?.det?.save}
                                  >
                                    Save
                                  </button>
                                </>
                              ) : null}
                            </div>
                          </div>
                          <div className="dv-rows">
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Name</b>
                              </span>
                              {s.dev?.ag?.e?.det?.view ? (
                                <>
                                  <b className="dv-val">{s.dev?.ag?.d?.name}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.det?.on ? (
                                <>
                                  <input
                                    className="dv-in wide"
                                    type="text"
                                    aria-label="Agent name"
                                    value={s.dev?.ag?.dd?.name ?? ''}
                                    onChange={s.dev?.ag?.dd?.onName}
                                  />
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Purpose</b>
                              </span>
                              {s.dev?.ag?.e?.det?.view ? (
                                <>
                                  <b className="dv-val">{s.dev?.ag?.d?.purpose}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.det?.on ? (
                                <>
                                  <div className="dd dv-dd ">
                                    <button
                                      type="button"
                                      className={s.dev?.ag?.dd?.purposeDD?.btnCls}
                                      aria-haspopup="listbox"
                                      aria-expanded={s.dev?.ag?.dd?.purposeDD?.openStr}
                                      aria-label={s.dev?.ag?.dd?.purposeDD?.label}
                                      onClick={s.dev?.ag?.dd?.purposeDD?.toggle}
                                    >
                                      <span>{s.dev?.ag?.dd?.purposeDD?.cur}</span>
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
                                    {s.dev?.ag?.dd?.purposeDD?.open ? (
                                      <>
                                        <button
                                          type="button"
                                          className="dd-scrim"
                                          aria-label="Close"
                                          onClick={s.dev?.ag?.dd?.purposeDD?.close}
                                        />
                                        <div
                                          className="dd-menu dv-menu"
                                          role="listbox"
                                          aria-label={s.dev?.ag?.dd?.purposeDD?.label}
                                        >
                                          {(s.dev?.ag?.dd?.purposeDD?.opts || []).map((t, m) => (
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
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Sponsor</b>
                              </span>
                              {s.dev?.ag?.e?.det?.view ? (
                                <>
                                  <b className="dv-val">{s.dev?.ag?.d?.sponsor}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.det?.on ? (
                                <>
                                  <div className="dd dv-dd ">
                                    <button
                                      type="button"
                                      className={s.dev?.ag?.dd?.sponsorDD?.btnCls}
                                      aria-haspopup="listbox"
                                      aria-expanded={s.dev?.ag?.dd?.sponsorDD?.openStr}
                                      aria-label={s.dev?.ag?.dd?.sponsorDD?.label}
                                      onClick={s.dev?.ag?.dd?.sponsorDD?.toggle}
                                    >
                                      <span>{s.dev?.ag?.dd?.sponsorDD?.cur}</span>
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
                                    {s.dev?.ag?.dd?.sponsorDD?.open ? (
                                      <>
                                        <button
                                          type="button"
                                          className="dd-scrim"
                                          aria-label="Close"
                                          onClick={s.dev?.ag?.dd?.sponsorDD?.close}
                                        />
                                        <div
                                          className="dd-menu dv-menu"
                                          role="listbox"
                                          aria-label={s.dev?.ag?.dd?.sponsorDD?.label}
                                        >
                                          {(s.dev?.ag?.dd?.sponsorDD?.opts || []).map((t, m) => (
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
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Access</b>
                              </span>
                              {s.dev?.ag?.e?.det?.view ? (
                                <>
                                  <b className="dv-val">{s.dev?.ag?.d?.access}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.det?.on ? (
                                <>
                                  <div className="dv-seg" role="group" aria-label="Access">
                                    {(s.dev?.ag?.dd?.accessSeg || []).map((t, m) => (
                                      <Fragment key={m}>
                                        <button
                                          type="button"
                                          className={t?.cls}
                                          aria-pressed={t?.pressed}
                                          onClick={t?.pick}
                                        >
                                          {t?.label}
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Status</b>
                              </span>
                              <b className={s.dev?.ag?.d?.stCls}>{s.dev?.ag?.d?.status}</b>
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Created</b>
                              </span>
                              <span className="dv-val dv-val-r num">{s.dev?.ag?.d?.created}</span>
                            </div>
                          </div>
                        </section>
                        <section className={s.dev?.ag?.e?.al?.cls}>
                          <div className="dv-ch">
                            <h2 className="h-i">
                              Allowance
                              <button
                                type="button"
                                className="ib"
                                aria-label="The most this agent can do. Anything over a limit is parked for a person to approve, and approving one request never raises the allowance. Expires within 90 days."
                                data-tip="The most this agent can do. Anything over a limit is parked for a person to approve, and approving one request never raises the allowance. Expires within 90 days."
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
                            <div className="dv-ech">
                              {s.dev?.ag?.e?.al?.view ? (
                                <>
                                  <button
                                    type="button"
                                    className="btn sm dv-editb"
                                    disabled={!!s.dev?.ag?.e?.al?.dis}
                                    onClick={s.dev?.ag?.e?.al?.edit}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
                                      viewBox="0 0 24 24"
                                      strokeWidth="1.9"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      aria-hidden="true"
                                      style={{
                                        fill: 'none',
                                        stroke: 'currentColor',
                                      }}
                                    >
                                      <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                    </svg>
                                    Edit
                                  </button>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.al?.on ? (
                                <>
                                  <span className="dv-editing">Editing</span>
                                  <button type="button" className="btn sm" onClick={s.dev?.ag?.e?.al?.cancel}>
                                    Cancel
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-primary sm"
                                    disabled={!!s.dev?.ag?.e?.al?.saveDis}
                                    onClick={s.dev?.ag?.e?.al?.save}
                                  >
                                    Save
                                  </button>
                                </>
                              ) : null}
                            </div>
                          </div>
                          <div className="dv-rows">
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Per action (USD)</b>
                              </span>
                              {s.dev?.ag?.e?.al?.view ? (
                                <>
                                  <b className="dv-val num">{s.dev?.ag?.d?.al?.perAction}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.al?.on ? (
                                <>
                                  <input
                                    className="dv-in"
                                    type="text"
                                    inputMode="decimal"
                                    aria-label="Per action (USD)"
                                    value={s.dev?.ag?.ad?.perAction ?? ''}
                                    onChange={s.dev?.ag?.ad?.on?.perAction}
                                  />
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Per day (USD)</b>
                              </span>
                              {s.dev?.ag?.e?.al?.view ? (
                                <>
                                  <b className="dv-val num">{s.dev?.ag?.d?.al?.perDay}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.al?.on ? (
                                <>
                                  <input
                                    className="dv-in"
                                    type="text"
                                    inputMode="decimal"
                                    aria-label="Per day (USD)"
                                    value={s.dev?.ag?.ad?.perDay ?? ''}
                                    onChange={s.dev?.ag?.ad?.on?.perDay}
                                  />
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Max leverage (x)</b>
                              </span>
                              {s.dev?.ag?.e?.al?.view ? (
                                <>
                                  <b className="dv-val num">{s.dev?.ag?.d?.al?.lev}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.al?.on ? (
                                <>
                                  <input
                                    className="dv-in"
                                    type="text"
                                    inputMode="decimal"
                                    aria-label="Max leverage (x)"
                                    value={s.dev?.ag?.ad?.lev ?? ''}
                                    onChange={s.dev?.ag?.ad?.on?.lev}
                                  />
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Markets</b>
                              </span>
                              {s.dev?.ag?.e?.al?.view ? (
                                <>
                                  <b className="dv-val ">{s.dev?.ag?.d?.al?.markets}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.al?.on ? (
                                <>
                                  <input
                                    className="dv-in wide"
                                    type="text"
                                    inputMode="text"
                                    aria-label="Markets"
                                    value={s.dev?.ag?.ad?.markets ?? ''}
                                    onChange={s.dev?.ag?.ad?.on?.markets}
                                  />
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Destinations</b>
                              </span>
                              {s.dev?.ag?.e?.al?.view ? (
                                <>
                                  <b className="dv-val ">{s.dev?.ag?.d?.al?.dests}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.al?.on ? (
                                <>
                                  <input
                                    className="dv-in wide"
                                    type="text"
                                    inputMode="text"
                                    aria-label="Destinations"
                                    value={s.dev?.ag?.ad?.dests ?? ''}
                                    onChange={s.dev?.ag?.ad?.on?.dests}
                                  />
                                </>
                              ) : null}
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Used today (USD)</b>
                              </span>
                              <span className="dv-val dv-val-r num">{s.dev?.ag?.d?.used}</span>
                            </div>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>Expires</b>
                              </span>
                              {s.dev?.ag?.e?.al?.view ? (
                                <>
                                  <b className="dv-val num">{s.dev?.ag?.d?.expires}</b>
                                </>
                              ) : null}
                              {s.dev?.ag?.e?.al?.on ? (
                                <>
                                  <div className="dd dv-dd ">
                                    <button
                                      type="button"
                                      className={s.dev?.ag?.ad?.expDD?.btnCls}
                                      aria-haspopup="listbox"
                                      aria-expanded={s.dev?.ag?.ad?.expDD?.openStr}
                                      aria-label={s.dev?.ag?.ad?.expDD?.label}
                                      onClick={s.dev?.ag?.ad?.expDD?.toggle}
                                    >
                                      <span>{s.dev?.ag?.ad?.expDD?.cur}</span>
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
                                    {s.dev?.ag?.ad?.expDD?.open ? (
                                      <>
                                        <button
                                          type="button"
                                          className="dd-scrim"
                                          aria-label="Close"
                                          onClick={s.dev?.ag?.ad?.expDD?.close}
                                        />
                                        <div
                                          className="dd-menu dv-menu"
                                          role="listbox"
                                          aria-label={s.dev?.ag?.ad?.expDD?.label}
                                        >
                                          {(s.dev?.ag?.ad?.expDD?.opts || []).map((t, m) => (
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
                                </>
                              ) : null}
                            </div>
                          </div>
                        </section>
                        <section className="dv-card dv-tcard">
                          <div className="dv-ch">
                            <h2 className="h-i">
                              Keys
                              <button
                                type="button"
                                className="ib"
                                aria-label="Agent keys start with ofa_ and work over REST, WebSocket and MCP. Each key is shown once."
                                data-tip="Agent keys start with ofa_ and work over REST, WebSocket and MCP. Each key is shown once."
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
                            <button type="button" className="btn sm" onClick={s.dev?.ag?.d?.newKey}>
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
                                <path d="M12 5v14M5 12h14" />
                              </svg>
                              Create key
                            </button>
                          </div>
                          {s.dev?.ag?.d?.hasKeys ? (
                            <>
                              <div className="dv-tw">
                                <div className="dv-t dv-t-agk" role="table" aria-label="Agent keys">
                                  <div className="dv-tr dv-th" role="row">
                                    {(s.dev?._h?.agk || []).map((t, m) => (
                                      <Fragment key={m}>
                                        <span role="columnheader" aria-sort={t?.aria}>
                                          {t != null && t.has ? (
                                            <>
                                              <button type="button" className={t?.cls} onClick={t?.toggle}>
                                                {t?.label}
                                                <svg
                                                  width="13"
                                                  height="13"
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
                                                  <path d={t?.arrow} />
                                                </svg>
                                              </button>
                                            </>
                                          ) : null}
                                          {t != null && t.plain ? <>{t?.label}</> : null}
                                        </span>
                                      </Fragment>
                                    ))}
                                  </div>
                                  {(s.dev?.ag?.d?.keys || []).map((t, m) => (
                                    <Fragment key={m}>
                                      <div className="dv-tr" role="row">
                                        <span role="cell">
                                          <b>{t?.key}</b>
                                        </span>
                                        <span role="cell" className="dv-muted num">
                                          {t?.created}
                                        </span>
                                        <span role="cell" className="dv-muted num">
                                          {t?.used}
                                        </span>
                                        <span role="cell" className="dv-muted num">
                                          {t?.exp}
                                        </span>
                                        <span role="cell" className="dv-acts">
                                          <button type="button" className="btn sm dv-danger" onClick={t?.revoke}>
                                            Revoke
                                          </button>
                                        </span>
                                      </div>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                            </>
                          ) : null}
                          {s.dev?.ag?.d?.noKeys ? (
                            <>
                              <div className="dv-empty">
                                <b>
                                  {'No keys in '}
                                  {s.dev?.env}
                                  {' mode'}
                                </b>
                                <span>Create one to connect this agent.</span>
                              </div>
                            </>
                          ) : null}
                        </section>
                        <section className="dv-card dv-tcard">
                          <div className="dv-ch">
                            <h2 className="h-i">
                              Activity
                              <button
                                type="button"
                                className="ib"
                                aria-label="Everything this agent did and what the allowance decided. The same entries are in Logs."
                                data-tip="Everything this agent did and what the allowance decided. The same entries are in Logs."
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
                          </div>
                          <div className="dv-tw">
                            <div className="dv-t dv-t-aga" role="table" aria-label="Agent activity">
                              <div className="dv-tr dv-th" role="row">
                                {(s.dev?._h?.aga || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span role="columnheader" aria-sort={t?.aria}>
                                      {t != null && t.has ? (
                                        <>
                                          <button type="button" className={t?.cls} onClick={t?.toggle}>
                                            {t?.label}
                                            <svg
                                              width="13"
                                              height="13"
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
                                              <path d={t?.arrow} />
                                            </svg>
                                          </button>
                                        </>
                                      ) : null}
                                      {t != null && t.plain ? <>{t?.label}</> : null}
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                              {(s.dev?.ag?.d?.act || []).map((t, m) => (
                                <Fragment key={m}>
                                  <div className="dv-tr" role="row">
                                    <span role="cell" className="dv-muted num">
                                      {t?.when}
                                    </span>
                                    <span role="cell">{t?.ch}</span>
                                    <span role="cell" className="dv-ucol">
                                      <b>{t?.action}</b>
                                      <small>{t?.detail}</small>
                                    </span>
                                    <span role="cell" className="num">
                                      {t?.amt}
                                    </span>
                                    <span role="cell" className={t?.decCls}>
                                      {t?.dec}
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </section>
                      </>
                    ) : null}
                  </>
                ) : null}
                {s.dev?.pMcp ? (
                  <>
                    <section className="dv-card">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Connection
                          <button
                            type="button"
                            className="ib"
                            aria-label="One server for every agent. Each connection acts as exactly one agent, with that agent's keys and allowance, never a person's."
                            data-tip="One server for every agent. Each connection acts as exactly one agent, with that agent's keys and allowance, never a person's."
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
                      </div>
                      <div className="dv-rows">
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Server URL</b>
                          </span>
                          <button type="button" className="dv-idb" onClick={s.dev?.mcp?.copyUrl}>
                            <span>{s.dev?.mcp?.url}</span>
                            <svg
                              width="15"
                              height="15"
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
                              <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                            </svg>
                          </button>
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Transport</b>
                          </span>
                          <b className="dv-val">Streamable HTTP</b>
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l h-i">
                            <b>Authentication</b>
                            <button
                              type="button"
                              className="ib"
                              aria-label="Claude and Cursor sign in with OAuth and you pick the agent. Headless agents send an agent key as a Bearer token."
                              data-tip="Claude and Cursor sign in with OAuth and you pick the agent. Headless agents send an agent key as a Bearer token."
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
                          </span>
                          <b className="dv-val">OAuth or agent key</b>
                        </div>
                      </div>
                    </section>
                    <section className="dv-card dv-req">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Connect a Client
                          <button
                            type="button"
                            className="ib"
                            aria-label="Add the server to your client, then pick or paste the agent it acts as."
                            data-tip="Add the server to your client, then pick or paste the agent it acts as."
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
                      </div>
                      <div className="dv-req-b dv-req-1">
                        <div className="dv-cg">
                          <div className="dv-cg-h">
                            <div className="dv-cg-tabs" role="tablist" aria-label="Client">
                              {(s.dev?.mcp?.langs || []).map((t, m) => (
                                <Fragment key={m}>
                                  <button
                                    type="button"
                                    role="tab"
                                    className={t?.cls}
                                    aria-selected={t?.pressed}
                                    onClick={t?.pick}
                                  >
                                    {t?.label}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                            <button type="button" className="dv-icb" aria-label="Copy code" onClick={s.dev?.mcp?.copy}>
                              <svg
                                width="15"
                                height="15"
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
                                <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                              </svg>
                            </button>
                          </div>
                          <pre className="dv-cg-b mono">
                            {(s.dev?.mcp?.lines || []).map((t, m) => (
                              <Fragment key={m}>
                                <span className="dv-cl">
                                  {(t?.toks || []).map((M, ke) => (
                                    <Fragment key={ke}>
                                      <span className={M?.k}>{M?.t}</span>
                                    </Fragment>
                                  ))}
                                </span>
                              </Fragment>
                            ))}
                          </pre>
                        </div>
                      </div>
                    </section>
                    <section className={s.dev?.mcp?.e?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Tools
                          <button
                            type="button"
                            className="ib"
                            aria-label="Read tools never touch the allowance. Metered tools count against it and park for approval when they go over."
                            data-tip="Read tools never touch the allowance. Metered tools count against it and park for approval when they go over."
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
                        <div className="dv-ech">
                          {s.dev?.mcp?.e?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.mcp?.e?.dis}
                                onClick={s.dev?.mcp?.e?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.mcp?.e?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.mcp?.e?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.mcp?.e?.saveDis}
                                onClick={s.dev?.mcp?.e?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-mcp" role="table" aria-label="MCP tools">
                          <div className="dv-tr dv-th" role="row">
                            <span role="columnheader">Tool</span>
                            <span role="columnheader">What It Does</span>
                            <span role="columnheader">Access</span>
                            <span role="columnheader">Enabled</span>
                          </div>
                          {(s.dev?.mcp?.tools || []).map((t, m) => {
                            return (
                              <Fragment key={m}>
                                <div className="dv-tr" role="row">
                                  <span role="cell">
                                    <b>{t?.name}</b>
                                  </span>
                                  <span role="cell" className="dv-muted">
                                    {t?.desc}
                                  </span>
                                  <span role="cell">{t?.access}</span>
                                  <span role="cell">
                                    {s.dev?.mcp?.e?.view ? (
                                      <>
                                        <span className={t?.txtCls}>{t?.txt}</span>
                                      </>
                                    ) : null}
                                    {s.dev?.mcp?.e?.on ? (
                                      <>
                                        <button
                                          type="button"
                                          className={t?.sw?.cls}
                                          role="switch"
                                          aria-checked={t?.sw?.str}
                                          aria-label={t?.name}
                                          onClick={t?.toggle}
                                        >
                                          <i />
                                        </button>
                                      </>
                                    ) : null}
                                  </span>
                                </div>
                              </Fragment>
                            )
                          })}
                        </div>
                      </div>
                    </section>
                    <section className="dv-card dv-req">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          When an Agent Hits a Limit
                          <button
                            type="button"
                            className="ib"
                            aria-label="The call is parked, not dropped. The agent can poll get_approval or you get the agent.approval.requested webhook. A paused agent gets 423 agent_paused on metered tools."
                            data-tip="The call is parked, not dropped. The agent can poll get_approval or you get the agent.approval.requested webhook. A paused agent gets 423 agent_paused on metered tools."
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
                      </div>
                      <div className="dv-req-b dv-req-1">
                        <div className="dv-cg">
                          <div className="dv-cg-h">
                            <span className="dv-cg-t">Response</span>
                            <button type="button" className="dv-icb" aria-label="Copy" onClick={s.dev?.mcp?.copyErr}>
                              <svg
                                width="15"
                                height="15"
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
                                <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                              </svg>
                            </button>
                          </div>
                          <pre className="dv-cg-b mono">
                            {(s.dev?.mcp?.errLines || []).map((t, m) => (
                              <Fragment key={m}>
                                <span className="dv-cl">
                                  {(t?.toks || []).map((M, ke) => (
                                    <Fragment key={ke}>
                                      <span className={M?.k}>{M?.t}</span>
                                    </Fragment>
                                  ))}
                                </span>
                              </Fragment>
                            ))}
                          </pre>
                        </div>
                      </div>
                    </section>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Sessions
                          <button
                            type="button"
                            className="ib"
                            aria-label="Clients connected right now. Disconnecting ends the session; the agent can connect again unless it is paused."
                            data-tip="Clients connected right now. Disconnecting ends the session; the agent can connect again unless it is paused."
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
                      </div>
                      {s.dev?.mcp?.hasSes ? (
                        <>
                          <div className="dv-tw">
                            <div className="dv-t dv-t-mses" role="table" aria-label="MCP sessions">
                              <div className="dv-tr dv-th" role="row">
                                {(s.dev?._h?.mses || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span role="columnheader" aria-sort={t?.aria}>
                                      {t != null && t.has ? (
                                        <>
                                          <button type="button" className={t?.cls} onClick={t?.toggle}>
                                            {t?.label}
                                            <svg
                                              width="13"
                                              height="13"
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
                                              <path d={t?.arrow} />
                                            </svg>
                                          </button>
                                        </>
                                      ) : null}
                                      {t != null && t.plain ? <>{t?.label}</> : null}
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                              {(s.dev?.mcp?.ses || []).map((t, m) => (
                                <Fragment key={m}>
                                  <div className="dv-tr" role="row">
                                    <span role="cell">
                                      <b>{t?.agent}</b>
                                    </span>
                                    <span role="cell">{t?.client}</span>
                                    <span role="cell" className="dv-muted num">
                                      {t?.since}
                                    </span>
                                    <span role="cell" className="num">
                                      {t?.calls}
                                    </span>
                                    <span role="cell" className="dv-muted num">
                                      {t?.last}
                                    </span>
                                    <span role="cell" className="dv-acts">
                                      <button type="button" className="btn sm" onClick={t?.drop}>
                                        Disconnect
                                      </button>
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : null}
                      {s.dev?.mcp?.noSes ? (
                        <>
                          <div className="dv-empty">
                            <b>No connected clients</b>
                            <span>Connect a client above to see it here.</span>
                          </div>
                        </>
                      ) : null}
                    </section>
                  </>
                ) : null}
                {s.dev?.pKeys ? (
                  <>
                    <section className="dv-card">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Standard Keys
                          <button
                            type="button"
                            className="ib"
                            aria-label="Each environment has one publishable and one secret key. Never ship a secret key in an app or a browser."
                            data-tip="Each environment has one publishable and one secret key. Never ship a secret key in an app or a browser."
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
                      </div>
                      <div className="dv-rows">
                        <div className="dv-row dv-krow">
                          <span className="dv-row-l">
                            <b className="h-i">
                              Publishable key
                              <button
                                type="button"
                                className="ib"
                                aria-label="Safe in your app or website. It can read markets and start user sessions, nothing else."
                                data-tip="Safe in your app or website. It can read markets and start user sessions, nothing else."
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
                            </b>
                          </span>
                          <code className="dv-key">{s.dev?.ky?.pk}</code>
                          <span className="dv-krow-a">
                            <button
                              type="button"
                              className="dv-icb"
                              aria-label="Copy publishable key"
                              onClick={s.dev?.ky?.copyPk}
                            >
                              <svg
                                width="15"
                                height="15"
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
                                <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                              </svg>
                            </button>
                          </span>
                        </div>
                        <div className="dv-row dv-krow">
                          <span className="dv-row-l">
                            <b className="h-i">
                              Secret key
                              <button
                                type="button"
                                className="ib"
                                aria-label="Full access to this app. Keep it on your server."
                                data-tip="Full access to this app. Keep it on your server."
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
                            </b>
                          </span>
                          <code className="dv-key">{s.dev?.ky?.sk}</code>
                          <span className="dv-krow-a">
                            {s.dev?.ky?.canReveal ? (
                              <>
                                <button type="button" className="btn sm" onClick={s.dev?.ky?.reveal}>
                                  {s.dev?.ky?.revealLbl}
                                </button>
                              </>
                            ) : null}
                            {s.dev?.ky?.skLiveNote ? (
                              <>
                                <button
                                  type="button"
                                  className="ib"
                                  aria-label="Live secret keys are shown once, when created. Roll the key to get a new one."
                                  data-tip="Live secret keys are shown once, when created. Roll the key to get a new one."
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
                              </>
                            ) : null}
                            <button
                              type="button"
                              className="dv-icb"
                              aria-label="Copy secret key"
                              onClick={s.dev?.ky?.copySk}
                            >
                              <svg
                                width="15"
                                height="15"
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
                                <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                              </svg>
                            </button>
                            <button type="button" className="btn sm" onClick={s.dev?.ky?.rollSk}>
                              Roll
                            </button>
                          </span>
                        </div>
                      </div>
                    </section>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Restricted Keys
                          <button
                            type="button"
                            className="ib"
                            aria-label="Keys limited to the permissions you pick, for one service or teammate. Roll keeps the old key alive for 24 hours."
                            data-tip="Keys limited to the permissions you pick, for one service or teammate. Roll keeps the old key alive for 24 hours."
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
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-keys" role="table" aria-label="Restricted keys">
                          <div className="dv-tr dv-th" role="row">
                            {(s.dev?.ky?.heads || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader" aria-sort={t?.aria}>
                                  {t != null && t.has ? (
                                    <>
                                      <button type="button" className={t?.cls} onClick={t?.toggle}>
                                        {t?.label}
                                        <svg
                                          width="13"
                                          height="13"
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
                                          <path d={t?.arrow} />
                                        </svg>
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.plain ? <>{t?.label}</> : null}
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.ky?.rows || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="dv-tr" role="row">
                                <span role="cell">
                                  <b>{t?.name}</b>
                                  <small className="dv-sub">{t?.ips}</small>
                                </span>
                                <span role="cell">
                                  <code className="dv-kc">{t?.key}</code>
                                </span>
                                <span role="cell" className="dv-perm" title={t?.scopeAll}>
                                  {t?.scope1}
                                  {t != null && t.hasMore ? (
                                    <>
                                      <em className="dv-chip">{t?.scopeMore}</em>
                                    </>
                                  ) : null}
                                </span>
                                <span role="cell" className="dv-uc">
                                  <img className="dv-av sm" src={t?.av} alt="" />
                                  <span>{t?.by}</span>
                                </span>
                                <span role="cell" className="dv-muted">
                                  {t?.used}
                                </span>
                                <span role="cell" className="dv-muted">
                                  {t?.exp}
                                </span>
                                <span role="cell" className="dv-acts">
                                  <button type="button" className="mini" onClick={t?.roll}>
                                    Roll
                                  </button>
                                  <button type="button" className="mini dv-danger" onClick={t?.revoke}>
                                    Revoke
                                  </button>
                                </span>
                              </div>
                            </Fragment>
                          ))}
                          {s.dev?.ky?.none ? (
                            <>
                              <div className="dv-empty">
                                <b>No restricted keys</b>
                                <span>Create one for each service that talks to UltraFinance.</span>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </div>
                      {s.dev?.ky?.pager?.multi ? (
                        <>
                          <div className="dv-pg num">
                            <span className="pgx-t">{s.dev?.ky?.pager?.text}</span>
                            <span className="pgx-c">
                              <button
                                type="button"
                                className="pgx-a"
                                aria-label="Previous page"
                                disabled={!!s.dev?.ky?.pager?.prevDis}
                                onClick={s.dev?.ky?.pager?.prev}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m15 18-6-6 6-6" />
                                </svg>
                              </button>
                              {(s.dev?.ky?.pager?.nums || []).map((t, m) => (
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
                                disabled={!!s.dev?.ky?.pager?.nextDis}
                                onClick={s.dev?.ky?.pager?.next}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </>
                      ) : null}
                    </section>
                  </>
                ) : null}
                {s.dev?.pWebhooks ? (
                  <>
                    <section className="dv-card dv-tcard">
                      <div className="dv-tw">
                        <div className="dv-t dv-t-wh" role="table" aria-label="Endpoints">
                          <div className="dv-tr dv-th" role="row">
                            {(s.dev?.wh?.heads || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader" aria-sort={t?.aria}>
                                  {t != null && t.has ? (
                                    <>
                                      <button type="button" className={t?.cls} onClick={t?.toggle}>
                                        {t?.label}
                                        <svg
                                          width="13"
                                          height="13"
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
                                          <path d={t?.arrow} />
                                        </svg>
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.plain ? <>{t?.label}</> : null}
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.wh?.rows || []).map((t, m) => {
                            return (
                              <Fragment key={m}>
                                <div className={t?.groupCls} role="rowgroup">
                                  <button
                                    type="button"
                                    className="dv-tr dv-tr-b"
                                    role="row"
                                    aria-expanded={t?.open}
                                    onClick={t?.toggle}
                                  >
                                    <span role="cell">
                                      <b>{t?.host}</b>
                                      <small className="dv-sub">{t?.path}</small>
                                    </span>
                                    <span role="cell">
                                      <span>{t?.evCount}</span>
                                      <small className="dv-sub">{t?.ev1}</small>
                                    </span>
                                    <span role="cell">
                                      <em className={t?.stCls}>{t?.st}</em>
                                    </span>
                                    <span role="cell" className={`num ${t?.okCls ?? ''}`}>
                                      {t?.ok}
                                    </span>
                                    <span role="cell" className="dv-muted">
                                      {t?.last}
                                    </span>
                                    <span role="cell">
                                      <svg
                                        className="dv-chev"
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
                                        <path d="m6 9 6 6 6-6" />
                                      </svg>
                                    </span>
                                  </button>
                                  {t != null && t.open ? (
                                    <>
                                      <div className="dv-hd">
                                        <div className="dv-hd-l">
                                          <div className="dv-hd-b">
                                            <span className="dv-k h-i">
                                              Signing secret
                                              <button
                                                type="button"
                                                className="ib"
                                                aria-label="Verify the UltraFinance-Signature header on every request with this secret."
                                                data-tip="Verify the UltraFinance-Signature header on every request with this secret."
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
                                            </span>
                                            <div className="dv-sec">
                                              <code>{t?.sec}</code>
                                              <button type="button" className="btn sm" onClick={t?.toggleSec}>
                                                {t?.secLbl}
                                              </button>
                                              <button
                                                type="button"
                                                className="dv-icb"
                                                aria-label="Copy signing secret"
                                                onClick={t?.copySec}
                                              >
                                                <svg
                                                  width="15"
                                                  height="15"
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
                                                  <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                                                </svg>
                                              </button>
                                            </div>
                                          </div>
                                          <div className="dv-hd-b">
                                            <span className="dv-k">Events</span>
                                            <div className="dv-chips">
                                              {(t?.events || []).map((we, Qt) => (
                                                <Fragment key={Qt}>
                                                  <code className="dv-chip">{we?.e}</code>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </div>
                                          <div className="dv-hd-acts">
                                            <button type="button" className="btn sm" onClick={t?.test}>
                                              Send test event
                                            </button>
                                            <button type="button" className="btn sm" onClick={t?.pause}>
                                              {t?.pauseLbl}
                                            </button>
                                            <button type="button" className="btn sm dv-danger" onClick={t?.del}>
                                              Delete
                                            </button>
                                          </div>
                                        </div>
                                        <div className="dv-hd-r">
                                          <span className="dv-k">Recent deliveries</span>
                                          <div className="dv-t dv-t-del" role="table" aria-label="Recent deliveries">
                                            <div className="dv-tr dv-th" role="row">
                                              {(s.dev?._h?.del || []).map((we, Qt) => (
                                                <Fragment key={Qt}>
                                                  <span role="columnheader" aria-sort={we?.aria}>
                                                    {we != null && we.has ? (
                                                      <>
                                                        <button type="button" className={we?.cls} onClick={we?.toggle}>
                                                          {we?.label}
                                                          <svg
                                                            width="13"
                                                            height="13"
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
                                                            <path d={we?.arrow} />
                                                          </svg>
                                                        </button>
                                                      </>
                                                    ) : null}
                                                    {we != null && we.plain ? <>{we?.label}</> : null}
                                                  </span>
                                                </Fragment>
                                              ))}
                                            </div>
                                            {(t?.dels || []).map((we, Qt) => (
                                              <Fragment key={Qt}>
                                                <div className="dv-tr" role="row">
                                                  <span role="cell">{we?.ev}</span>
                                                  <span role="cell">
                                                    <em className={we?.codeCls}>{we?.code}</em>
                                                  </span>
                                                  <span role="cell" className="num">
                                                    {we?.att}
                                                  </span>
                                                  <span role="cell" className="dv-muted num">
                                                    {we?.when}
                                                  </span>
                                                  <span role="cell">
                                                    <button type="button" className="mini" onClick={we?.resend}>
                                                      Resend
                                                    </button>
                                                  </span>
                                                </div>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                      </div>
                                    </>
                                  ) : null}
                                </div>
                              </Fragment>
                            )
                          })}
                          {s.dev?.wh?.none ? (
                            <>
                              <div className="dv-empty">
                                <b>No endpoints yet</b>
                                <span>Add one to hear about fills, liquidations and deposits as they happen.</span>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </div>
                      {s.dev?.wh?.pager?.multi ? (
                        <>
                          <div className="dv-pg num">
                            <span className="pgx-t">{s.dev?.wh?.pager?.text}</span>
                            <span className="pgx-c">
                              <button
                                type="button"
                                className="pgx-a"
                                aria-label="Previous page"
                                disabled={!!s.dev?.wh?.pager?.prevDis}
                                onClick={s.dev?.wh?.pager?.prev}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m15 18-6-6 6-6" />
                                </svg>
                              </button>
                              {(s.dev?.wh?.pager?.nums || []).map((t, m) => (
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
                                disabled={!!s.dev?.wh?.pager?.nextDis}
                                onClick={s.dev?.wh?.pager?.next}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </>
                      ) : null}
                    </section>
                  </>
                ) : null}
                {s.dev?.pLogs ? (
                  <>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch dv-ch-t">
                        {s.dev?.lg?.isReq ? (
                          <>
                            <label className="dv-swl">
                              <span>Errors only</span>
                              <button
                                type="button"
                                className={s.dev?.lg?.err?.cls}
                                role="switch"
                                aria-checked={s.dev?.lg?.err?.str}
                                aria-label="Errors only"
                                onClick={s.dev?.lg?.toggleErr}
                              >
                                <i />
                              </button>
                            </label>
                          </>
                        ) : null}
                        <div className="dv-seg" role="group" aria-label="Log type">
                          {(s.dev?.lg?.tabs || []).map((t, m) => (
                            <Fragment key={m}>
                              <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                {t?.label}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      {s.dev?.lg?.isReq ? (
                        <>
                          <div className="dv-tw">
                            <div className="dv-t dv-t-req" role="table" aria-label="API requests">
                              <div className="dv-tr dv-th" role="row">
                                {(s.dev?.lg?.heads || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span role="columnheader" aria-sort={t?.aria}>
                                      {t != null && t.has ? (
                                        <>
                                          <button type="button" className={t?.cls} onClick={t?.toggle}>
                                            {t?.label}
                                            <svg
                                              width="13"
                                              height="13"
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
                                              <path d={t?.arrow} />
                                            </svg>
                                          </button>
                                        </>
                                      ) : null}
                                      {t != null && t.plain ? <>{t?.label}</> : null}
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                              {(s.dev?.lg?.rows || []).map((t, m) => (
                                <Fragment key={m}>
                                  <div className="dv-tr" role="row">
                                    <span role="cell" className="dv-muted num">
                                      {t?.when}
                                    </span>
                                    <span role="cell">
                                      <em className={t?.mCls}>{t?.m}</em>
                                    </span>
                                    <span role="cell">{t?.p}</span>
                                    <span role="cell">
                                      <em className={t?.codeCls}>{t?.code}</em>
                                    </span>
                                    <span role="cell">{t?.key}</span>
                                    <span role="cell" className="num">
                                      {t?.ms}
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                          {s.dev?.lg?.pager?.multi ? (
                            <>
                              <div className="dv-pg num">
                                <span className="pgx-t">{s.dev?.lg?.pager?.text}</span>
                                <span className="pgx-c">
                                  <button
                                    type="button"
                                    className="pgx-a"
                                    aria-label="Previous page"
                                    disabled={!!s.dev?.lg?.pager?.prevDis}
                                    onClick={s.dev?.lg?.pager?.prev}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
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
                                      <path d="m15 18-6-6 6-6" />
                                    </svg>
                                  </button>
                                  {(s.dev?.lg?.pager?.nums || []).map((t, m) => (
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
                                    disabled={!!s.dev?.lg?.pager?.nextDis}
                                    onClick={s.dev?.lg?.pager?.next}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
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
                                      <path d="m9 18 6-6-6-6" />
                                    </svg>
                                  </button>
                                </span>
                              </div>
                            </>
                          ) : null}
                        </>
                      ) : null}
                      {s.dev?.lg?.isAud ? (
                        <>
                          <div className="dv-tw">
                            <div className="dv-t dv-t-aud" role="table" aria-label="Audit trail">
                              <div className="dv-tr dv-th" role="row">
                                {(s.dev?.lg?.aheads || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <span role="columnheader" aria-sort={t?.aria}>
                                      {t != null && t.has ? (
                                        <>
                                          <button type="button" className={t?.cls} onClick={t?.toggle}>
                                            {t?.label}
                                            <svg
                                              width="13"
                                              height="13"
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
                                              <path d={t?.arrow} />
                                            </svg>
                                          </button>
                                        </>
                                      ) : null}
                                      {t != null && t.plain ? <>{t?.label}</> : null}
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                              {(s.dev?.lg?.arows || []).map((t, m) => (
                                <Fragment key={m}>
                                  <div className="dv-tr" role="row">
                                    <span role="cell" className="dv-muted num">
                                      {t?.when}
                                    </span>
                                    <span role="cell" className="dv-uc">
                                      {t != null && t.person ? (
                                        <>
                                          <img className="dv-av sm" src={t?.av} alt="" />
                                        </>
                                      ) : null}
                                      <span>{t?.actor}</span>
                                      {t != null && t.isAgent ? (
                                        <>
                                          <small className="dv-muted">Agent</small>
                                        </>
                                      ) : null}
                                    </span>
                                    <span role="cell">
                                      <b>{t?.action}</b>
                                    </span>
                                    <span role="cell" className="dv-muted">
                                      {t?.target}
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                          {s.dev?.lg?.apager?.multi ? (
                            <>
                              <div className="dv-pg num">
                                <span className="pgx-t">{s.dev?.lg?.apager?.text}</span>
                                <span className="pgx-c">
                                  <button
                                    type="button"
                                    className="pgx-a"
                                    aria-label="Previous page"
                                    disabled={!!s.dev?.lg?.apager?.prevDis}
                                    onClick={s.dev?.lg?.apager?.prev}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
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
                                      <path d="m15 18-6-6 6-6" />
                                    </svg>
                                  </button>
                                  {(s.dev?.lg?.apager?.nums || []).map((t, m) => (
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
                                    disabled={!!s.dev?.lg?.apager?.nextDis}
                                    onClick={s.dev?.lg?.apager?.next}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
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
                                      <path d="m9 18 6-6-6-6" />
                                    </svg>
                                  </button>
                                </span>
                              </div>
                            </>
                          ) : null}
                        </>
                      ) : null}
                    </section>
                  </>
                ) : null}
                {s.dev?.pTeam ? (
                  <>
                    {s.dev?.tm?.hasNoTfa ? (
                      <>
                        <div className="dv-note">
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
                            <path d="M12 4 2.5 20h19zM12 10v4M12 17h.01" />
                          </svg>
                          <span>{s.dev?.tm?.noTfaTxt}</span>
                          <button
                            type="button"
                            className="ib"
                            aria-label="Ask them to turn it on in their account. Live treasury moves need two-factor."
                            data-tip="Ask them to turn it on in their account. Live treasury moves need two-factor."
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
                        </div>
                      </>
                    ) : null}
                    <section className="dv-card dv-tcard">
                      <div className="dv-tw">
                        <div className="dv-t dv-t-team" role="table" aria-label="Team">
                          <div className="dv-tr dv-th" role="row">
                            {(s.dev?.tm?.heads || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader" aria-sort={t?.aria}>
                                  {t != null && t.has ? (
                                    <>
                                      <button type="button" className={t?.cls} onClick={t?.toggle}>
                                        {t?.label}
                                        <svg
                                          width="13"
                                          height="13"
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
                                          <path d={t?.arrow} />
                                        </svg>
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.plain ? <>{t?.label}</> : null}
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.tm?.rows || []).map((t, m) => {
                            return (
                              <Fragment key={m}>
                                <div className="dv-tr" role="row">
                                  <span role="cell" className="dv-uc">
                                    <img className="dv-av" src={t?.av} alt="" />
                                    <span>
                                      <b>
                                        {t?.name}
                                        {t != null && t.you ? (
                                          <>
                                            <em className="dv-chip">You</em>
                                          </>
                                        ) : null}
                                        {t != null && t.invited ? (
                                          <>
                                            <em className="dv-chip">Invited</em>
                                          </>
                                        ) : null}
                                      </b>
                                      <small>{t?.email}</small>
                                    </span>
                                  </span>
                                  <span role="cell">
                                    {t != null && t.fixed ? (
                                      <>
                                        <span className="dv-role">{t?.role}</span>
                                      </>
                                    ) : null}
                                    {t != null && t.editable ? (
                                      <>
                                        <div className="dd dv-dd ">
                                          <button
                                            type="button"
                                            className={t?.roleDD?.btnCls}
                                            aria-haspopup="listbox"
                                            aria-expanded={t?.roleDD?.openStr}
                                            aria-label={t?.roleDD?.label}
                                            onClick={t?.roleDD?.toggle}
                                          >
                                            <span>{t?.roleDD?.cur}</span>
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
                                          {t?.roleDD?.open ? (
                                            <>
                                              <button
                                                type="button"
                                                className="dd-scrim"
                                                aria-label="Close"
                                                onClick={t?.roleDD?.close}
                                              />
                                              <div
                                                className="dd-menu dv-menu"
                                                role="listbox"
                                                aria-label={t?.roleDD?.label}
                                              >
                                                {(t?.roleDD?.opts || []).map((Pe, xn) => (
                                                  <Fragment key={xn}>
                                                    <button
                                                      type="button"
                                                      role="option"
                                                      aria-selected={Pe?.sel}
                                                      className={Pe?.cls}
                                                      onClick={Pe?.pick}
                                                    >
                                                      <span>{Pe?.label}</span>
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
                                  </span>
                                  <span role="cell">
                                    {t != null && t.tfaInv ? (
                                      <>
                                        <span className="dv-muted">-</span>
                                      </>
                                    ) : null}
                                    {t != null && t.tfaShow ? (
                                      <>
                                        <em className={t?.tfaCls}>{t?.tfa}</em>
                                      </>
                                    ) : null}
                                  </span>
                                  <span role="cell" className="dv-muted">
                                    {t?.last}
                                  </span>
                                  <span role="cell" className="dv-acts">
                                    {t != null && t.canRemove ? (
                                      <>
                                        <button type="button" className="mini dv-danger" onClick={t?.remove}>
                                          Remove
                                        </button>
                                      </>
                                    ) : null}
                                  </span>
                                </div>
                              </Fragment>
                            )
                          })}
                        </div>
                      </div>
                      {s.dev?.tm?.pager?.multi ? (
                        <>
                          <div className="dv-pg num">
                            <span className="pgx-t">{s.dev?.tm?.pager?.text}</span>
                            <span className="pgx-c">
                              <button
                                type="button"
                                className="pgx-a"
                                aria-label="Previous page"
                                disabled={!!s.dev?.tm?.pager?.prevDis}
                                onClick={s.dev?.tm?.pager?.prev}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m15 18-6-6 6-6" />
                                </svg>
                              </button>
                              {(s.dev?.tm?.pager?.nums || []).map((t, m) => (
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
                                disabled={!!s.dev?.tm?.pager?.nextDis}
                                onClick={s.dev?.tm?.pager?.next}
                              >
                                <svg
                                  width="14"
                                  height="14"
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
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </button>
                            </span>
                          </div>
                        </>
                      ) : null}
                    </section>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Roles
                          <button
                            type="button"
                            className="ib"
                            aria-label="What each role can do. Owners can do everything, including deleting the app."
                            data-tip="What each role can do. Owners can do everything, including deleting the app."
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
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-roles" role="table" aria-label="Role permissions">
                          <div className="dv-tr dv-th" role="row">
                            <span role="columnheader">Permission</span>
                            {(s.dev?.tm?.roleHeads || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader">{t?.r}</span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.tm?.perms || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="dv-tr" role="row">
                                <span role="cell">{t?.k}</span>
                                {(t?.cells || []).map((M, ke) => (
                                  <Fragment key={ke}>
                                    <span role="cell">
                                      {M != null && M.on ? (
                                        <>
                                          <span className="dv-yes" aria-label="Allowed">
                                            <svg
                                              width="14"
                                              height="14"
                                              viewBox="0 0 24 24"
                                              strokeWidth="2.6"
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
                                        </>
                                      ) : null}
                                      {M != null && M.off ? (
                                        <>
                                          <span className="dv-no" aria-label="Not allowed" />
                                        </>
                                      ) : null}
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </section>
                  </>
                ) : null}
                {s.dev?.pSecurity ? (
                  <>
                    <section className="dv-card">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Your Account
                          <button
                            type="button"
                            className="ib"
                            aria-label="How you sign in. Every member manages their own passkeys, authenticator app and recovery codes."
                            data-tip="How you sign in. Every member manages their own passkeys, authenticator app and recovery codes."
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
                      </div>
                      <div className="dv-rows">
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Passkeys</b>
                            <small>{s.dev?.sec?.pkTxt}</small>
                          </span>
                          <button type="button" className="btn sm" onClick={s.dev?.sec?.addPk}>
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
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add passkey
                          </button>
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Authenticator app</b>
                            <small>{s.dev?.sec?.totpTxt}</small>
                          </span>
                          <em className={s.dev?.sec?.totpCls}>{s.dev?.sec?.totpSt}</em>
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Recovery codes</b>
                            <small className="num">{s.dev?.sec?.recTxt}</small>
                          </span>
                          <button type="button" className="btn sm" onClick={s.dev?.sec?.regen}>
                            Regenerate
                          </button>
                        </div>
                      </div>
                    </section>
                    <section className={s.dev?.sec?.e?.rules?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Sign-In Rules
                          <button
                            type="button"
                            className="ib"
                            aria-label="Applies to every member of this organization the next time they log in."
                            data-tip="Applies to every member of this organization the next time they log in."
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
                        <div className="dv-ech">
                          {s.dev?.sec?.e?.rules?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.sec?.e?.rules?.dis}
                                onClick={s.dev?.sec?.e?.rules?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.rules?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.sec?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.sec?.e?.rules?.saveDis}
                                onClick={s.dev?.sec?.e?.rules?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div className="dv-rows">
                        {(s.dev?.sec?.rules || []).map((t, m) => {
                          return (
                            <Fragment key={m}>
                              <div className="dv-row">
                                <span className="dv-row-l">
                                  <b>{t?.label}</b>
                                </span>
                                {s.dev?.sec?.e?.rules?.view ? (
                                  <>
                                    <span className={t?.txtCls}>{t?.txt}</span>
                                  </>
                                ) : null}
                                {s.dev?.sec?.e?.rules?.on ? (
                                  <>
                                    <button
                                      type="button"
                                      className={t?.sw?.cls}
                                      role="switch"
                                      aria-checked={t?.sw?.str}
                                      aria-label={t?.label}
                                      disabled={!!(t != null && t.fixed)}
                                      onClick={t?.toggle}
                                    >
                                      <i />
                                    </button>
                                  </>
                                ) : null}
                              </div>
                            </Fragment>
                          )
                        })}
                      </div>
                    </section>
                    <section className={s.dev?.sec?.e?.sso?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Single Sign-On
                          <button
                            type="button"
                            className="ib"
                            aria-label="Members with a verified domain log in through your identity provider. Enforced blocks every other way in for them."
                            data-tip="Members with a verified domain log in through your identity provider. Enforced blocks every other way in for them."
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
                        <div className="dv-ech">
                          {s.dev?.sec?.e?.sso?.view ? (
                            <>
                              <button type="button" className="btn sm" onClick={s.dev?.sec?.testSso}>
                                {s.dev?.sec?.testing ? (
                                  <>
                                    <span className="au-spin" aria-hidden="true" />
                                  </>
                                ) : null}
                                Test connection
                              </button>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.sso?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.sec?.e?.sso?.dis}
                                onClick={s.dev?.sec?.e?.sso?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.sso?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.sec?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.sec?.e?.sso?.saveDis}
                                onClick={s.dev?.sec?.e?.sso?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div className="dv-rows">
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Status</b>
                          </span>
                          {s.dev?.sec?.e?.sso?.view ? (
                            <>
                              <em className={s.dev?.sec?.ssoCls}>{s.dev?.sec?.ssoTxt}</em>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.sso?.on ? (
                            <>
                              <div className="dv-seg" role="group" aria-label="SSO status">
                                {(s.dev?.sec?.ssoSeg || []).map((t, m) => (
                                  <Fragment key={m}>
                                    <button
                                      type="button"
                                      className={t?.cls}
                                      aria-pressed={t?.pressed}
                                      onClick={t?.pick}
                                    >
                                      {t?.label}
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                            </>
                          ) : null}
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Identity provider</b>
                          </span>
                          {s.dev?.sec?.e?.sso?.view ? (
                            <>
                              <b className="dv-val">{s.dev?.sec?.idp}</b>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.sso?.on ? (
                            <>
                              <div className="dd dv-dd ">
                                <button
                                  type="button"
                                  className={s.dev?.sec?.idpDD?.btnCls}
                                  aria-haspopup="listbox"
                                  aria-expanded={s.dev?.sec?.idpDD?.openStr}
                                  aria-label={s.dev?.sec?.idpDD?.label}
                                  onClick={s.dev?.sec?.idpDD?.toggle}
                                >
                                  <span>{s.dev?.sec?.idpDD?.cur}</span>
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
                                {s.dev?.sec?.idpDD?.open ? (
                                  <>
                                    <button
                                      type="button"
                                      className="dd-scrim"
                                      aria-label="Close"
                                      onClick={s.dev?.sec?.idpDD?.close}
                                    />
                                    <div
                                      className="dd-menu dv-menu"
                                      role="listbox"
                                      aria-label={s.dev?.sec?.idpDD?.label}
                                    >
                                      {(s.dev?.sec?.idpDD?.opts || []).map((t, m) => (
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
                            </>
                          ) : null}
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Metadata URL</b>
                          </span>
                          {s.dev?.sec?.e?.sso?.view ? (
                            <>
                              <span className="dv-val dv-trunc">{s.dev?.sec?.meta}</span>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.sso?.on ? (
                            <>
                              <input
                                className="dv-in wide"
                                type="text"
                                aria-label="Metadata URL"
                                value={s.dev?.sec?.metaD ?? ''}
                                onChange={s.dev?.sec?.onMeta}
                                autoCapitalize="none"
                                autoCorrect="off"
                                spellCheck="false"
                              />
                            </>
                          ) : null}
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l h-i">
                            <b>ACS URL</b>
                            <button
                              type="button"
                              className="ib"
                              aria-label="Paste this into your identity provider as the single sign-on URL."
                              data-tip="Paste this into your identity provider as the single sign-on URL."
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
                          </span>
                          <button type="button" className="dv-idb dv-trunc" onClick={s.dev?.sec?.copyAcs}>
                            <span>{s.dev?.sec?.acs}</span>
                            <svg
                              width="15"
                              height="15"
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
                              <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                            </svg>
                          </button>
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l h-i">
                            <b>Entity ID</b>
                            <button
                              type="button"
                              className="ib"
                              aria-label="Paste this into your identity provider as the audience."
                              data-tip="Paste this into your identity provider as the audience."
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
                          </span>
                          <button type="button" className="dv-idb" onClick={s.dev?.sec?.copyEnt}>
                            <span>{s.dev?.sec?.ent}</span>
                            <svg
                              width="15"
                              height="15"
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
                              <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </section>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Verified Domains
                          <button
                            type="button"
                            className="ib"
                            aria-label="Prove you own a domain with a DNS TXT record. Members with a verified domain can be required to use SSO."
                            data-tip="Prove you own a domain with a DNS TXT record. Members with a verified domain can be required to use SSO."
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
                        {s.dev?.sec?.domView ? (
                          <>
                            <button type="button" className="btn sm" onClick={s.dev?.sec?.addDom}>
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
                                <path d="M12 5v14M5 12h14" />
                              </svg>
                              Add domain
                            </button>
                          </>
                        ) : null}
                      </div>
                      {s.dev?.sec?.domAdding ? (
                        <>
                          <div className="dv-dom-add">
                            <input
                              className="dv-in wide"
                              type="text"
                              placeholder="example.com"
                              aria-label="Domain"
                              value={s.dev?.sec?.domD ?? ''}
                              onChange={s.dev?.sec?.onDom}
                              autoCapitalize="none"
                              autoCorrect="off"
                              spellCheck="false"
                              autoFocus={!0}
                            />
                            <button type="button" className="btn sm" onClick={s.dev?.sec?.cancelDom}>
                              Cancel
                            </button>
                            <button
                              type="button"
                              className="btn btn-primary sm"
                              disabled={!!s.dev?.sec?.domDis}
                              onClick={s.dev?.sec?.saveDom}
                            >
                              Add
                            </button>
                          </div>
                        </>
                      ) : null}
                      <div className="dv-tw">
                        <div className="dv-t dv-t-dom" role="table" aria-label="Verified domains">
                          <div className="dv-tr dv-th" role="row">
                            {(s.dev?._h?.dom || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader" aria-sort={t?.aria}>
                                  {t != null && t.has ? (
                                    <>
                                      <button type="button" className={t?.cls} onClick={t?.toggle}>
                                        {t?.label}
                                        <svg
                                          width="13"
                                          height="13"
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
                                          <path d={t?.arrow} />
                                        </svg>
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.plain ? <>{t?.label}</> : null}
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.sec?.doms || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="dv-tr" role="row">
                                <span role="cell">{t?.d}</span>
                                <span role="cell">
                                  <em className={t?.stCls}>{t?.st}</em>
                                </span>
                                <span role="cell">
                                  <button type="button" className="dv-idb dv-trunc" onClick={t?.copy}>
                                    <span>{t?.txt}</span>
                                    <svg
                                      width="15"
                                      height="15"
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
                                      <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                                    </svg>
                                  </button>
                                </span>
                                <span role="cell" className="dv-acts">
                                  {t != null && t.pending ? (
                                    <>
                                      <button type="button" className="btn sm" onClick={t?.verify}>
                                        Verify
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.canRemove ? (
                                    <>
                                      <button type="button" className="btn sm dv-danger" onClick={t?.remove}>
                                        Remove
                                      </button>
                                    </>
                                  ) : null}
                                </span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </section>
                    <section className={s.dev?.sec?.e?.ses?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Sessions
                          <button
                            type="button"
                            className="ib"
                            aria-label="How long members stay signed in. Shorter limits apply at the next request."
                            data-tip="How long members stay signed in. Shorter limits apply at the next request."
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
                        <div className="dv-ech">
                          {s.dev?.sec?.e?.ses?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.sec?.e?.ses?.dis}
                                onClick={s.dev?.sec?.e?.ses?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.ses?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.sec?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.sec?.e?.ses?.saveDis}
                                onClick={s.dev?.sec?.e?.ses?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div className="dv-rows">
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Idle timeout (minutes)</b>
                          </span>
                          {s.dev?.sec?.e?.ses?.view ? (
                            <>
                              <b className="dv-val num">{s.dev?.sec?.idle}</b>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.ses?.on ? (
                            <>
                              <div className="dd dv-dd ">
                                <button
                                  type="button"
                                  className={s.dev?.sec?.idleDD?.btnCls}
                                  aria-haspopup="listbox"
                                  aria-expanded={s.dev?.sec?.idleDD?.openStr}
                                  aria-label={s.dev?.sec?.idleDD?.label}
                                  onClick={s.dev?.sec?.idleDD?.toggle}
                                >
                                  <span>{s.dev?.sec?.idleDD?.cur}</span>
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
                                {s.dev?.sec?.idleDD?.open ? (
                                  <>
                                    <button
                                      type="button"
                                      className="dd-scrim"
                                      aria-label="Close"
                                      onClick={s.dev?.sec?.idleDD?.close}
                                    />
                                    <div
                                      className="dd-menu dv-menu"
                                      role="listbox"
                                      aria-label={s.dev?.sec?.idleDD?.label}
                                    >
                                      {(s.dev?.sec?.idleDD?.opts || []).map((t, m) => (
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
                            </>
                          ) : null}
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Maximum session (hours)</b>
                          </span>
                          {s.dev?.sec?.e?.ses?.view ? (
                            <>
                              <b className="dv-val num">{s.dev?.sec?.max}</b>
                            </>
                          ) : null}
                          {s.dev?.sec?.e?.ses?.on ? (
                            <>
                              <div className="dd dv-dd ">
                                <button
                                  type="button"
                                  className={s.dev?.sec?.maxDD?.btnCls}
                                  aria-haspopup="listbox"
                                  aria-expanded={s.dev?.sec?.maxDD?.openStr}
                                  aria-label={s.dev?.sec?.maxDD?.label}
                                  onClick={s.dev?.sec?.maxDD?.toggle}
                                >
                                  <span>{s.dev?.sec?.maxDD?.cur}</span>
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
                                {s.dev?.sec?.maxDD?.open ? (
                                  <>
                                    <button
                                      type="button"
                                      className="dd-scrim"
                                      aria-label="Close"
                                      onClick={s.dev?.sec?.maxDD?.close}
                                    />
                                    <div
                                      className="dd-menu dv-menu"
                                      role="listbox"
                                      aria-label={s.dev?.sec?.maxDD?.label}
                                    >
                                      {(s.dev?.sec?.maxDD?.opts || []).map((t, m) => (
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
                            </>
                          ) : null}
                        </div>
                      </div>
                    </section>
                    <section className="dv-card dv-tcard">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Your Active Sessions
                          <button
                            type="button"
                            className="ib"
                            aria-label="Everywhere you are signed in right now. Revoking signs that device out at once."
                            data-tip="Everywhere you are signed in right now. Revoking signs that device out at once."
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
                        <button
                          type="button"
                          className="btn sm"
                          disabled={!!s.dev?.sec?.noOthers}
                          onClick={s.dev?.sec?.revokeAll}
                        >
                          Sign out other sessions
                        </button>
                      </div>
                      <div className="dv-tw">
                        <div className="dv-t dv-t-ses" role="table" aria-label="Active sessions">
                          <div className="dv-tr dv-th" role="row">
                            {(s.dev?._h?.ses || []).map((t, m) => (
                              <Fragment key={m}>
                                <span role="columnheader" aria-sort={t?.aria}>
                                  {t != null && t.has ? (
                                    <>
                                      <button type="button" className={t?.cls} onClick={t?.toggle}>
                                        {t?.label}
                                        <svg
                                          width="13"
                                          height="13"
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
                                          <path d={t?.arrow} />
                                        </svg>
                                      </button>
                                    </>
                                  ) : null}
                                  {t != null && t.plain ? <>{t?.label}</> : null}
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          {(s.dev?.sec?.ses || []).map((t, m) => (
                            <Fragment key={m}>
                              <div className="dv-tr" role="row">
                                <span role="cell">
                                  <b>{t?.dev}</b>
                                  {t != null && t.cur ? (
                                    <>
                                      <em className="dv-chip">This device</em>
                                    </>
                                  ) : null}
                                </span>
                                <span role="cell">
                                  <span className="dv-ctry">
                                    <img className="dv-flag" src={t?.flag} alt="" />
                                    {t?.loc}
                                  </span>
                                </span>
                                <span role="cell">{t?.ip}</span>
                                <span role="cell" className="dv-muted num">
                                  {t?.last}
                                </span>
                                <span role="cell" className="dv-acts">
                                  {t != null && t.canRevoke ? (
                                    <>
                                      <button type="button" className="btn sm dv-danger" onClick={t?.revoke}>
                                        Revoke
                                      </button>
                                    </>
                                  ) : null}
                                </span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </section>
                  </>
                ) : null}
                {s.dev?.pSettings ? (
                  <>
                    <section className="dv-card">
                      <div className="dv-ch">
                        <h2>App</h2>
                      </div>
                      <div className="dv-rows">
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Name</b>
                            <small>Shown to your team and on receipts your users get.</small>
                          </span>
                          {s.dev?.st?.nameView ? (
                            <>
                              <span className="dv-inl">
                                <b className="dv-val">{s.dev?.app}</b>
                                <button
                                  type="button"
                                  className="btn sm dv-editb"
                                  disabled={!!s.dev?.st?.nameDis}
                                  onClick={s.dev?.st?.editName}
                                >
                                  <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.9"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    style={{
                                      fill: 'none',
                                      stroke: 'currentColor',
                                    }}
                                  >
                                    <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                  </svg>
                                  Edit
                                </button>
                              </span>
                            </>
                          ) : null}
                          {s.dev?.st?.nameOn ? (
                            <>
                              <span className="dv-inl">
                                <input
                                  className="dv-in wide"
                                  type="text"
                                  aria-label="App name"
                                  value={s.dev?.st?.name ?? ''}
                                  onChange={s.dev?.st?.onName}
                                />
                                <button type="button" className="btn sm" onClick={s.dev?.st?.cancelName}>
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-primary sm"
                                  disabled={!!s.dev?.st?.nameSaveDis}
                                  onClick={s.dev?.st?.saveName}
                                >
                                  Save
                                </button>
                              </span>
                            </>
                          ) : null}
                        </div>
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>App ID</b>
                            <small>Sent with every API request.</small>
                          </span>
                          <span className="dv-inl">
                            <code className="dv-key">{s.dev?.st?.appId}</code>
                            <button
                              type="button"
                              className="dv-icb"
                              aria-label="Copy app ID"
                              onClick={s.dev?.st?.copyId}
                            >
                              <svg
                                width="15"
                                height="15"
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
                                <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                              </svg>
                            </button>
                          </span>
                        </div>
                      </div>
                    </section>
                    <section className="dv-card">
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Going Live
                          <button
                            type="button"
                            className="ib"
                            aria-label="Live keys, real funds and real venues unlock once your business is verified."
                            data-tip="Live keys, real funds and real venues unlock once your business is verified."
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
                        <em className="dv-st active">Verified</em>
                      </div>
                      <div className="dv-rows">
                        {(s.dev?.st?.kyb || []).map((t, m) => (
                          <Fragment key={m}>
                            <div className="dv-row">
                              <span className="dv-row-l">
                                <b>{t?.k}</b>
                              </span>
                              <span className="dv-val dv-val-r">{t?.v}</span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </section>
                    <section className={s.dev?.st?.ae?.cls}>
                      <div className="dv-ch">
                        <h2 className="h-i">
                          Treasury Approvals
                          <button
                            type="button"
                            className="ib"
                            aria-label="Withdrawals, sweeps and rebalances at or above the threshold need a second person to approve."
                            data-tip="Withdrawals, sweeps and rebalances at or above the threshold need a second person to approve."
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
                        <div className="dv-ech">
                          {s.dev?.st?.ae?.view ? (
                            <>
                              <button
                                type="button"
                                className="btn sm dv-editb"
                                disabled={!!s.dev?.st?.ae?.dis}
                                onClick={s.dev?.st?.ae?.edit}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                  style={{
                                    fill: 'none',
                                    stroke: 'currentColor',
                                  }}
                                >
                                  <path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3zM13.5 7.5l3 3" />
                                </svg>
                                Edit
                              </button>
                            </>
                          ) : null}
                          {s.dev?.st?.ae?.on ? (
                            <>
                              <span className="dv-editing">Editing</span>
                              <button type="button" className="btn sm" onClick={s.dev?.st?.ae?.cancel}>
                                Cancel
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary sm"
                                disabled={!!s.dev?.st?.ae?.saveDis}
                                onClick={s.dev?.st?.ae?.save}
                              >
                                Save
                              </button>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div className="dv-rows">
                        <div className="dv-row">
                          <span className="dv-row-l">
                            <b>Two approvers from (USD)</b>
                          </span>
                          {s.dev?.st?.ae?.view ? (
                            <>
                              <b className="num dv-val">{s.dev?.st?.thrTxt}</b>
                            </>
                          ) : null}
                          {s.dev?.st?.ae?.on ? (
                            <>
                              <input
                                className="dv-in num"
                                type="text"
                                inputMode="numeric"
                                aria-label="Approval threshold"
                                value={s.dev?.st?.thrD ?? ''}
                                onChange={s.dev?.st?.onThrD}
                              />
                            </>
                          ) : null}
                        </div>
                        {(s.dev?.st?.rolesE || []).map((t, m) => {
                          return (
                            <Fragment key={m}>
                              <div className="dv-row">
                                <span className="dv-row-l">
                                  <b>{t?.label}</b>
                                </span>
                                {s.dev?.st?.ae?.view ? (
                                  <>
                                    <span className={t?.txtCls}>{t?.txt}</span>
                                  </>
                                ) : null}
                                {s.dev?.st?.ae?.on ? (
                                  <>
                                    <button
                                      type="button"
                                      className={t?.sw?.cls}
                                      role="switch"
                                      aria-checked={t?.sw?.str}
                                      aria-label={`${t?.label ?? ''} can approve`}
                                      disabled={!!(t != null && t.fixed)}
                                      onClick={t?.toggle}
                                    >
                                      <i />
                                    </button>
                                  </>
                                ) : null}
                              </div>
                            </Fragment>
                          )
                        })}
                      </div>
                    </section>
                    <section className="dv-card dv-dz">
                      <div className="dv-row">
                        <span className="dv-row-l">
                          <b>Delete this app</b>
                          <small>Removes the app, its keys and its webhooks. Only the owner can do this.</small>
                        </span>
                        <button type="button" className="btn dv-danger" onClick={s.dev?.st?.del}>
                          Delete app
                        </button>
                      </div>
                    </section>
                  </>
                ) : null}
              </div>
            </div>
            {s.dev?.sheetOpen ? (
              <>
                <button type="button" className="dv-scrim" aria-label="Close" onClick={s.dev?.close} />
                <div className="dv-sheet" role="dialog" aria-modal="true" aria-label={s.dev?.title}>
                  <span className="grab" aria-hidden="true" />
                  {s.dev?.shKey ? (
                    <>
                      <div className="dv-sh-h">
                        <h2>Create Restricted Key</h2>
                        <button
                          type="button"
                          className="btn btn-icon sm dv-x"
                          aria-label="Close"
                          onClick={s.dev?.close}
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="dv-sh-b">
                        <label className="dv-field">
                          <span>Name</span>
                          <input
                            className="dv-in wide"
                            type="text"
                            placeholder="Order router"
                            value={s.dev?.kf?.name ?? ''}
                            onChange={s.dev?.kf?.onName}
                          />
                        </label>
                        <div className="dv-field">
                          <span className="h-i">
                            Permissions
                            <button
                              type="button"
                              className="ib"
                              aria-label="Give each key only what its service needs. Withdraw moves treasury funds and also needs an approver above your threshold."
                              data-tip="Give each key only what its service needs. Withdraw moves treasury funds and also needs an approver above your threshold."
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
                          </span>
                          <div className="dv-perms">
                            {(s.dev?.kf?.res || []).map((t, m) => (
                              <Fragment key={m}>
                                <div className="dv-perm-r">
                                  <b>{t?.label}</b>
                                  <div className="dv-seg sm" role="group" aria-label={`Access to ${t?.label ?? ''}`}>
                                    {(t?.opts || []).map((M, ke) => (
                                      <Fragment key={ke}>
                                        <button
                                          type="button"
                                          className={M?.cls}
                                          aria-pressed={M?.pressed}
                                          onClick={M?.pick}
                                        >
                                          {M?.label}
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                  {t != null && t.warn ? (
                                    <>
                                      <span className="dv-warn" aria-label="Can move funds" title="Can move funds">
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
                                          <path d="M12 4 2.5 20h19zM12 10v4M12 17h.01" />
                                        </svg>
                                      </span>
                                    </>
                                  ) : null}
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <label className="dv-field">
                          <span className="h-i">
                            Allowed IPs
                            <button
                              type="button"
                              className="ib"
                              aria-label="Comma-separated addresses or ranges. Leave empty to allow any IP."
                              data-tip="Comma-separated addresses or ranges. Leave empty to allow any IP."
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
                          </span>
                          <input
                            className="dv-in wide"
                            type="text"
                            placeholder="34.120.8.0/24"
                            value={s.dev?.kf?.ips ?? ''}
                            onChange={s.dev?.kf?.onIps}
                          />
                        </label>
                        <div className="dv-field">
                          <span>Expires</span>
                          <div className="dd dv-dd dv-dd-w">
                            <button
                              type="button"
                              className={s.dev?.kf?.exp?.btnCls}
                              aria-haspopup="listbox"
                              aria-expanded={s.dev?.kf?.exp?.openStr}
                              aria-label={s.dev?.kf?.exp?.label}
                              onClick={s.dev?.kf?.exp?.toggle}
                            >
                              <span>{s.dev?.kf?.exp?.cur}</span>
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
                            {s.dev?.kf?.exp?.open ? (
                              <>
                                <button
                                  type="button"
                                  className="dd-scrim"
                                  aria-label="Close"
                                  onClick={s.dev?.kf?.exp?.close}
                                />
                                <div className="dd-menu dv-menu" role="listbox" aria-label={s.dev?.kf?.exp?.label}>
                                  {(s.dev?.kf?.exp?.opts || []).map((t, m) => (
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
                        </div>
                      </div>
                      <div className="dv-sh-f">
                        <button type="button" className="btn" onClick={s.dev?.close}>
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={!!s.dev?.kf?.ctaDis}
                          onClick={s.dev?.kf?.submit}
                        >
                          Create key
                        </button>
                      </div>
                    </>
                  ) : null}
                  {s.dev?.shKeyShow ? (
                    <>
                      <div className="dv-sh-h">
                        <h2>{s.dev?.ks?.name}</h2>
                        <button
                          type="button"
                          className="btn btn-icon sm dv-x"
                          aria-label="Close"
                          onClick={s.dev?.close}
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="dv-sh-b">
                        <div className="dv-once">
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
                            <path d="M12 4 2.5 20h19zM12 10v4M12 17h.01" />
                          </svg>
                          <span>Copy this key now. You will not see it again.</span>
                        </div>
                        <div className="dv-sec big">
                          <code>{s.dev?.ks?.full}</code>
                          <button type="button" className="dv-icb" aria-label="Copy key" onClick={s.dev?.ks?.copy}>
                            <svg
                              width="15"
                              height="15"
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
                              <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="dv-sh-f">
                        <button type="button" className="btn btn-primary" onClick={s.dev?.close}>
                          Done
                        </button>
                      </div>
                    </>
                  ) : null}
                  {s.dev?.shHook ? (
                    <>
                      <div className="dv-sh-h">
                        <h2>Add Endpoint</h2>
                        <button
                          type="button"
                          className="btn btn-icon sm dv-x"
                          aria-label="Close"
                          onClick={s.dev?.close}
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="dv-sh-b">
                        <label className="dv-field">
                          <span>Endpoint URL</span>
                          <input
                            className="dv-in wide"
                            type="text"
                            placeholder="https://api.yourapp.com/hooks"
                            value={s.dev?.hf?.url ?? ''}
                            onChange={s.dev?.hf?.onUrl}
                          />
                        </label>
                        {s.dev?.hf?.hasErr ? (
                          <>
                            <p className="dv-err" role="alert">
                              {s.dev?.hf?.err}
                            </p>
                          </>
                        ) : null}
                        <div className="dv-field">
                          <span className="dv-fh">
                            Events
                            <small className="num">{s.dev?.hf?.nEv}</small>
                            <button type="button" className="dv-link" onClick={s.dev?.hf?.all}>
                              Select all
                            </button>
                          </span>
                          <div className="dv-evg">
                            {(s.dev?.hf?.groups || []).map((t, m) => (
                              <Fragment key={m}>
                                <div className="dv-evs">
                                  <b>{t?.title}</b>
                                  <div className="dv-chips">
                                    {(t?.evs || []).map((M, ke) => (
                                      <Fragment key={ke}>
                                        <button
                                          type="button"
                                          className={M?.cls}
                                          aria-pressed={M?.pressed}
                                          onClick={M?.pick}
                                        >
                                          <code>{M?.e}</code>
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="dv-sh-f">
                        <button type="button" className="btn" onClick={s.dev?.close}>
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={!!s.dev?.hf?.ctaDis}
                          onClick={s.dev?.hf?.submit}
                        >
                          Add endpoint
                        </button>
                      </div>
                    </>
                  ) : null}
                  {s.dev?.shInvite ? (
                    <>
                      <div className="dv-sh-h">
                        <h2>Invite Member</h2>
                        <button
                          type="button"
                          className="btn btn-icon sm dv-x"
                          aria-label="Close"
                          onClick={s.dev?.close}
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="dv-sh-b">
                        <label className="dv-field">
                          <span>Email</span>
                          <input
                            className="dv-in wide"
                            type="email"
                            placeholder="name@company.com"
                            value={s.dev?.inv?.email ?? ''}
                            onChange={s.dev?.inv?.onEmail}
                          />
                        </label>
                        {s.dev?.inv?.hasErr ? (
                          <>
                            <p className="dv-err" role="alert">
                              {s.dev?.inv?.err}
                            </p>
                          </>
                        ) : null}
                        <div className="dv-field">
                          <span className="h-i">
                            Role
                            <button
                              type="button"
                              className="ib"
                              aria-label="See Roles on the Team page for what each one can do."
                              data-tip="See Roles on the Team page for what each one can do."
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
                          </span>
                          <div className="dv-seg wrap" role="group" aria-label="Role">
                            {(s.dev?.inv?.roles || []).map((t, m) => (
                              <Fragment key={m}>
                                <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                  {t?.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="dv-sh-f">
                        <button type="button" className="btn" onClick={s.dev?.close}>
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={!!s.dev?.inv?.ctaDis}
                          onClick={s.dev?.inv?.submit}
                        >
                          Send invite
                        </button>
                      </div>
                    </>
                  ) : null}
                  {s.dev?.shUser ? (
                    <>
                      <div className="dv-sh-h">
                        <div className="dv-uh">
                          <img className="dv-av lg" src={s.dev?.uSheet?.av} alt="" />
                          <span>
                            <h2>{s.dev?.uSheet?.handle}</h2>
                            <button type="button" className="dv-idb" onClick={s.dev?.uSheet?.copyId}>
                              {s.dev?.uSheet?.id}
                              <svg
                                width="15"
                                height="15"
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
                                <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
                              </svg>
                            </button>
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-icon sm dv-x"
                          aria-label="Close"
                          onClick={s.dev?.close}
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="dv-sh-b">
                        <div>
                          <em className={s.dev?.uSheet?.stCls}>{s.dev?.uSheet?.st}</em>
                        </div>
                        <dl className="dv-facts num">
                          {(s.dev?.uSheet?.facts || []).map((t, m) => (
                            <Fragment key={m}>
                              <div>
                                <dt>{t?.k}</dt>
                                <dd>
                                  {t != null && t.hasFlag ? (
                                    <>
                                      <img className="dv-flag" src={t?.flag} alt="" />
                                    </>
                                  ) : null}
                                  {t?.v}
                                </dd>
                              </div>
                            </Fragment>
                          ))}
                        </dl>
                        <div className="dv-field">
                          <span>KYC tier</span>
                          <div className="dv-seg" role="group" aria-label="KYC tier">
                            {(s.dev?.uSheet?.tiers || []).map((t, m) => (
                              <Fragment key={m}>
                                <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                  {t?.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                          <small className="dv-hint">{s.dev?.uSheet?.tierNote}</small>
                        </div>
                        <div className="dv-field">
                          <span>Recent activity</span>
                          <ul className="dv-acts-l">
                            {(s.dev?.uSheet?.acts || []).map((t, m) => (
                              <Fragment key={m}>
                                <li>
                                  <span>{t?.what}</span>
                                  <b className="num">{t?.amt}</b>
                                  <small>{t?.when}</small>
                                </li>
                              </Fragment>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="dv-sh-f">
                        <button type="button" className={s.dev?.uSheet?.freezeCls} onClick={s.dev?.uSheet?.freeze}>
                          {s.dev?.uSheet?.freezeLbl}
                        </button>
                        <button type="button" className="btn btn-primary" onClick={s.dev?.close}>
                          Done
                        </button>
                      </div>
                    </>
                  ) : null}
                  {s.dev?.shWd ? (
                    <>
                      <div className="dv-sh-h">
                        <h2>Request Withdrawal</h2>
                        <button
                          type="button"
                          className="btn btn-icon sm dv-x"
                          aria-label="Close"
                          onClick={s.dev?.close}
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="dv-sh-b">
                        <label className="dv-field">
                          <span>Amount (USD)</span>
                          <input
                            className="dv-in wide num"
                            type="text"
                            inputMode="decimal"
                            placeholder="0.00"
                            value={s.dev?.wd?.amt ?? ''}
                            onChange={s.dev?.wd?.onAmt}
                          />
                        </label>
                        {s.dev?.wd?.hasErr ? (
                          <>
                            <p className="dv-err" role="alert">
                              {s.dev?.wd?.err}
                            </p>
                          </>
                        ) : null}
                        <div className="dv-field">
                          <span>From network</span>
                          <div className="dv-seg wrap" role="group" aria-label="Network">
                            {(s.dev?.wd?.nets || []).map((t, m) => (
                              <Fragment key={m}>
                                <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                  {t?.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <div className="dv-field">
                          <span className="h-i">
                            To
                            <button
                              type="button"
                              className="ib"
                              aria-label="Only saved treasury addresses. Add more in Settings."
                              data-tip="Only saved treasury addresses. Add more in Settings."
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
                          </span>
                          <div className="dv-opts">
                            {(s.dev?.wd?.dests || []).map((t, m) => (
                              <Fragment key={m}>
                                <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                  <b>{t?.label}</b>
                                  <small>{t?.addr}</small>
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        {s.dev?.wd?.need ? (
                          <>
                            <div className="dv-note">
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
                                <path d="M12 4 2.5 20h19zM12 10v4M12 17h.01" />
                              </svg>
                              <span>This needs a second approver before it moves.</span>
                            </div>
                          </>
                        ) : null}
                      </div>
                      <div className="dv-sh-f">
                        <button type="button" className="btn" onClick={s.dev?.close}>
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={!!s.dev?.wd?.ctaDis}
                          onClick={s.dev?.wd?.submit}
                        >
                          {s.dev?.wd?.cta}
                        </button>
                      </div>
                    </>
                  ) : null}
                  {s.dev?.shAgent ? (
                    <>
                      <div className="dv-sh-h">
                        <h2>Create Agent</h2>
                        <button
                          type="button"
                          className="btn btn-icon sm dv-x"
                          aria-label="Close"
                          onClick={s.dev?.close}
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="dv-sh-b">
                        <label className="dv-field">
                          <span>Name</span>
                          <input
                            className="dv-in wide"
                            type="text"
                            placeholder="Treasury rebalancer"
                            value={s.dev?.af?.name ?? ''}
                            onChange={s.dev?.af?.onName}
                            autoFocus={!0}
                          />
                        </label>
                        <div className="dv-field">
                          <span>Purpose</span>
                          <div className="au-chips" role="radiogroup" aria-label="Purpose">
                            {(s.dev?.af?.purposes || []).map((t, m) => (
                              <Fragment key={m}>
                                <button
                                  type="button"
                                  role="radio"
                                  className={t?.cls}
                                  aria-checked={t?.on}
                                  onClick={t?.pick}
                                >
                                  {t?.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <div className="dv-field">
                          <span className="h-i">
                            Sponsor
                            <button
                              type="button"
                              className="ib"
                              aria-label="The person who answers for this agent. They get its alerts and cannot approve its requests."
                              data-tip="The person who answers for this agent. They get its alerts and cannot approve its requests."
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
                          </span>
                          <div className="dd dv-dd ">
                            <button
                              type="button"
                              className={s.dev?.af?.sponsorDD?.btnCls}
                              aria-haspopup="listbox"
                              aria-expanded={s.dev?.af?.sponsorDD?.openStr}
                              aria-label={s.dev?.af?.sponsorDD?.label}
                              onClick={s.dev?.af?.sponsorDD?.toggle}
                            >
                              <span>{s.dev?.af?.sponsorDD?.cur}</span>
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
                            {s.dev?.af?.sponsorDD?.open ? (
                              <>
                                <button
                                  type="button"
                                  className="dd-scrim"
                                  aria-label="Close"
                                  onClick={s.dev?.af?.sponsorDD?.close}
                                />
                                <div
                                  className="dd-menu dv-menu"
                                  role="listbox"
                                  aria-label={s.dev?.af?.sponsorDD?.label}
                                >
                                  {(s.dev?.af?.sponsorDD?.opts || []).map((t, m) => (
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
                        </div>
                        <div className="dv-field">
                          <span className="h-i">
                            Access
                            <button
                              type="button"
                              className="ib"
                              aria-label="API gives the agent keys for REST and WebSocket. MCP lets Claude, Cursor or your own agent connect to the MCP server."
                              data-tip="API gives the agent keys for REST and WebSocket. MCP lets Claude, Cursor or your own agent connect to the MCP server."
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
                          </span>
                          <div className="dv-seg" role="group" aria-label="Access">
                            {(s.dev?.af?.access || []).map((t, m) => (
                              <Fragment key={m}>
                                <button type="button" className={t?.cls} aria-pressed={t?.pressed} onClick={t?.pick}>
                                  {t?.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <div className="dv-field">
                          <span className="h-i">
                            Allowance
                            <button
                              type="button"
                              className="ib"
                              aria-label="The most it can do. Anything over a limit waits for approval. Leave leverage at 0 for agents that do not trade."
                              data-tip="The most it can do. Anything over a limit waits for approval. Leave leverage at 0 for agents that do not trade."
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
                          </span>
                          <div className="dv-perms">
                            {(s.dev?.af?.limits || []).map((t, m) => (
                              <Fragment key={m}>
                                <label className="dv-perm-r dv-lim-r">
                                  <b>{t?.label}</b>
                                  <input
                                    className="dv-in"
                                    type="text"
                                    inputMode="decimal"
                                    aria-label={t?.label}
                                    value={t?.val ?? ''}
                                    onChange={t?.on}
                                  />
                                </label>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <div className="dv-field">
                          <span>Expires</span>
                          <div className="dd dv-dd ">
                            <button
                              type="button"
                              className={s.dev?.af?.expDD?.btnCls}
                              aria-haspopup="listbox"
                              aria-expanded={s.dev?.af?.expDD?.openStr}
                              aria-label={s.dev?.af?.expDD?.label}
                              onClick={s.dev?.af?.expDD?.toggle}
                            >
                              <span>{s.dev?.af?.expDD?.cur}</span>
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
                            {s.dev?.af?.expDD?.open ? (
                              <>
                                <button
                                  type="button"
                                  className="dd-scrim"
                                  aria-label="Close"
                                  onClick={s.dev?.af?.expDD?.close}
                                />
                                <div className="dd-menu dv-menu" role="listbox" aria-label={s.dev?.af?.expDD?.label}>
                                  {(s.dev?.af?.expDD?.opts || []).map((t, m) => (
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
                        </div>
                      </div>
                      <div className="dv-sh-f">
                        <button type="button" className="btn" onClick={s.dev?.close}>
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={!!s.dev?.af?.ctaDis}
                          onClick={s.dev?.af?.submit}
                        >
                          Create agent
                        </button>
                      </div>
                    </>
                  ) : null}
                  {s.dev?.shConfirm ? (
                    <>
                      <div className="dv-sh-h">
                        <h2>{s.dev?.cf?.title}</h2>
                        <button
                          type="button"
                          className="btn btn-icon sm dv-x"
                          aria-label="Close"
                          onClick={s.dev?.close}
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
                            <path d="M6 6l12 12M18 6 6 18" />
                          </svg>
                        </button>
                      </div>
                      <div className="dv-sh-b">
                        <p className="dv-cf-b">{s.dev?.cf?.body}</p>
                        {s.dev?.cf?.needType ? (
                          <>
                            <label className="dv-field">
                              <span>{s.dev?.cf?.typeHint}</span>
                              <input
                                className="dv-in wide"
                                type="text"
                                autoComplete="off"
                                value={s.dev?.cf?.typed ?? ''}
                                onChange={s.dev?.cf?.onTyped}
                              />
                            </label>
                          </>
                        ) : null}
                      </div>
                      <div className="dv-sh-f">
                        <button type="button" className="btn" onClick={s.dev?.close}>
                          Cancel
                        </button>
                        <button
                          type="button"
                          className={s.dev?.cf?.ctaCls}
                          disabled={!!s.dev?.cf?.ctaDis}
                          onClick={s.dev?.cf?.go}
                        >
                          {s.dev?.cf?.cta}
                        </button>
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
          </div>
        </>
      ) : null}
    </section>
  )
}
