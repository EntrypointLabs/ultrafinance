import { KYC_TIER_POLICIES, LEVERAGE_CAPS } from '../../../content/dashboard'
import { CardHeader, PageActionButton, PageHeader, TableRow } from './DashboardBuildingBlocks'

const TIER_COLUMNS = '.6fr 1.5fr .4fr .4fr 1fr .8fr'

// PoliciesPage mirrors the console's Policies: access by KYC tier and leverage caps.
export function PoliciesPage() {
  return (
    <>
      <PageHeader title="Policies" />
      <div className="card">
        <CardHeader title="Access by KYC Tier">
          <PageActionButton label="Edit" />
        </CardHeader>
        <TableRow columns={TIER_COLUMNS} isHeader>
          <span>Tier</span>
          <span>Requirement</span>
          <span>Spot</span>
          <span>Perps</span>
          <span>Daily Withdrawal (USD)</span>
          <span>Max Leverage (x)</span>
        </TableRow>
        {KYC_TIER_POLICIES.map((policy) => (
          <TableRow key={policy.tier} columns={TIER_COLUMNS}>
            <span>
              <em className="tag">{policy.tier}</em>
            </span>
            <span>{policy.requirement}</span>
            <span>{policy.spot}</span>
            <span>{policy.perps}</span>
            <span className="num">{policy.dailyWithdrawal}</span>
            <span className="num">{policy.maxLeverage}</span>
          </TableRow>
        ))}
      </div>
      <div className="card">
        <CardHeader title="Leverage Caps">
          <PageActionButton label="Edit" />
        </CardHeader>
        <div className="caps">
          <span>
            <small>All markets (x)</small>
            <b className="num">50</b>
          </span>
          {LEVERAGE_CAPS.map((cap) => (
            <span key={cap.assetClass}>
              <small>{cap.assetClass}</small>
              <b className="num">{cap.cap}</b>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
