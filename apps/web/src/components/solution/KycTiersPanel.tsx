import { useState } from 'react'
import { classNames } from '../../lib/classNames'
import { PanelHeader } from './PanelHeader'

const KYC_TIERS = [
  { tier: 'Tier 0', requirement: 'Email', access: [], dailyWithdrawal: '0' },
  { tier: 'Tier 1', requirement: 'Government ID', access: ['Spot'], dailyWithdrawal: '2,000' },
  { tier: 'Tier 2', requirement: 'ID and proof of address', access: ['Spot', 'Perps 20x'], dailyWithdrawal: '25,000' },
  { tier: 'Tier 3', requirement: 'Enhanced due diligence', access: ['Spot', 'Perps 50x'], dailyWithdrawal: '250,000' },
]

export function KycTiersPanel() {
  const [selection, setSelection] = useState({ tierIndex: 2, renderVersion: 0 })

  function selectTier(tierIndex: number) {
    setSelection((current) => ({ tierIndex, renderVersion: current.renderVersion + 1 }))
  }

  return (
    <div className="panel">
      <PanelHeader title="Access by KYC Tier">
        <span>Daily withdrawal (USD)</span>
      </PanelHeader>
      <div id="tiers">
        {KYC_TIERS.map((tier, index) => (
          // Rows are rebuilt on each selection so the highlight moves instantly instead of fading.
          <div
            key={`${selection.renderVersion}-${tier.tier}`}
            className={classNames('tr2', index === selection.tierIndex && 'sel')}
            data-i={index}
            onClick={() => selectTier(index)}
          >
            <div>
              <b>{tier.tier}</b>
              <small>{tier.requirement}</small>
            </div>
            <span className="chips2">
              {tier.access.length ? (
                tier.access.map((access) => <i key={access}>{access}</i>)
              ) : (
                <i style={{ color: 'var(--text-3)' }}>View only</i>
              )}
            </span>
            <span className="amt">{tier.dailyWithdrawal}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
