import { GOING_LIVE, ORGANIZATION } from '../../../content/dashboard'
import { CardHeader, PageActionButton, PageHeader } from './DashboardBuildingBlocks'

// SettingsPage mirrors the console's Settings: app details, going live and treasury approvals.
export function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" />
      <div className="card">
        <CardHeader title="App" />
        <div className="row">
          <span>
            <b>Name</b>
            <small>Shown to your team and on receipts your users get.</small>
          </span>
          <span className="ph-a">
            {ORGANIZATION.name}
            <PageActionButton label="Edit" />
          </span>
        </div>
        <div className="row">
          <span>
            <b>App ID</b>
            <small>Sent with every API request.</small>
          </span>
          <code className="mono">app_7Ho2Lm9x</code>
        </div>
      </div>
      <div className="card">
        <CardHeader title="Going Live">
          <span className="ok">Verified</span>
        </CardHeader>
        {GOING_LIVE.map((item) => (
          <div className="row" key={item.label}>
            <b>{item.label}</b>
            <span className="pend">{item.value}</span>
          </div>
        ))}
      </div>
      <div className="card">
        <CardHeader title="Treasury Approvals">
          <PageActionButton label="Edit" />
        </CardHeader>
        <div className="row">
          <b>Two approvers from (USD)</b>
          <span className="num">25,000</span>
        </div>
      </div>
    </>
  )
}
