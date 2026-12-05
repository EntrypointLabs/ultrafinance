// DesktopOnlyNotice fills the screen with a note that the console needs a desktop browser.
export function DesktopOnlyNotice() {
  return (
    <main className="desk-only" aria-labelledby="desk-only-title">
      <div className="dv-brand desk-only-brand">
        <svg className="bmark" viewBox="0 0 100 100" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M46 46L0 0H66V20ZM54 46L100 0V66H80ZM54 54L100 100H34V80ZM46 54L0 100V34H20Z"
          />
        </svg>
        <b>UltraFinance Platform</b>
      </div>
      <h1 id="desk-only-title">UltraFinance Platform works on desktop</h1>
      <p>Open platform.ultrafinance.xyz on a computer to sign in and manage your app.</p>
    </main>
  )
}
