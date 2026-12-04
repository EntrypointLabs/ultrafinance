import { fixedIconSize } from '../../lib/iconSizing'
import { NETWORK_SPRITES, type NetworkName } from '../../content/sprites'
import { Marquee } from '../common/Marquee'
import { Sprite } from '../common/Sprite'
import { PanelHeader } from './PanelHeader'

const MANAGED_WALLETS: Array<{ network: NetworkName; balance: string }> = [
  { network: 'Arbitrum', balance: '18,400.00' },
  { network: 'Base', balance: '8,200.00' },
  { network: 'Solana', balance: '6,100.00' },
  { network: 'Ethereum', balance: '4,800.00' },
  { network: 'Hyperliquid L1', balance: '12,500.00' },
]

export function WalletsPanel() {
  return (
    <div className="panel">
      <PanelHeader title="Wallets">
        <span className="live-dot">Managed by UltraFinance</span>
      </PanelHeader>
      <div id="wallets">
        <Marquee
          durationSeconds={20}
          heightPx={300}
          rows={MANAGED_WALLETS.map((wallet) => (
            <div key={wallet.network} className="rw" style={{ cursor: 'default' }}>
              <Sprite id={NETWORK_SPRITES[wallet.network]} style={fixedIconSize(22)} />
              {wallet.network}
              <span className="px">{wallet.balance}</span>
              <em style={{ color: 'var(--up)' }}>Healthy</em>
            </div>
          ))}
        />
      </div>
    </div>
  )
}
