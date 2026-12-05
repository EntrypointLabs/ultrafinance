import type { Agent, AgentRequest, ApprovalDecision } from '../../../content/dashboard'
import { formatUsd } from '../../../lib/formatting'
import { ApprovalActions, CardHeader, PageActionButton, PageHeader, PrimaryWithSecondary, StatusDot, TableRow } from './DashboardBuildingBlocks'

const REQUEST_COLUMNS = '1.1fr 1.6fr .7fr .5fr 240px'
const AGENT_COLUMNS = '1.2fr .8fr .6fr 1.3fr .6fr 80px'

// AgentsPageProps are the waiting requests, the agents and the handlers that change them.
interface AgentsPageProps {
  requests: AgentRequest[]
  agents: Agent[]
  onDecideRequest: (requestIndex: number, decision: Exclude<ApprovalDecision, ''>) => void
  onToggleAgentPaused: (agentIndex: number) => void
}

// AgentsPage mirrors the console's Agents: requests waiting for approval and the agents table.
export function AgentsPage({ requests, agents, onDecideRequest, onToggleAgentPaused }: AgentsPageProps) {
  return (
    <>
      <PageHeader title="Agents">
        <PageActionButton label="Pause all agents" />
        <PageActionButton label="+ Create agent" isPrimary />
      </PageHeader>
      <div className="card">
        <CardHeader title="Waiting for Approval" />
        <TableRow columns={REQUEST_COLUMNS} isHeader>
          <span>Agent</span>
          <span>Request</span>
          <span>Amount (USD)</span>
          <span>Expires In</span>
          <span>Actions</span>
        </TableRow>
        {requests.map((request, index) => (
          <TableRow key={request.agent} columns={REQUEST_COLUMNS} minHeight={56}>
            <PrimaryWithSecondary primary={request.agent} secondary={request.sponsor} />
            <PrimaryWithSecondary primary={request.kind} secondary={request.request} />
            <span className="num">{request.amount}</span>
            <span className="num pend">{request.expiresIn}</span>
            <ApprovalActions
              decision={request.decision}
              canApprove={!request.needsAnotherApprover}
              onDecide={(decision) => onDecideRequest(index, decision)}
            />
          </TableRow>
        ))}
      </div>
      <div className="card">
        <CardHeader title="Agents" />
        <TableRow columns={AGENT_COLUMNS} isHeader>
          <span>Agent</span>
          <span>Sponsor</span>
          <span>Status</span>
          <span>Used Today (USD)</span>
          <span>Last Active</span>
          <span>Actions</span>
        </TableRow>
        {agents.map((agent, index) => (
          <TableRow key={agent.name} columns={AGENT_COLUMNS}>
            <PrimaryWithSecondary primary={agent.name} secondary={agent.purpose} />
            <span>{agent.sponsor}</span>
            {agent.isActive ? <StatusDot label="Active" tone="active" /> : <StatusDot label="Paused" tone="off" />}
            <span className="uw num">
              <i>
                <b style={{ width: `${agent.dailyLimit ? (agent.usedToday / agent.dailyLimit) * 100 : 0}%` }} />
              </i>
              {formatUsd(agent.usedToday)} of {formatUsd(agent.dailyLimit)}
            </span>
            <span className="pend">{agent.lastActive}</span>
            <button className="mini" type="button" onClick={() => onToggleAgentPaused(index)}>
              {agent.isActive ? 'Pause' : 'Resume'}
            </button>
          </TableRow>
        ))}
      </div>
    </>
  )
}
