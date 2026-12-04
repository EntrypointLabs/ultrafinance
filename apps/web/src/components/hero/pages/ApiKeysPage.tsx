import type { Environment } from '../../../content/dashboard'
import { PageActionButton, PageHeader, PrimaryWithSecondary, TableRow } from './DashboardBuildingBlocks'

const RESTRICTED_KEY_COLUMNS = '1.1fr 1fr 1.5fr .8fr .8fr'

function restrictedKeysFor(environment: Environment) {
  return [
    { name: 'Order router', allowedIps: '34.120.8.0/24', key: `rk_${environment}_••3a7c`, permissions: 'Markets read, Orders write', createdBy: 'kai.trades', expires: 'Never' },
    { name: 'KYC worker', allowedIps: 'Any IP', key: `rk_${environment}_••91d4`, permissions: 'Users write, Webhooks read', createdBy: 'mira.ops', expires: 'Feb 14, 2027' },
    { name: 'Treasury reporting', allowedIps: '10.0.0.0/16', key: `rk_${environment}_••5e22`, permissions: 'Wallets read, Treasury read', createdBy: 'tundo.fin', expires: 'Jan 6, 2027' },
  ]
}

interface ApiKeysPageProps {
  environment: Environment
  isSecretKeyRevealed: boolean
  onToggleSecretKey: () => void
}

export function ApiKeysPage({ environment, isSecretKeyRevealed, onToggleSecretKey }: ApiKeysPageProps) {
  const secretKey = isSecretKeyRevealed ? `sk_${environment}_4eC39HqLyjWDarjtT1zdp7dc81b` : `sk_${environment}_••••••••••••c81b`
  return (
    <>
      <PageHeader title="API Keys">
        <PageActionButton label="Create restricted key" isPrimary />
      </PageHeader>
      <div className="card">
        <div className="ch">Standard Keys</div>
        <div className="kv">
          <span>Publishable key</span>
          <code>pk_{environment}_51HqLm22dWb1x8v</code>
        </div>
        <div className="kv">
          <span>Secret key</span>
          <code>{secretKey}</code>
          <button className="mini" type="button" onClick={onToggleSecretKey}>
            {isSecretKeyRevealed ? 'Hide' : 'Reveal'}
          </button>
          <PageActionButton label="Roll" />
        </div>
      </div>
      <div className="card" style={{ marginTop: 10 }}>
        <div className="ch">Restricted Keys</div>
        <TableRow columns={RESTRICTED_KEY_COLUMNS} isHeader>
          <span>Name</span>
          <span>Key</span>
          <span>Permissions</span>
          <span>Created by</span>
          <span>Expires</span>
        </TableRow>
        {restrictedKeysFor(environment).map((restrictedKey) => (
          <TableRow key={restrictedKey.name} columns={RESTRICTED_KEY_COLUMNS}>
            <PrimaryWithSecondary primary={restrictedKey.name} secondary={restrictedKey.allowedIps} />
            <span style={{ fontFamily: 'var(--gm)', fontSize: 10.5 }}>{restrictedKey.key}</span>
            <span>{restrictedKey.permissions}</span>
            <span>{restrictedKey.createdBy}</span>
            <span className="pend">{restrictedKey.expires}</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
