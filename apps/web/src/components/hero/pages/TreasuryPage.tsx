import { fixedIconSize } from '../../../lib/iconSizing'
import { AVATARS } from '../../../content/avatars'
import { NETWORK_HOLDINGS, TREASURY_SUMMARY, type ApprovalDecision, type TreasuryMove } from '../../../content/dashboard'
import { NETWORK_SPRITES } from '../../../content/sprites'
import { Sprite } from '../../common/Sprite'
import { DashboardIcon } from '../DashboardIcon'
import { ApprovalActions, CardHeader, KpiCard, PageActionButton, PageHeader, PrimaryWithSecondary, TableRow } from './DashboardBuildingBlocks'

const APPROVAL_COLUMNS = '1.3fr .8fr 1.1fr .9fr 200px'
const NETWORK_COLUMNS = '1.2fr 1fr 1fr .8fr'

// TreasuryPageProps are the moves waiting for approval and the handler that decides one.
interface TreasuryPageProps {
  moves: TreasuryMove[]
  onDecide: (moveIndex: number, decision: Exclude<ApprovalDecision, ''>) => void
}

// TreasuryPage mirrors the console's Treasury: totals, moves waiting for approval and balances by network.
export function TreasuryPage({ moves, onDecide }: TreasuryPageProps) {
  return (
    <>
      <PageHeader title="Treasury">
        <PageActionButton label="Request withdrawal" isPrimary />
      </PageHeader>
      <div className="kpis">
        {TREASURY_SUMMARY.map((summary) => (
          <KpiCard key={summary.label} label={summary.label} value={summary.value} />
        ))}
      </div>
      <div className="card">
        <CardHeader title="Waiting for Approval" />
        {moves.map((move, index) => (
          <TableRow key={move.type} columns={APPROVAL_COLUMNS} minHeight={60}>
            <PrimaryWithSecondary primary={move.type} secondary={move.destination} />
            <span className="num">
              <b>{move.amount}</b>
              <small>USD</small>
            </span>
            <span className="idn">
              {move.isAgent ? (
                <span className="av agent">
                  <DashboardIcon name="agents" />
                </span>
              ) : (
                <img className="av" src={AVATARS[4]} alt="" />
              )}
              <PrimaryWithSecondary primary={move.requestedBy} secondary={move.requestedAgo} />
            </span>
            <span className="pend">{move.approvals}</span>
            <ApprovalActions decision={move.decision} onDecide={(decision) => onDecide(index, decision)} />
          </TableRow>
        ))}
      </div>
      <div className="card">
        <CardHeader title="Balances by Network" />
        <TableRow columns={NETWORK_COLUMNS} isHeader>
          <span>Network</span>
          <span>Balance (USD)</span>
          <span>Share (%)</span>
          <span>Last Movement</span>
        </TableRow>
        {NETWORK_HOLDINGS.map((holding) => (
          <TableRow key={holding.network} columns={NETWORK_COLUMNS}>
            <span className="idn">
              <Sprite id={NETWORK_SPRITES[holding.network]} style={fixedIconSize(24)} />
              <PrimaryWithSecondary primary={holding.network} secondary="USDC" />
            </span>
            <span className="num">{holding.balance}</span>
            <span className="uw num">
              <i>
                <b style={{ width: `${holding.sharePercent}%` }} />
              </i>
              {holding.sharePercent.toFixed(1)}
            </span>
            <span className="pend">{holding.lastMovement}</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
