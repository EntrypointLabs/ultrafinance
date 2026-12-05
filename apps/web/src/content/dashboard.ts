import type { AssetSymbol, NetworkName } from './sprites'

// DashboardPageId names each page of the console mock.
export type DashboardPageId =
  | 'overview'
  | 'analytics'
  | 'markets'
  | 'users'
  | 'treasury'
  | 'policies'
  | 'copy'
  | 'agents'
  | 'mcp'
  | 'kits'
  | 'keys'
  | 'hooks'
  | 'logs'
  | 'team'
  | 'security'
  | 'settings'
// DashboardIconName names each icon the console sidebar draws.
export type DashboardIconName = DashboardPageId | 'reference' | 'external'
// Environment is the Test or Live mode the console is showing.
export type Environment = 'test' | 'live'
// ApprovalDecision records what was decided on a request, empty while it waits.
export type ApprovalDecision = '' | 'Approved' | 'Rejected'

// DashboardNavItem is one sidebar entry with its page, label, icon and badge.
export interface DashboardNavItem {
  page: DashboardPageId
  label: string
  icon: DashboardIconName
  initialBadge?: string
  isAlertBadge?: boolean
}

export const DASHBOARD_ICON_PATHS: Record<DashboardIconName, string> = {
  overview: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z',
  analytics: 'M4 20V11M10 20V5M16 20v-6M21 20H3M16 9l3-3',
  markets: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  users:
    'M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35M15.5 4.65a3.5 3.5 0 0 1 0 6.7',
  treasury: 'M3 21h18M5 21v-9M10 21v-9M14 21v-9M19 21v-9M2 10l10-6 10 6z',
  policies: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
  copy: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19a6 6 0 0 1 12 0M18 8v6M15 11h6',
  agents: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  mcp: 'M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5',
  kits: 'M4 5h10v8H4zM14 9h6v10H10v-6M7 16v3',
  keys: 'M14.5 9.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM13.4 12.4 21 20M18 17l2-2M16 15l2-2',
  hooks: 'M9 7.5a3 3 0 1 1 4.5 2.6L16 15M6.8 13.2 4.4 17.4a3 3 0 1 0 5.1 3M11 18h6a3 3 0 1 0 0-.1',
  logs: 'M6 3h9l4 4v14H6zM9 10h7M9 14h7M9 18h4',
  team: 'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1M16 4.5a3.5 3.5 0 0 1 0 6.5M22 20v-1a4 4 0 0 0-3-3.85',
  security: 'M6 10V8a6 6 0 0 1 12 0v2M5 10h14v11H5zM12 14v3',
  settings: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4',
  reference: 'M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4zM20 5h-6a3 3 0 0 0-3 3',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
}

export const DASHBOARD_NAV_GROUPS: Array<{ title: string; items: DashboardNavItem[] }> = [
  {
    title: 'Build',
    items: [
      { page: 'overview', label: 'Overview', icon: 'overview' },
      { page: 'analytics', label: 'Analytics', icon: 'analytics' },
      { page: 'markets', label: 'Markets', icon: 'markets' },
      { page: 'users', label: 'Users', icon: 'users' },
      { page: 'treasury', label: 'Treasury', icon: 'treasury', initialBadge: '2' },
      { page: 'policies', label: 'Policies', icon: 'policies' },
      { page: 'copy', label: 'Copy Trading', icon: 'copy' },
    ],
  },
  {
    title: 'Agents',
    items: [
      { page: 'agents', label: 'Agents', icon: 'agents', initialBadge: '2' },
      { page: 'mcp', label: 'MCP Server', icon: 'mcp' },
    ],
  },
  {
    title: 'Developers',
    items: [
      { page: 'kits', label: 'UI Kits', icon: 'kits' },
      { page: 'keys', label: 'API Keys', icon: 'keys' },
      { page: 'hooks', label: 'Webhooks', icon: 'hooks', initialBadge: '1', isAlertBadge: true },
      { page: 'logs', label: 'Logs', icon: 'logs' },
    ],
  },
  {
    title: 'Organization',
    items: [
      { page: 'team', label: 'Team', icon: 'team' },
      { page: 'security', label: 'Security', icon: 'security' },
      { page: 'settings', label: 'Settings', icon: 'settings' },
    ],
  },
]

