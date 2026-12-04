import { MCP_TOOLS } from '../../../content/dashboard'
import { MCP_SERVER_URL } from '../../../lib/links'
import { PageHeader, TableRow } from './DashboardBuildingBlocks'

const TOOL_COLUMNS = '1fr 1.6fr .5fr .5fr'

function ConnectionDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="kv">
      <span>{label}</span>
      <code>{value}</code>
    </div>
  )
}

export function McpServerPage() {
  return (
    <>
      <PageHeader title="MCP Server" />
      <div className="card">
        <div className="ch">Connection</div>
        <ConnectionDetail label="Server URL" value={MCP_SERVER_URL} />
        <ConnectionDetail label="Transport" value="Streamable HTTP" />
        <ConnectionDetail label="Authentication" value="OAuth or agent key" />
      </div>
      <div className="card" style={{ marginTop: 10 }}>
        <div className="ch">Tools</div>
        <TableRow columns={TOOL_COLUMNS} isHeader>
          <span>Tool</span>
          <span>What it does</span>
          <span>Access</span>
          <span>Enabled</span>
        </TableRow>
        {MCP_TOOLS.map((tool) => (
          <TableRow key={tool.name} columns={TOOL_COLUMNS}>
            <span style={{ fontFamily: 'var(--gm)', fontSize: 11, color: 'var(--text)' }}>{tool.name}</span>
            <span>{tool.description}</span>
            <span>Read</span>
            <span className="ok">On</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
