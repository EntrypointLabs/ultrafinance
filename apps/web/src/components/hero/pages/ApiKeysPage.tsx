import { RESTRICTED_KEYS, type Environment } from '../../../content/dashboard'
import { CardHeader, PageActionButton, PageHeader, PrimaryWithSecondary, TableRow } from './DashboardBuildingBlocks'

const RESTRICTED_KEY_COLUMNS = '1.1fr .9fr 1.4fr .8fr .6fr .7fr 140px'

// ApiKeysPageProps are the current mode and whether the secret key is shown in full.
interface ApiKeysPageProps {
  environment: Environment
  isSecretKeyRevealed: boolean
  onToggleSecretKey: () => void
}

// ApiKeysPage mirrors the console's API Keys: standard keys and the restricted keys table.
export function ApiKeysPage({ environment, isSecretKeyRevealed, onToggleSecretKey }: ApiKeysPageProps) {
  const secretKey = isSecretKeyRevealed ? `sk_${environment}_4eC39HqLyjWDarjtT1zdp7dc81b` : `sk_${environment}_••••••••••c81b`
  return (
    <>
      <PageHeader title="API Keys">
        <PageActionButton label="+ Create restricted key" isPrimary />
      </PageHeader>
      <div className="card">
        <CardHeader title="Standard Keys" />
        <div className="kv">
          <span>Publishable key</span>
          <code>pk_{environment}_51HqLmQ2rBVdHalo</code>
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
      <div className="card">
        <CardHeader title="Restricted Keys" />
        <TableRow columns={RESTRICTED_KEY_COLUMNS} isHeader>
          <span>Name</span>
          <span>Key</span>
          <span>Permissions</span>
          <span>Created By</span>
          <span>Last Used</span>
          <span>Expires</span>
          <span>Actions</span>
        </TableRow>
        {RESTRICTED_KEYS.map((restrictedKey) => (
          <TableRow key={restrictedKey.name} columns={RESTRICTED_KEY_COLUMNS}>
            <PrimaryWithSecondary primary={restrictedKey.name} secondary={restrictedKey.allowedIps} />
            <code className="mono">
              rk_{environment}_••••{restrictedKey.suffix}
            </code>
            <span>{restrictedKey.permissions}</span>
            <span>{restrictedKey.createdBy}</span>
            <span className="pend">{restrictedKey.lastUsed}</span>
            <span className="pend">{restrictedKey.expires}</span>
            <span className="acts">
              <PageActionButton label="Roll" />
              <PageActionButton label="Revoke" />
            </span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
