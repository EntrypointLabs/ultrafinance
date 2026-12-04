import { fixedIconSize } from '../../lib/iconSizing'
import { useState } from 'react'
import { AVATARS } from '../../content/avatars'
import { ASSET_SPRITES, NETWORK_SPRITES, type AssetSymbol } from '../../content/sprites'
import { TREASURY_NETWORK_BALANCES } from '../../content/treasury'
import type { VenueId } from '../../content/venues'
import { MCP_SERVER_URL } from '../../lib/links'
import { CopiedIcon, CopyIcon } from '../common/Icons'
import { Marquee } from '../common/Marquee'
import { Sprite, VenueLogo } from '../common/Sprite'
import { PanelHeader } from '../solution/PanelHeader'
import { ShareBar, UseCaseRow } from './UseCaseRow'

const BROKER_CUSTOMERS = [
  { handle: 'ivy.77', tier: 'Tier 2', balance: '6,949.86' },
  { handle: 'leo.27', tier: 'Tier 3', balance: '6,677.91' },
  { handle: 'uma.23', tier: 'Tier 1', balance: '5,583.52' },
  { handle: 'maya.42', tier: 'Tier 2', balance: '5,016.93' },
  { handle: 'mira.29', tier: 'Tier 1', balance: '4,836.32' },
  { handle: 'yuki.58', tier: 'Tier 2', balance: '3,775.21' },
]

export function BrokerUsersPanel() {
  return (
    <div className="panel" id="uc-users">
      <PanelHeader title="Users">
        <span>Balance (USD)</span>
      </PanelHeader>
      <Marquee
        durationSeconds={22}
        heightPx={300}
        rows={BROKER_CUSTOMERS.map((customer, index) => (
          <UseCaseRow
            key={customer.handle}
            lead={
              <>
                <img className="av" src={AVATARS[index]} alt="" />
                <span>
                  <b>{customer.handle}</b>
                  <small>{customer.tier}</small>
                </span>
              </>
            }
            trail={<span className="num">{customer.balance}</span>}
          />
        ))}
      />
    </div>
  )
}

const VENUE_BALANCES: Array<{ venue: VenueId; name: string; balance: string }> = [
  { venue: 'hyperliquid', name: 'Hyperliquid', balance: '2,600.00' },
  { venue: 'okx', name: 'OKX', balance: '1,900.00' },
  { venue: 'binance', name: 'Binance', balance: '1,200.00' },
  { venue: 'variational', name: 'Variational', balance: '749.86' },
  { venue: 'lighter', name: 'Lighter', balance: '500.00' },
]

export function UnifiedWalletPanel() {
  return (
    <div className="panel" id="uc-wallet">
      <PanelHeader title="ivy.77">
        <span>One balance</span>
      </PanelHeader>
      <div className="bigv num">
        6,949.86 <small>USDC</small>
      </div>
      <Marquee
        durationSeconds={18}
        heightPx={240}
        rows={VENUE_BALANCES.map((venueBalance) => (
          <UseCaseRow
            key={venueBalance.venue}
            lead={
              <>
                <VenueLogo venue={venueBalance.venue} sizePx={22} />
                <span>{venueBalance.name}</span>
              </>
            }
            trail={<span className="num">{venueBalance.balance}</span>}
          />
        ))}
      />
    </div>
  )
}

const LIVE_FILLS: Array<{ venue: VenueId; asset: AssetSymbol; side: string; price: string }> = [
  { venue: 'variational', asset: 'AAPL', side: 'Buy 20 shares', price: '231.04' },
  { venue: 'hyperliquid', asset: 'BTC', side: 'Buy 0.25', price: '86,412.5' },
  { venue: 'okx', asset: 'US500', side: 'Sell 2', price: '6,412.2' },
  { venue: 'binance', asset: 'EUR/USD', side: 'Buy 10,000', price: '1.0842' },
  { venue: 'lighter', asset: 'GOLD', side: 'Buy 5', price: '2,684.3' },
  { venue: 'dydx', asset: 'ETH', side: 'Sell 1.5', price: '4,218.4' },
]

