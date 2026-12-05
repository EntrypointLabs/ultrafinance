import { MCP_CLIENTS, MCP_CONNECTION } from '../../../content/dashboard'
import { MCP_SERVER_URL } from '../../../lib/links'
import { CardHeader, PageActionButton, PageHeader, Segments } from './DashboardBuildingBlocks'

const CLAUDE_SETUP = `Settings > Connectors > Add custom connector

Name  UltraFinance
URL   ${MCP_SERVER_URL}

Sign in, then pick the agent this connection acts as.`

// McpServerPage mirrors the console's MCP Server: connection details and how to connect a client.
export function McpServerPage() {
  return (
    <>
      <PageHeader title="MCP Server" />
      <div className="card">
        <CardHeader title="Connection" />
        <div className="kv">
          <span>Server URL</span>
          <code>{MCP_SERVER_URL}</code>
        </div>
        {MCP_CONNECTION.map((detail) => (
          <div className="kv" key={detail.label}>
            <span>{detail.label}</span>
            <b>{detail.value}</b>
          </div>
        ))}
      </div>
      <div className="card">
        <CardHeader title="Connect a Client">
          <Segments options={MCP_CLIENTS} selected="Claude" />
        </CardHeader>
        <pre className="code">{CLAUDE_SETUP}</pre>
      </div>
      <div className="card">
        <CardHeader title="Tools">
          <PageActionButton label="Edit" />
        </CardHeader>
      </div>
    </>
  )
}
