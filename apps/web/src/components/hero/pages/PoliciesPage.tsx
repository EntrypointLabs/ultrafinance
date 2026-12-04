import { KYC_TIER_POLICIES, LEVERAGE_CAPS } from '../../../content/dashboard'
import { PageActionButton, PageHeader, TableRow } from './DashboardBuildingBlocks'

const TIER_COLUMNS = '.6fr 1.6fr .4fr .4fr 1fr .8fr'

export function PoliciesPage() {
  return (
    <>
      <PageHeader title="Policies">
        <PageActionButton label="Edit" />
      </PageHeader>
      <div className="card">
        <div className="ch">Access by KYC Tier</div>
        <TableRow columns={TIER_COLUMNS} isHeader>
          <span>Tier</span>
          <span>Requirement</span>
          <span>Spot</span>
          <span>Perps</span>
          <span>Daily withdrawal (USD)</span>
          <span>Max leverage (x)</span>
        </TableRow>
        {KYC_TIER_POLICIES.map((policy) => (
          <TableRow key={policy.tier} columns={TIER_COLUMNS}>
            <span>
              <b>{policy.tier}</b>
            </span>
            <span>{policy.requirement}</span>
            <span>{policy.spot}</span>
            <span>{policy.perps}</span>
            <span className="num">{policy.dailyWithdrawal}</span>
            <span>{policy.maxLeverage}</span>
          </TableRow>
        ))}
      </div>
      <div className="card" style={{ marginTop: 10 }}>
        <div className="ch">Leverage Caps</div>
        <TableRow columns="repeat(5,1fr)" minHeight={56}>
          {LEVERAGE_CAPS.map((cap) => (
            <span key={cap.assetClass}>
              <small>{cap.assetClass} (x)</small>
              <b style={{ fontSize: 16 }}>{cap.cap}</b>
            </span>
          ))}
        </TableRow>
      </div>
    </>
  )
}
