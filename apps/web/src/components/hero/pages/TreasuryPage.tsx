import { fixedIconSize } from '../../../lib/iconSizing'
import { AVATARS } from '../../../content/avatars'
import {
  NETWORK_HOLDINGS,
  RECENT_TREASURY_ACTIVITY,
  TREASURY_SUMMARY,
  type ApprovalDecision,
  type TreasuryMove,
} from '../../../content/dashboard'
import { NETWORK_SPRITES } from '../../../content/sprites'
import { Sprite } from '../../common/Sprite'
import { ApprovalActions, KpiCard, PageActionButton, PageHeader, PrimaryWithSecondary, TableRow } from './DashboardBuildingBlocks'

const APPROVAL_COLUMNS = '1.3fr .8fr 1.2fr .9fr auto'
const NETWORK_COLUMNS = '1.3fr 1fr 1.4fr .8fr'
const ACTIVITY_COLUMNS = '1fr 1fr 1fr .8fr 1fr'

// Agents have no avatar, so their slot shows the browser's empty-image frame; an empty data URL draws it without a network request.
const EMPTY_AVATAR_SRC = 'data:,'

const REQUESTERS = [
  { avatar: AVATARS[4], requestedAgo: '3h ago' },
  { avatar: EMPTY_AVATAR_SRC, requestedAgo: 'Agent, 38m ago' },
]

interface TreasuryPageProps {
  moves: TreasuryMove[]
  onDecide: (moveIndex: number, decision: Exclude<ApprovalDecision, ''>) => void
}

export function TreasuryPage({ moves, onDecide }: TreasuryPageProps) {
  return (
    <>
      <PageHeader title="Treasury">
        <PageActionButton label="↑ Request withdrawal" isPrimary />
      </PageHeader>
      <div className="kpis">
        {TREASURY_SUMMARY.map((summary) => (
          <KpiCard key={summary.label} label={summary.label} value={summary.value} />
        ))}
      </div>
      <div className="card">
        <div className="ch">Waiting for Approval</div>
        {moves.map((move, index) => (
          <TableRow key={move.type} columns={APPROVAL_COLUMNS} minHeight={56}>
            <PrimaryWithSecondary primary={move.type} secondary={move.destination} />
            <span className="num">
              <b>{move.amount}</b>
              <small>USD</small>
            </span>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <img className="av" src={REQUESTERS[index].avatar} alt="" />
              <PrimaryWithSecondary primary={move.requestedBy} secondary={REQUESTERS[index].requestedAgo} />
            </span>
            <span className="pend">{move.approvals}</span>
            <ApprovalActions decision={move.decision} gap={8} onDecide={(decision) => onDecide(index, decision)} />
          </TableRow>
        ))}
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <div className="ch">Balances by Network</div>
        <TableRow columns={NETWORK_COLUMNS} isHeader>
          <span>Network</span>
          <span>Balance (USD)</span>
          <span>Share (%)</span>
          <span>Last Movement</span>
        </TableRow>
        {NETWORK_HOLDINGS.map((holding) => (
          <TableRow key={holding.network} columns={NETWORK_COLUMNS} minHeight={52}>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <Sprite id={NETWORK_SPRITES[holding.network]} style={fixedIconSize(24)} />
              <PrimaryWithSecondary primary={holding.network} secondary="USDC" />
            </span>
            <span className="num">{holding.balance}</span>
            <span className="uw">
              <i style={{ maxWidth: 110 }}>
                <b style={{ width: `${holding.sharePercent}%` }} />
              </i>
              {holding.sharePercent.toFixed(1)}
            </span>
            <span className="pend">{holding.lastMovement}</span>
          </TableRow>
        ))}
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <div className="ch">Recent Activity</div>
        <TableRow columns={ACTIVITY_COLUMNS} isHeader>
          <span>Type</span>
          <span>Amount (USD)</span>
          <span>Network</span>
          <span>Status</span>
          <span>Time</span>
        </TableRow>
        {RECENT_TREASURY_ACTIVITY.map((activity) => (
          <TableRow key={activity.time} columns={ACTIVITY_COLUMNS}>
            <span>
              <b>{activity.type}</b>
            </span>
            <span className="num">{activity.amount}</span>
            <span>{activity.network}</span>
            <span className="ok">Completed</span>
            <span className="pend">{activity.time}</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
