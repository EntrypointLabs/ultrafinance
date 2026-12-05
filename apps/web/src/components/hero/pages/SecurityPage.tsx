import { ACCOUNT_SECURITY, SIGN_IN_RULES } from '../../../content/dashboard'
import { CardHeader, PageActionButton, PageHeader, Switch } from './DashboardBuildingBlocks'

// SecurityPage mirrors the console's Security: your sign-in methods and the team's sign-in rules.
export function SecurityPage() {
  return (
    <>
      <PageHeader title="Security" />
      <div className="card">
        <CardHeader title="Your Account" />
        {ACCOUNT_SECURITY.map((item) => (
          <div className="row" key={item.label}>
            <span>
              <b>{item.label}</b>
              <small>{item.note}</small>
            </span>
            {item.action ? <PageActionButton label={item.action} /> : <span className="ok">{item.status}</span>}
          </div>
        ))}
      </div>
      <div className="card">
        <CardHeader title="Sign-In Rules">
          <PageActionButton label="Edit" />
        </CardHeader>
        {SIGN_IN_RULES.map((rule) => (
          <div className="row" key={rule}>
            <b>{rule}</b>
            <Switch isOn label={rule} />
          </div>
        ))}
      </div>
      <div className="card">
        <CardHeader title="Single Sign-On">
          <span className="ph-a">
            <PageActionButton label="Test connection" />
            <PageActionButton label="Edit" />
          </span>
        </CardHeader>
      </div>
    </>
  )
}
