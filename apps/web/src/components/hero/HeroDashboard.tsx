import { useRef, useState, type Ref } from 'react'
import { flushSync } from 'react-dom'
import {
  DASHBOARD_NAV_GROUPS,
  INITIAL_AGENTS,
  INITIAL_AGENT_REQUESTS,
  INITIAL_TREASURY_MOVES,
  INITIAL_WEBHOOKS,
  ORGANIZATION,
  type ApprovalDecision,
  type DashboardPageId,
  type Environment,
} from '../../content/dashboard'
import { classNames } from '../../lib/classNames'
import { BrandMark } from '../common/BrandName'
import { DashboardIcon } from './DashboardIcon'
import { DashboardNavButton } from './DashboardNavButton'
import { EnvironmentToggle } from './EnvironmentToggle'
import { InfoMark } from './pages/DashboardBuildingBlocks'
import { AgentsPage } from './pages/AgentsPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { ApiKeysPage } from './pages/ApiKeysPage'
import { CopyTradingPage } from './pages/CopyTradingPage'
import { LogsPage } from './pages/LogsPage'
import { MarketsPage } from './pages/MarketsPage'
import { McpServerPage } from './pages/McpServerPage'
import { OverviewPage } from './pages/OverviewPage'
import { PoliciesPage } from './pages/PoliciesPage'
import { SecurityPage } from './pages/SecurityPage'
import { SettingsPage } from './pages/SettingsPage'
import { TeamPage } from './pages/TeamPage'
import { TreasuryPage } from './pages/TreasuryPage'
import { UiKitsPage } from './pages/UiKitsPage'
import { UsersPage } from './pages/UsersPage'
import { WebhooksPage } from './pages/WebhooksPage'

const ALL_NAV_ITEMS = DASHBOARD_NAV_GROUPS.flatMap((group) => group.items)

// Decision is a made approval decision, never the empty waiting state.
type Decision = Exclude<ApprovalDecision, ''>

