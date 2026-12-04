import type { CopyActions } from './useCopyActions'

const tipAmounts = [5, 10, 25]

/** Scrim plus the tip amount menu; `ariaLabel` names the menu where its trigger has no visible text. */
export function TipMenu({
  traderId,
  className,
  ariaLabel,
  actions,
}: {
  traderId: string
  className: string
  ariaLabel?: string
  actions: CopyActions
}) {
  return (
    <>
      <button type="button" className="dd-scrim" aria-label="Close" onClick={actions.closeTipMenu} />
      <div className={className} role="menu" aria-label={ariaLabel}>
        <div className="cp-tipt">Tip Amount (USDC)</div>
        {tipAmounts.map((amount) => (
          <button
            key={amount}
            type="button"
            role="menuitem"
            className="dd-opt num"
            onClick={() => actions.tipTrader(traderId, amount)}
          >
            {String(amount)}
          </button>
        ))}
      </div>
    </>
  )
}