export function LiveFillsPanel() {
  return (
    <div className="panel" id="uc-fills">
      <PanelHeader title="Fills">
        <span className="live-dot">Live</span>
      </PanelHeader>
      <Marquee
        durationSeconds={20}
        heightPx={300}
        rows={LIVE_FILLS.map((fill) => (
          <UseCaseRow
            key={fill.asset}
            lead={
              <>
                <Sprite id={ASSET_SPRITES[fill.asset]} style={fixedIconSize(24)} />
                <span>
                  <b>{fill.asset}</b>
                  <small className={fill.side.startsWith('B') ? 'ok' : 'bad'}>{fill.side}</small>
                </span>
              </>
            }
            trail={
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <VenueLogo venue={fill.venue} sizePx={18} />
                <span className="num">{fill.price}</span>
              </span>
            }
          />
        ))}
      />
    </div>
  )
}

const FUNDED_ACCOUNTS = [
  { trader: 'sigma.trades', target: '50,000', progressPercent: 72, avatarIndex: 7 },
  { trader: 'tardfi', target: '100,000', progressPercent: 48, avatarIndex: 4 },
  { trader: 'maven', target: '25,000', progressPercent: 91, avatarIndex: 9 },
  { trader: 'vol.smile', target: '50,000', progressPercent: 35, avatarIndex: 3 },
  { trader: 'gigabrain', target: '100,000', progressPercent: 58, avatarIndex: 2 },
  { trader: 'deltaneutral', target: '25,000', progressPercent: 80, avatarIndex: 5 },
]

export function FundedAccountsPanel() {
  return (
    <div className="panel" id="uc-caps">
      <PanelHeader title="Funded Accounts">
        <span>Target</span>
      </PanelHeader>
      <Marquee
        durationSeconds={22}
        heightPx={300}
        rows={FUNDED_ACCOUNTS.map((account) => (
          <UseCaseRow
            key={account.trader}
            lead={
              <>
                <img className="av" style={{ width: 28, height: 28 }} src={AVATARS[account.avatarIndex]} alt="" />
                <span>
                  <b>{account.trader}</b>
                  <ShareBar percent={account.progressPercent} />
                </span>
              </>
            }
            trail={<span className="num">{account.target}</span>}
          />
        ))}
      />
    </div>
  )
}

const COPY_CONFIRMATION_MS = 1400
const READ_ONLY_TOOLS = ['get_balances', 'get_positions', 'get_markets']

function CopyServerUrlButton() {
  const [isCopied, setIsCopied] = useState(false)

  function copyServerUrl() {
    navigator.clipboard?.writeText(MCP_SERVER_URL).catch(() => {})
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), COPY_CONFIRMATION_MS)
  }

  return (
    <button type="button" className={isCopied ? 'cpy ok' : 'cpy'} id="mcpcopy" aria-label="Copy server URL" onClick={copyServerUrl}>
      {isCopied ? <CopiedIcon /> : <CopyIcon />}
    </button>
  )
}

export function McpConnectionPanel() {
  return (
    <div className="panel" id="uc-mcp">
      <PanelHeader title="MCP Server">
        <span className="live-dot">Connected</span>
      </PanelHeader>
      <div className="kf">
        <code>
          mcp.ultrafinance.xyz/mcp
          <CopyServerUrlButton />
        </code>
      </div>
      {READ_ONLY_TOOLS.map((tool) => (
        <UseCaseRow
          key={tool}
          lead={<code style={{ font: '400 12.5px var(--gm)', color: 'var(--text)' }}>{tool}</code>}
          trail={<span className="ok">Read</span>}
        />
      ))}
    </div>
  )
}

export function TreasuryNetworksPanel() {
  return (
    <div className="panel" id="uc-treasury">
      <PanelHeader title="Treasury">
        <span>50,000 USD</span>
      </PanelHeader>
      <Marquee
        durationSeconds={20}
        heightPx={300}
        rows={TREASURY_NETWORK_BALANCES.map((holding) => (
          <UseCaseRow
            key={holding.network}
            lead={
              <>
                <Sprite id={NETWORK_SPRITES[holding.network]} style={fixedIconSize(24)} />
                <span>
                  <b>{holding.network}</b>
                  <ShareBar percent={holding.sharePercent} />
                </span>
              </>
            }
            trail={<span className="num">{holding.balance}</span>}
          />
        ))}
      />
    </div>
  )
}