// HeroDashboard draws the interactive mock of the UltraFinance Platform console shown in the hero.
export function HeroDashboard({ ref }: { ref?: Ref<HTMLDivElement> }) {
  const [activePage, setActivePage] = useState<DashboardPageId>('overview')
  const [environment, setEnvironment] = useState<Environment>('test')
  const [treasuryMoves, setTreasuryMoves] = useState(INITIAL_TREASURY_MOVES)
  const [agentRequests, setAgentRequests] = useState(INITIAL_AGENT_REQUESTS)
  const [agents, setAgents] = useState(INITIAL_AGENTS)
  const [webhooks, setWebhooks] = useState(INITIAL_WEBHOOKS)
  const [isSecretKeyRevealed, setIsSecretKeyRevealed] = useState(false)
  const mobileTabsRef = useRef<HTMLDivElement>(null)
  const mobileTabRefs = useRef(new Map<DashboardPageId, HTMLButtonElement>())

  const pendingTreasuryMoves = treasuryMoves.filter((move) => !move.decision).length
  const pendingAgentRequests = agentRequests.filter((request) => !request.decision).length
  const failingWebhooks = webhooks.filter((webhook) => !webhook.isHealthy).length
  const badgeCounts: Partial<Record<DashboardPageId, number>> = {
    treasury: pendingTreasuryMoves,
    agents: pendingAgentRequests,
    hooks: failingWebhooks,
  }

  // centerMobileTab scrolls the narrow-screen tab strip so the chosen tab sits in the middle.
  function centerMobileTab(page: DashboardPageId) {
    const tabs = mobileTabsRef.current
    const tab = mobileTabRefs.current.get(page)
    if (!tabs || !tab || getComputedStyle(tabs).display === 'none') return
    tabs.scrollTo({ left: tab.offsetLeft - tabs.clientWidth / 2 + tab.offsetWidth / 2, behavior: 'smooth' })
  }

  // openPage shows the chosen page and brings its tab into view.
  function openPage(page: DashboardPageId) {
    flushSync(() => setActivePage(page))
    centerMobileTab(page)
  }

  // decideTreasuryMove records an approve or reject on one treasury move.
  function decideTreasuryMove(moveIndex: number, decision: Decision) {
    setTreasuryMoves((moves) => moves.map((move, index) => (index === moveIndex ? { ...move, decision } : move)))
  }

  // decideAgentRequest records an approve or reject on one agent request.
  function decideAgentRequest(requestIndex: number, decision: Decision) {
    setAgentRequests((requests) => requests.map((request, index) => (index === requestIndex ? { ...request, decision } : request)))
  }

  // toggleAgentPaused pauses a running agent or resumes a paused one.
  function toggleAgentPaused(agentIndex: number) {
    setAgents((current) => current.map((agent, index) => (index === agentIndex ? { ...agent, isActive: !agent.isActive } : agent)))
  }

  // retryWebhook marks a failing endpoint as healthy again.
  function retryWebhook(webhookIndex: number) {
    setWebhooks((current) =>
      current.map((webhook, index) => (index === webhookIndex ? { ...webhook, isHealthy: true, successRate: '100.0' } : webhook)),
    )
  }

  // renderActivePage draws the page picked in the sidebar.
  function renderActivePage() {
    switch (activePage) {
      case 'overview':
        return (
          <OverviewPage
            pendingTreasuryMoves={pendingTreasuryMoves}
            pendingAgentRequests={pendingAgentRequests}
            failingWebhooks={failingWebhooks}
            onOpenPage={openPage}
          />
        )
      case 'analytics':
        return <AnalyticsPage />
      case 'markets':
        return <MarketsPage />
      case 'users':
        return <UsersPage />
      case 'treasury':
        return <TreasuryPage moves={treasuryMoves} onDecide={decideTreasuryMove} />
      case 'policies':
        return <PoliciesPage />
      case 'copy':
        return <CopyTradingPage />
      case 'agents':
        return (
          <AgentsPage requests={agentRequests} agents={agents} onDecideRequest={decideAgentRequest} onToggleAgentPaused={toggleAgentPaused} />
        )
      case 'mcp':
        return <McpServerPage />
      case 'kits':
        return <UiKitsPage />
      case 'keys':
        return (
          <ApiKeysPage
            environment={environment}
            isSecretKeyRevealed={isSecretKeyRevealed}
            onToggleSecretKey={() => setIsSecretKeyRevealed((isRevealed) => !isRevealed)}
          />
        )
      case 'hooks':
        return <WebhooksPage webhooks={webhooks} onRetry={retryWebhook} />
      case 'logs':
        return <LogsPage />
      case 'team':
        return <TeamPage />
      case 'security':
        return <SecurityPage />
      case 'settings':
        return <SettingsPage />
    }
  }

  return (
    <div ref={ref} className={classNames('dash', environment === 'live' && 'live')} id="dash">
      <aside className="sb" id="sb" aria-label="UltraFinance Platform">
        <span className="brand">
          <BrandMark />
          <b>UltraFinance Platform</b>
        </span>
        <button type="button" className="org">
          <img src={ORGANIZATION.logo} alt="" />
          <span>
            <b>{ORGANIZATION.name}</b>
            <small>{ORGANIZATION.who}</small>
          </span>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m7 9 5-5 5 5M7 15l5 5 5-5" />
          </svg>
        </button>
        <EnvironmentToggle environment={environment} onChange={setEnvironment} />
        <nav className="sbn" id="navlist">
          {DASHBOARD_NAV_GROUPS.map((group) => (
            <div className="ng" key={group.title}>
              <div className="sg">{group.title}</div>
              {group.items.map((item) => (
                <DashboardNavButton
                  key={item.page}
                  item={item}
                  isActive={item.page === activePage}
                  badgeCount={badgeCounts[item.page] ?? 0}
                  onSelect={() => openPage(item.page)}
                />
              ))}
            </div>
          ))}
        </nav>
        <div className="sbf">
          <button type="button" className="ni">
            <DashboardIcon name="reference" />
            <span>API reference</span>
            <DashboardIcon name="external" />
          </button>
        </div>
      </aside>
      <div className="main">
        <div className="mtabs" id="mtabs" ref={mobileTabsRef}>
          <EnvironmentToggle environment={environment} onChange={setEnvironment} />
          {ALL_NAV_ITEMS.map((item) => (
            <DashboardNavButton
              key={item.page}
              ref={(tab) => {
                if (tab) mobileTabRefs.current.set(item.page, tab)
                else mobileTabRefs.current.delete(item.page)
              }}
              item={item}
              isActive={item.page === activePage}
              badgeCount={badgeCounts[item.page] ?? 0}
              onSelect={() => openPage(item.page)}
            />
          ))}
        </div>
        <div className="banner">
          Test mode
          <InfoMark />
        </div>
        <div className="mb" id="mb">
          {renderActivePage()}
        </div>
      </div>
    </div>
  )
}