export const ORGANIZATION = {
  name: 'Halo Markets',
  who: 'kai.trades, Owner',
  logo:
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#111111"/><circle cx="16" cy="16" r="8" fill="none" stroke="#ffffff" stroke-width="3"/><circle cx="16" cy="16" r="2.6" fill="#ffffff"/></svg>',
    ),
}

// TreasuryMove is a treasury withdrawal or rebalance waiting for approval.
export interface TreasuryMove {
  type: string
  destination: string
  amount: string
  requestedBy: string
  requestedAgo: string
  isAgent: boolean
  approvals: string
  decision: ApprovalDecision
}

export const INITIAL_TREASURY_MOVES: TreasuryMove[] = [
  {
    type: 'Withdrawal',
    destination: 'To 0x41c0...0b9e on Base',
    amount: '300.00',
    requestedBy: 'leo.dev',
    requestedAgo: '3h ago',
    isAgent: false,
    approvals: '1 of 2 approvals',
    decision: '',
  },
  {
    type: 'Rebalance',
    destination: 'To Lighter on Arbitrum',
    amount: '12,000.00',
    requestedBy: 'Treasury rebalancer',
    requestedAgo: 'Agent, 36m ago',
    isAgent: true,
    approvals: '0 of 1 approvals',
    decision: '',
  },
]

// AgentRequest is an agent action waiting for a person to approve it.
export interface AgentRequest {
  agent: string
  sponsor: string
  kind: string
  request: string
  amount: string
  expiresIn: string
  needsAnotherApprover: boolean
  decision: ApprovalDecision
}

export const INITIAL_AGENT_REQUESTS: AgentRequest[] = [
  {
    agent: 'Treasury rebalancer',
    sponsor: 'Sponsor tunde.fin',
    kind: 'Rebalance',
    request: 'Lighter on Arbitrum',
    amount: '12,000.00',
    expiresIn: '23h',
    needsAnotherApprover: false,
    decision: '',
  },
  {
    agent: 'BTC hedger',
    sponsor: 'Sponsor kai.trades',
    kind: 'Order',
    request: 'Sell 8,000 USD ETH-PERP at 2x on Hyperliquid',
    amount: '8,000.00',
    expiresIn: '4m',
    needsAnotherApprover: true,
    decision: '',
  },
]

// Agent is one agent with its sponsor, daily spend and status.
export interface Agent {
  name: string
  purpose: string
  sponsor: string
  usedToday: number
  dailyLimit: number
  lastActive: string
  isActive: boolean
}

export const INITIAL_AGENTS: Agent[] = [
  { name: 'Treasury rebalancer', purpose: 'Rebalancing', sponsor: 'tunde.fin', usedToday: 61250, dailyLimit: 100000, lastActive: '4m ago', isActive: true },
  { name: 'Fee sweeper', purpose: 'Fee sweeps', sponsor: 'mira.ops', usedToday: 31250, dailyLimit: 50000, lastActive: '5h ago', isActive: true },
  { name: 'BTC hedger', purpose: 'Hedging', sponsor: 'kai.trades', usedToday: 142800, dailyLimit: 250000, lastActive: '1m ago', isActive: true },
  { name: 'Research analyst', purpose: 'Research', sponsor: 'leo.dev', usedToday: 0, dailyLimit: 0, lastActive: '12m ago', isActive: true },
  { name: 'Support triage', purpose: 'Ops', sponsor: 'sana.support', usedToday: 0, dailyLimit: 0, lastActive: '2d ago', isActive: false },
]

// Webhook is one webhook endpoint with its delivery health.
export interface Webhook {
  host: string
  path: string
  events: string
  sampleEvent: string
  successRate: string
  lastDelivery: string
  isHealthy: boolean
}

export const INITIAL_WEBHOOKS: Webhook[] = [
  { host: 'api.halomarkets.app', path: '/hooks/ultrafinance', events: '5 events', sampleEvent: 'order.filled', successRate: '99.8', lastDelivery: '1m ago', isHealthy: true },
  { host: 'kyc.halomarkets.app', path: '/events', events: '2 events', sampleEvent: 'user.kyc_approved', successRate: '100.0', lastDelivery: '3h ago', isHealthy: true },
  { host: 'ops.halomarkets.app', path: '/treasury-alerts', events: '2 events', sampleEvent: 'treasury.balance_low', successRate: '62.5', lastDelivery: '6m ago', isHealthy: false },
]

