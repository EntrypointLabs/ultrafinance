import type { AssetSymbol, NetworkName } from './sprites'
import type { VenueId } from './venues'

export type DashboardPageId = 'overview' | 'users' | 'treasury' | 'policies' | 'agents' | 'mcp' | 'keys' | 'hooks' | 'team'
export type DashboardIconName = 'grid' | 'users' | 'bank' | 'shield' | 'bot' | 'plug' | 'key' | 'hook' | 'team'
export type Environment = 'test' | 'live'
export type ApprovalDecision = '' | 'Approved' | 'Rejected'

export interface DashboardNavItem {
  page: DashboardPageId
  label: string
  icon: DashboardIconName
  initialBadge?: string
  isAlertBadge?: boolean
}

export const DASHBOARD_NAV_GROUPS: Array<{ title: string; items: DashboardNavItem[] }> = [
  {
    title: 'Build',
    items: [
      { page: 'overview', label: 'Overview', icon: 'grid' },
      { page: 'users', label: 'Users', icon: 'users' },
      { page: 'treasury', label: 'Treasury', icon: 'bank', initialBadge: '2' },
      { page: 'policies', label: 'Policies', icon: 'shield' },
    ],
  },
  {
    title: 'Agents',
    items: [
      { page: 'agents', label: 'Agents', icon: 'bot', initialBadge: '2' },
      { page: 'mcp', label: 'MCP Server', icon: 'plug' },
    ],
  },
  {
    title: 'Developers',
    items: [
      { page: 'keys', label: 'API Keys', icon: 'key' },
      { page: 'hooks', label: 'Webhooks', icon: 'hook', initialBadge: '1', isAlertBadge: true },
    ],
  },
  { title: 'Organization', items: [{ page: 'team', label: 'Team', icon: 'team' }] },
]

export interface TreasuryMove {
  type: string
  destination: string
  amount: string
  requestedBy: string
  approvals: string
  decision: ApprovalDecision
}

export const INITIAL_TREASURY_MOVES: TreasuryMove[] = [
  { type: 'Withdrawal', destination: 'To 0x4f…9d0e on Base', amount: '300.00', requestedBy: 'leo.dev', approvals: '1 of 2 approvals', decision: '' },
  { type: 'Rebalance', destination: 'To Lighter on Arbitrum', amount: '12,000.00', requestedBy: 'Treasury rebalancer', approvals: '0 of 1 approvals', decision: '' },
]

export interface AgentRequest {
  agent: string
  sponsor: string
  request: string
  amount: string
  decision: ApprovalDecision
}

export const INITIAL_AGENT_REQUESTS: AgentRequest[] = [
  { agent: 'Treasury rebalancer', sponsor: 'Sponsor tundo.fin', request: 'Rebalance, Lighter on Arbitrum', amount: '12,000.00', decision: '' },
  { agent: 'BTC hedger', sponsor: 'Sponsor kai.trades', request: 'Sell 8,000 USD ETH-PERP at 2x', amount: '8,000.00', decision: '' },
]

export interface Agent {
  name: string
  purpose: string
  sponsor: string
  usedToday: number
  dailyLimit: number
  isActive: boolean
}

export const INITIAL_AGENTS: Agent[] = [
  { name: 'Treasury rebalancer', purpose: 'Rebalancing', sponsor: 'tundo.fin', usedToday: 61250, dailyLimit: 100000, isActive: true },
  { name: 'Fee sweeper', purpose: 'Fee sweeps', sponsor: 'mira.ops', usedToday: 31250, dailyLimit: 50000, isActive: true },
  { name: 'BTC hedger', purpose: 'Hedging', sponsor: 'kai.trades', usedToday: 142800, dailyLimit: 250000, isActive: true },
  { name: 'Research analyst', purpose: 'Research', sponsor: 'leo.dev', usedToday: 0, dailyLimit: 0, isActive: true },
  { name: 'Support triage', purpose: 'Ops', sponsor: 'sana.support', usedToday: 0, dailyLimit: 0, isActive: false },
]

export interface Webhook {
  host: string
  path: string
  events: string
  successRate: string
  isHealthy: boolean
}

export const INITIAL_WEBHOOKS: Webhook[] = [
  { host: 'api.halomarkets.app', path: '/hooks/ultrafinance', events: '5 events', successRate: '99.8', isHealthy: true },
  { host: 'kyc.halomarkets.app', path: '/events', events: '2 events', successRate: '100.0', isHealthy: true },
  { host: 'ops.halomarkets.app', path: '/treasury-alerts', events: '2 events', successRate: '62.5', isHealthy: false },
]

