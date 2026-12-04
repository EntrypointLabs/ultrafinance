import { InfoTip, SnapshotButton } from './CopyIcons'
import type { LeaderPositionRow, TraderDetailModel } from './traderDetailModel'
import type { CopyActions } from './useCopyActions'

const columnHeadings = [
  'Market',
  'Venue',
  'Their Size (USD)',
  'Their PnL (USDC)',
  'Your Size (USD)',
  'Scale (x)',
  'Entry (USD)',
  'Mark (USD)',
  'Your PnL (USDC)',
  'Copy Status',
]

function LeaderPositionTableRow({ position }: { position: LeaderPositionRow }) {
  return (
    <div className="cp-pr" role="row">
      <span className="cp-mk" role="cell">
        <img className="logo xs" src={position.logo} alt="" />
        <span className="cp-mkt">
          <b>
            {position.symbol}
            <em className={'cp-side ' + position.sideClass}>{position.side}</em>
            <em className="cp-lev">{position.leverage}</em>
          </b>
          <small>{position.openedAgo}</small>
        </span>
      </span>
      <span className="cp-vn" role="cell" data-l="Venue">
        <img className="logo xxs" src={position.venue.logo} alt="" />
        {position.venue.name}
      </span>
      <span role="cell" data-l="Their Size (USD)">
        {position.leaderSize}
      </span>
      <span role="cell" data-l="Their PnL (USDC)" className={position.leaderPnlClass}>
        {position.leaderPnl}
      </span>
      <span role="cell" data-l="Your Size (USD)">
        {position.yourSize}
      </span>
      <span role="cell" data-l="Scale (x)">
        {position.scale}
      </span>
      <span role="cell" data-l="Entry (USD)">
        {position.entry}
      </span>
      <span role="cell" data-l="Mark (USD)">
        {position.mark}
      </span>
      <span role="cell" data-l="Your PnL (USDC)" className={position.yourPnlClass}>
        {position.yourPnl}
      </span>
      <span role="cell" data-l="Copy Status">
        <em className={position.statusClass}>{position.status}</em>
      </span>
    </div>
  )
}

export function OpenPositionsCard({ detail, actions }: { detail: TraderDetailModel; actions: CopyActions }) {
  return (
    <section className="mw-card snap-card cp-pos" data-snap="copy-positions">
      <div className="mw-card-h">
        <div>
          <h2 className="h-i">
            What They Are Trading
            <InfoTip text="Your Size and Your PnL show what you would hold under the settings on the right. Skipped and capped rows explain why a trade differs from the leader." />
          </h2>
        </div>
        <div className="cp-hr">
          <span className="cp-sub num">{detail.positionCountText}</span>
          <SnapshotButton onSave={actions.saveSnapshot} />
        </div>
      </div>
      <div className="cp-pt num" role="table" aria-label="Open positions">
        <div className="cp-pr cp-ph" role="row">
          {columnHeadings.map((heading) => (
            <span key={heading} role="columnheader">
              {heading}
            </span>
          ))}
        </div>
        {detail.leaderPositions.map((position) => (
          <LeaderPositionTableRow key={position.key} position={position} />
        ))}
      </div>
    </section>
  )
}