export const OVERVIEW_KPIS = [
  { label: 'Volume, 24h (USD)', value: '187,430', change: '+26.1%', comparison: 'vs yesterday', split: 76, note: 'Perps 76%, spot 24%' },
  { label: 'Active Users, 24h', value: '38', change: '+5.6%', comparison: 'vs yesterday', split: 63, note: '24 on perps, 14 on spot' },
  { label: 'Fees, 24h (USD)', value: '73', change: '+26.1%', comparison: 'vs yesterday', split: 82, note: 'Perps 60, spot 13' },
  { label: 'Treasury (USD)', value: '50,000', change: '+0.4%', comparison: 'vs 24h ago', split: 42, note: 'Margin 21,000, spot 29,000' },
]

export const API_HEALTH = [
  { label: 'Requests, 24h', value: '18,420' },
  { label: 'Error Rate (%)', value: '1.84' },
  { label: 'Latency, p50 (ms)', value: '41' },
]

export const ANALYTICS_KPIS = [
  { label: 'Volume (USD)', value: '6,064,233', change: '+34.4%' },
  { label: 'Trades', value: '17,610', change: '+62.1%' },
  { label: 'Avg Trade Size (USD)', value: '344', change: '-17.1%', isDecline: true },
  { label: 'Open Interest (USD)', value: '46,360', change: '+6.2%' },
]

// VenueLogoId names each trading venue whose logo the mock shows.
export type VenueLogoId = 'binance' | 'okx' | 'hyperliquid' | 'lighter' | 'variational' | 'coinbase' | 'kraken' | 'uniswap' | 'jupiter'

export const PRODUCT_ROUTING: Array<{ name: string; description: string; venues: VenueLogoId[]; listed: string; isOn: boolean }> = [
  { name: 'Perps', description: 'Long or short with leverage', venues: ['binance', 'okx', 'hyperliquid', 'lighter', 'variational'], listed: '7 of 9 listed', isOn: true },
  { name: 'Spot', description: 'Buy and hold crypto', venues: ['binance', 'coinbase', 'kraken', 'hyperliquid', 'uniswap'], listed: '7 of 8 listed', isOn: true },
  { name: 'Stocks', description: 'Tokenized equities, ETFs and indices', venues: ['hyperliquid', 'variational', 'lighter', 'kraken', 'jupiter'], listed: '12 of 12 listed', isOn: true },
  { name: 'Gold', description: 'Gold, spot and perpetual', venues: ['hyperliquid', 'variational', 'lighter', 'binance', 'kraken'], listed: '2 of 2 listed', isOn: true },
  { name: 'FX', description: 'Major currency pairs', venues: ['hyperliquid', 'variational', 'lighter', 'coinbase', 'kraken'], listed: '6 of 6 listed', isOn: false },
]

export const LISTED_MARKETS: Array<{ symbol: string; name: string; asset: AssetSymbol; assetClass: string; maxLeverage: string; volume: string }> = [
  { symbol: 'BTC-PERP', name: 'Bitcoin', asset: 'BTC', assetClass: 'Crypto', maxLeverage: '50', volume: '1.72B' },
  { symbol: 'ETH-PERP', name: 'Ethereum', asset: 'ETH', assetClass: 'Crypto', maxLeverage: '50', volume: '914.60M' },
  { symbol: 'SOL-PERP', name: 'Solana', asset: 'SOL', assetClass: 'Crypto', maxLeverage: '20', volume: '288.30M' },
]

export const USER_SUMMARY = [
  { label: 'Users', value: '18' },
  { label: 'Verified', value: '17' },
  { label: 'Balances (USD)', value: '52,794' },
  { label: 'Needs Attention', value: '2' },
]