export const RECENT_ORDERS: Array<{ asset: AssetSymbol; side: 'Buy' | 'Sell'; quantity: string; venue: VenueId; venueName: string; price: string; user: string }> = [
  { asset: 'AAPL', side: 'Buy', quantity: '20', venue: 'variational', venueName: 'Variational', price: '231.04', user: 'ivy.77' },
  { asset: 'BTC', side: 'Buy', quantity: '250', venue: 'hyperliquid', venueName: 'Hyperliquid', price: '86,412.5', user: 'leo.27' },
  { asset: 'US500', side: 'Sell', quantity: '1,200', venue: 'okx', venueName: 'OKX', price: '6,412.2', user: 'uma.23' },
  { asset: 'GOLD', side: 'Buy', quantity: '500', venue: 'binance', venueName: 'Binance', price: '2,684.3', user: 'maya.42' },
]

export const PLATFORM_USERS = [
  { handle: 'ivy.77', id: 'usr_8f2k1x', country: 'Kenya', tier: 'Tier 2', balance: '6,949.86', isActive: true },
  { handle: 'leo.27', id: 'usr_3ed7j1', country: 'Nigeria', tier: 'Tier 3', balance: '6,677.91', isActive: true },
  { handle: 'uma.23', id: 'usr_4u8yt2', country: 'Brazil', tier: 'Tier 1', balance: '5,583.52', isActive: true },
  { handle: 'maya.42', id: 'usr_7vk1z0', country: 'United Arab Emirates', tier: 'Tier 2', balance: '5,016.93', isActive: true },
  { handle: 'yuki.58', id: 'usr_9a1kd5', country: 'United Arab Emirates', tier: 'Tier 2', balance: '3,775.21', isActive: false },
]

export const TREASURY_SUMMARY = [
  { label: 'Total Held (USD)', value: '50,000' },
  { label: 'User Balances (USD)', value: '39,000' },
  { label: 'Fees Earned, 30D (USD)', value: '4,129' },
  { label: 'Pending Moves (USD)', value: '12,300' },
]

export const NETWORK_HOLDINGS: Array<{ network: NetworkName; balance: string; sharePercent: number; lastMovement: string }> = [
  { network: 'Arbitrum', balance: '18,400.00', sharePercent: 36.8, lastMovement: '28m ago' },
  { network: 'Hyperliquid L1', balance: '12,500.00', sharePercent: 25, lastMovement: '1h ago' },
  { network: 'Base', balance: '8,200.00', sharePercent: 16.4, lastMovement: '58m ago' },
  { network: 'Solana', balance: '6,100.00', sharePercent: 12.2, lastMovement: '42m ago' },
  { network: 'Ethereum', balance: '4,800.00', sharePercent: 9.6, lastMovement: '2h ago' },
]

export const RECENT_TREASURY_ACTIVITY = [
  { type: '+ Deposit', amount: '185.92', network: 'Arbitrum', time: 'Nov 25, 04:50' },
  { type: '+ Deposit', amount: '1,200.00', network: 'Base', time: 'Nov 25, 03:12' },
  { type: '− Withdrawal', amount: '420.00', network: 'Solana', time: 'Nov 24, 22:41' },
]

export const KYC_TIER_POLICIES = [
  { tier: 'Tier 0', requirement: 'Email', spot: '–', perps: '–', dailyWithdrawal: '0', maxLeverage: '–' },
  { tier: 'Tier 1', requirement: 'Government ID', spot: '✓', perps: '–', dailyWithdrawal: '2,000', maxLeverage: '–' },
  { tier: 'Tier 2', requirement: 'ID and proof of address', spot: '✓', perps: '✓', dailyWithdrawal: '25,000', maxLeverage: '20' },
  { tier: 'Tier 3', requirement: 'Enhanced due diligence', spot: '✓', perps: '✓', dailyWithdrawal: '250,000', maxLeverage: '50' },
]

export const LEVERAGE_CAPS = [
  { assetClass: 'Crypto', cap: '50' },
  { assetClass: 'Stocks', cap: '10' },
  { assetClass: 'Indices', cap: '20' },
  { assetClass: 'Commodities', cap: '20' },
  { assetClass: 'Forex', cap: '25' },
]

export const MCP_TOOLS = [
  { name: 'get_balances', description: 'Balances across venues and the treasury' },
  { name: 'get_positions', description: 'Open positions and orders' },
  { name: 'get_markets', description: 'Markets, prices and funding' },
]

export const TEAM_MEMBERS = [
  { handle: 'kai.trades', email: 'kai@halomarkets.app', role: 'Owner', hasTwoFactor: true, lastActive: 'Now' },
  { handle: 'mira.ops', email: 'mira@halomarkets.app', role: 'Admin', hasTwoFactor: true, lastActive: '2h ago' },
  { handle: 'tundo.fin', email: 'tundo@halomarkets.app', role: 'Finance', hasTwoFactor: true, lastActive: '1d ago' },
  { handle: 'leo.dev', email: 'leo@halomarkets.app', role: 'Developer', hasTwoFactor: false, lastActive: '20m ago' },
  { handle: 'sana.support', email: 'sana@halomarkets.app', role: 'Operator', hasTwoFactor: true, lastActive: '3d ago' },
  { handle: 'ivy.audit', email: 'ivy@halomarkets.app', role: 'Viewer', hasTwoFactor: false, lastActive: '8d ago' },
]
