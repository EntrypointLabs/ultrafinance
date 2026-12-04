import type { Agent, AgentRequest, ApprovalDecision } from '../../../content/dashboard'
import { formatUsd } from '../../../lib/formatting'
import { ApprovalActions, PageActionButton, PageHeader, PrimaryWithSecondary, TableRow } from './DashboardBuildingBlocks'

const REQUEST_COLUMNS = '1.2fr 1.6fr .8fr auto'
const AGENT_COLUMNS = '1.3fr .9fr .6fr 1.4fr auto'

interface AgentsPageProps {
  requests: AgentRequest[]
  agents: Agent[]
  onDecideRequest: (requestIndex: number, decision: Exclude<ApprovalDecision, ''>) => void
  onToggleAgentPaused: (agentIndex: number) => void
}

export function AgentsPage({ requests, agents, onDecideRequest, onToggleAgentPaused }: AgentsPageProps) {
  return (
    <>
      <PageHeader title="Agents">
        <PageActionButton label="Create agent" isPrimary />
      </PageHeader>
      <div className="card">
        <div className="ch">Waiting for Approval</div>
        {requests.map((request, index) => (
          <TableRow key={request.agent} columns={REQUEST_COLUMNS}>
            <PrimaryWithSecondary primary={request.agent} secondary={request.sponsor} />
            <span>{request.request}</span>
            <span className="num">{request.amount}</span>
            <ApprovalActions decision={request.decision} gap={6} onDecide={(decision) => onDecideRequest(index, decision)} />
          </TableRow>
        ))}
      </div>
      <div className="card" style={{ marginTop: 10 }}>
        <TableRow columns={AGENT_COLUMNS} isHeader>
          <span>Agent</span>
          <span>Sponsor</span>
          <span>Status</span>
          <span>Used today (USD)</span>
          <span />
        </TableRow>
        {agents.map((agent, index) => (
          <TableRow key={agent.name} columns={AGENT_COLUMNS}>
            <PrimaryWithSecondary primary={agent.name} secondary={agent.purpose} />
            <span>{agent.sponsor}</span>
            <span className={agent.isActive ? 'ok' : 'pend'}>{agent.isActive ? 'Active' : 'Paused'}</span>
            <span className="uw num">
              <i>
                <b style={{ width: `${agent.dailyLimit ? (agent.usedToday / agent.dailyLimit) * 100 : 0}%` }} />
              </i>
              {formatUsd(agent.usedToday)} of {formatUsd(agent.dailyLimit)}
            </span>
            <button className="mini" type="button" onClick={() => onToggleAgentPaused(index)}>
              {agent.isActive ? 'Pause' : 'Resume'}
            </button>
          </TableRow>
        ))}
      </div>
    </>
  )
}