export const PLATFORM_USERS = [
  { handle: 'ivy.77', id: 'usr_i5gp9g', country: 'Kenya', tier: 'Tier 2', balance: '6,949.86', volume: '105,431', isActive: true, joined: 'Jul 22, 2026' },
  { handle: 'leo.27', id: 'usr_de87ji', country: 'Nigeria', tier: 'Tier 3', balance: '6,677.91', volume: '108,808', isActive: true, joined: 'Nov 10, 2026' },
  { handle: 'uma.23', id: 'usr_fy8yti', country: 'Brazil', tier: 'Tier 1', balance: '5,580.52', volume: '156,922', isActive: true, joined: 'Jul 24, 2026' },
  { handle: 'maya.42', id: 'usr_1ye7yl', country: 'United Arab Emirates', tier: 'Tier 2', balance: '5,018.93', volume: '118,118', isActive: true, joined: 'Aug 15, 2026' },
  { handle: 'mira.29', id: 'usr_akr29s', country: 'United Kingdom', tier: 'Tier 1', balance: '4,836.32', volume: '87,915', isActive: true, joined: 'Sep 21, 2026' },
  { handle: 'rex.12', id: 'usr_82p7ec', country: 'Nigeria', tier: 'Tier 1', balance: '3,855.83', volume: '72,436', isActive: true, joined: 'Nov 11, 2026' },
  { handle: 'yuki.68', id: 'usr_11s0si', country: 'United Arab Emirates', tier: 'Tier 2', balance: '3,775.21', volume: '53,391', isActive: false, joined: 'May 31, 2026' },
]

export const TREASURY_SUMMARY = [
  { label: 'Total Held (USD)', value: '50,000' },
  { label: 'User Balances (USD)', value: '39,000' },
  { label: 'Fees Earned, 30d (USD)', value: '4,129' },
  { label: 'Pending Moves (USD)', value: '12,300' },
]

export const NETWORK_HOLDINGS: Array<{ network: NetworkName; balance: string; sharePercent: number; lastMovement: string }> = [
  { network: 'Arbitrum', balance: '18,400.00', sharePercent: 36.8, lastMovement: '26m ago' },
  { network: 'Hyperliquid L1', balance: '12,500.00', sharePercent: 25, lastMovement: '1h ago' },
  { network: 'Base', balance: '9,200.00', sharePercent: 18.4, lastMovement: '58m ago' },
  { network: 'Solana', balance: '6,100.00', sharePercent: 12.2, lastMovement: '42m ago' },
  { network: 'Ethereum', balance: '3,800.00', sharePercent: 7.6, lastMovement: '26m ago' },
]

