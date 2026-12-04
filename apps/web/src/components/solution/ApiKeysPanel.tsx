import { useState } from 'react'
import type { Environment } from '../../content/dashboard'
import { PanelHeader, SegmentedToggle } from './PanelHeader'

const ENVIRONMENTS: Environment[] = ['test', 'live']
const MUTED_TEXT = { color: 'var(--text-3)' }

export function ApiKeysPanel() {
  const [environment, setEnvironment] = useState<Environment>('test')

  return (
    <div className="panel">
      <PanelHeader title="API Keys">
        <SegmentedToggle
          id="kenv"
          options={['Test', 'Live']}
          selectedIndex={ENVIRONMENTS.indexOf(environment)}
          onSelect={(index) => setEnvironment(ENVIRONMENTS[index])}
        />
      </PanelHeader>
      <div id="keys">
        <div className="kf">
          <span>Publishable key</span>
          <code>pk_{environment}_51HqLm22dWb1x</code>
        </div>
        <div className="kf">
          <span>Secret key</span>
          <code>
            sk_{environment}_••••••••c81b<em>{environment === 'test' ? 'Simulated' : 'Live'}</em>
          </code>
        </div>
        <div className="kf">
          <span>Restricted key, Order router</span>
          <code>
            rk_{environment}_••••3a7c<em style={MUTED_TEXT}>Orders write</em>
          </code>
        </div>
        <div className="kf">
          <span>Restricted key, KYC worker</span>
          <code>
            rk_{environment}_••••91d4<em style={MUTED_TEXT}>Users write</em>
          </code>
        </div>
      </div>
    </div>
  )
}
