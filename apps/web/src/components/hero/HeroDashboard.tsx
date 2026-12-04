import { useRef, useState, type ReactNode, type Ref } from 'react'
import { flushSync } from 'react-dom'
import {
  DASHBOARD_NAV_GROUPS,
  INITIAL_AGENTS,
  INITIAL_AGENT_REQUESTS,
  INITIAL_TREASURY_MOVES,
  INITIAL_WEBHOOKS,
  type ApprovalDecision,
  type DashboardPageId,
  type Environment,
} from '../../content/dashboard'
import { classNames } from '../../lib/classNames'
import { BrandName } from '../common/BrandName'
import { DashboardNavButton } from './DashboardNavButton'
import { EnvironmentToggle } from './EnvironmentToggle'
import { AgentsPage } from './pages/AgentsPage'
import { ApiKeysPage } from './pages/ApiKeysPage'
import { McpServerPage } from './pages/McpServerPage'
import { OverviewPage } from './pages/OverviewPage'
import { PoliciesPage } from './pages/PoliciesPage'
import { TeamPage } from './pages/TeamPage'
import { TreasuryPage } from './pages/TreasuryPage'
import { UsersPage } from './pages/UsersPage'
import { WebhooksPage } from './pages/WebhooksPage'

const ALL_NAV_ITEMS = DASHBOARD_NAV_GROUPS.flatMap((group) => group.items)

type Decision = Exclude<ApprovalDecision, ''>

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

  function centerMobileTab(page: DashboardPageId) {
    const tabs = mobileTabsRef.current
    const tab = mobileTabRefs.current.get(page)
    if (!tabs || !tab || getComputedStyle(tabs).display === 'none') return
    tabs.scrollTo({ left: tab.offsetLeft - tabs.clientWidth / 2 + tab.offsetWidth / 2, behavior: 'smooth' })
  }

  function openPage(page: DashboardPageId) {
    flushSync(() => setActivePage(page))
    centerMobileTab(page)
  }

  function decideTreasuryMove(moveIndex: number, decision: Decision) {
    setTreasuryMoves((moves) => moves.map((move, index) => (index === moveIndex ? { ...move, decision } : move)))
  }

  function decideAgentRequest(requestIndex: number, decision: Decision) {
    setAgentRequests((requests) => requests.map((request, index) => (index === requestIndex ? { ...request, decision } : request)))
  }

  function toggleAgentPaused(agentIndex: number) {
    setAgents((current) => current.map((agent, index) => (index === agentIndex ? { ...agent, isActive: !agent.isActive } : agent)))
  }

  function retryWebhook(webhookIndex: number) {
    setWebhooks((current) =>
      current.map((webhook, index) => (index === webhookIndex ? { ...webhook, isHealthy: true, successRate: '100.0' } : webhook)),
    )
  }

  function renderActivePage() {
    switch (activePage) {
      case 'overview':
        return (
          <OverviewPage
            pendingTreasuryMoves={pendingTreasuryMoves}
            pendingAgentRequests={pendingAgentRequests}
            failingWebhooks={failingWebhooks}
            onOpenPage={openPage}
            onGoLive={() => setEnvironment('live')}
          />
        )
      case 'users':
        return <UsersPage />
      case 'treasury':
        return <TreasuryPage moves={treasuryMoves} onDecide={decideTreasuryMove} />
      case 'policies':
        return <PoliciesPage />
      case 'agents':
        return (
          <AgentsPage
            requests={agentRequests}
            agents={agents}
            onDecideRequest={decideAgentRequest}
            onToggleAgentPaused={toggleAgentPaused}
          />
        )
      case 'mcp':
        return <McpServerPage />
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
      case 'team':
        return <TeamPage />
    }
  }

  return (
    <div ref={ref} className={classNames('dash', environment === 'live' && 'live')} id="dash">
      <aside className="sb" id="sb">
        <span className="brand">
          <BrandName />
        </span>
        <div className="org">
          <i>H</i>
          <div>
            <b>Halo Markets</b>
            <small>kai.trades, Owner</small>
          </div>
        </div>
        <EnvironmentToggle environment={environment} onChange={setEnvironment} />
        <div id="navlist">
          {DASHBOARD_NAV_GROUPS.map((group) => (
            <NavGroup key={group.title} title={group.title}>
              {group.items.map((item) => (
                <DashboardNavButton
                  key={item.page}
                  item={item}
                  isActive={item.page === activePage}
                  badgeCount={badgeCounts[item.page] ?? 0}
                  onSelect={() => openPage(item.page)}
                />
              ))}
            </NavGroup>
          ))}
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
        <div className="banner">Test mode</div>
        <div className="mb" id="mb">
          {renderActivePage()}
        </div>
      </div>
    </div>
  )
}

function NavGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className="sg">{title}</div>
      {children}
    </>
  )
}