export const KYC_TIER_POLICIES = [
  { tier: 'Tier 0', requirement: 'Email', spot: '–', perps: '–', dailyWithdrawal: '0', maxLeverage: '-' },
  { tier: 'Tier 1', requirement: 'Government ID', spot: '✓', perps: '–', dailyWithdrawal: '2,000', maxLeverage: '-' },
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

export const COPY_SUMMARY = [
  { label: 'Traders', value: '7', note: '2 waiting for review' },
  { label: 'Copiers', value: '1,628', note: '+86 in 7 days' },
  { label: 'Copying (USD)', value: '2.69M', note: 'Across 7 traders' },
  { label: 'Copied Volume, 30d (USD)', value: '48.60M', note: '99.2% copied, 0.8% skipped' },
]

export const COPY_STEPS = [
  { title: 'A trader’s order fills', body: 'On perps, spot or a prediction market. Nothing is copied before the fill is real.' },
  { title: 'Each copy is sized', body: 'From the copier’s mode and amount, then checked against your limits and theirs. Anything over a limit is skipped with a reason.' },
  { title: 'The copier’s own order', body: 'Placed from the copier’s own wallet with a key that can trade and cannot withdraw. Money never pools with the trader.' },
  { title: 'Fees accrue', body: 'Profit is measured against each copier’s previous peak, and fees move on the schedule you set.' },
]

export const COPY_TRADERS = [
  { name: 'northwind', products: 'Perps', copiers: '318', copying: '842,300', returnPct: '+42.8', drawdown: '6.2', fees: '18,420' },
  { name: 'ayo.fx', products: 'Spot', copiers: '451', copying: '611,900', returnPct: '+27.9', drawdown: '4.1', fees: '9,640' },
  { name: 'delta.nine', products: 'Perps, Spot', copiers: '204', copying: '498,200', returnPct: '+31.4', drawdown: '9.8', fees: '12,110' },
]

export const MCP_CONNECTION = [
  { label: 'Transport', value: 'Streamable HTTP' },
  { label: 'Authentication', value: 'OAuth or agent key' },
]

export const MCP_CLIENTS = ['Claude', 'Claude Code', 'Cursor', 'Custom agent']

export const UI_KITS = [
  { name: 'Harbor', description: 'Calm navy, soft cards and pill controls.', ground: '#0f1424', accent: '#5b7cfa' },
  { name: 'Citrus', description: 'Bright lime with black type, made for mobile first.', ground: '#d9f26b', accent: '#111111' },
]

export const RESTRICTED_KEYS = [
  { name: 'Order router', allowedIps: '34.120.8.0/24', suffix: '3a7c', permissions: 'Markets read, Orders write +1', createdBy: 'kai.trades', lastUsed: '4m ago', expires: 'Never' },
  { name: 'KYC worker', allowedIps: 'Any IP', suffix: '91d4', permissions: 'Users write, Webhooks read', createdBy: 'mira.ops', lastUsed: '2h ago', expires: 'Feb 14, 2027' },
  { name: 'Treasury reporting', allowedIps: '10.0.0.0/16', suffix: '6e22', permissions: 'Wallets read, Treasury read', createdBy: 'tunde.fin', lastUsed: '1d ago', expires: 'Jan 8, 2027' },
]

export const REQUEST_LOGS = [
  { time: 'Dec 5, 16:00', method: 'GET', path: '/v1/treasury/balances', status: 200, key: 'Order router', latency: '169' },
  { time: 'Dec 5, 15:52', method: 'POST', path: '/v1/withdrawals', status: 201, key: 'Order router', latency: '62' },
  { time: 'Dec 5, 15:43', method: 'GET', path: '/v1/treasury/balances', status: 200, key: 'KYC worker', latency: '56' },
  { time: 'Dec 5, 15:35', method: 'GET', path: '/v1/treasury/balances', status: 200, key: 'Publishable key', latency: '19' },
  { time: 'Dec 5, 15:24', method: 'GET', path: '/v1/positions', status: 500, key: 'Publishable key', latency: '42' },
  { time: 'Dec 5, 15:16', method: 'POST', path: '/v1/withdrawals', status: 201, key: 'KYC worker', latency: '18' },
  { time: 'Dec 5, 15:07', method: 'POST', path: '/v1/withdrawals', status: 201, key: 'Order router', latency: '68' },
  { time: 'Dec 5, 15:04', method: 'POST', path: '/v1/orders', status: 201, key: 'Order router', latency: '356' },
  { time: 'Dec 5, 14:56', method: 'POST', path: '/v1/users', status: 201, key: 'Secret key', latency: '176' },
]

export const TEAM_MEMBERS = [
  { handle: 'kai.trades', email: 'kai@halomarkets.app', role: 'Owner', hasTwoFactor: true, lastActive: 'Now', isYou: true },
  { handle: 'mira.ops', email: 'mira@halomarkets.app', role: 'Admin', hasTwoFactor: true, lastActive: '2h ago', isYou: false },
  { handle: 'tunde.fin', email: 'tunde@halomarkets.app', role: 'Finance', hasTwoFactor: true, lastActive: '1d ago', isYou: false },
  { handle: 'leo.dev', email: 'leo@halomarkets.app', role: 'Developer', hasTwoFactor: false, lastActive: '20m ago', isYou: false },
  { handle: 'sana.support', email: 'sana@halomarkets.app', role: 'Operator', hasTwoFactor: true, lastActive: '3d ago', isYou: false },
  { handle: 'ivy.audit', email: 'ivy@halomarkets.app', role: 'Viewer', hasTwoFactor: false, lastActive: '9d ago', isYou: false },
]

export const ACCOUNT_SECURITY = [
  { label: 'Passkeys', note: '1 passkey, MacBook Pro', action: '+ Add passkey' },
  { label: 'Authenticator app', note: 'Added Oct 2', status: 'On' },
  { label: 'Recovery codes', note: '8 of 10 left', action: 'Regenerate' },
]

export const SIGN_IN_RULES = ['Require two-step verification', 'Email code', 'Google', 'Passkeys']

export const GOING_LIVE = [
  { label: 'Business details', value: 'Halo Markets Ltd, registered in Portugal' },
  { label: 'Owners and directors', value: '2 people verified' },
  { label: 'Documents', value: 'Certificate of incorporation, proof of address' },
  { label: 'Review', value: 'Approved on Nov 18, 2026' },
]
