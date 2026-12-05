import { REQUEST_LOGS } from '../../../content/dashboard'
import { classNames } from '../../../lib/classNames'
import { PageHeader, Segments, Switch, TableRow } from './DashboardBuildingBlocks'

const LOG_COLUMNS = '1fr .5fr 1.8fr .5fr 1fr .7fr'

// LogsPage mirrors the console's Logs: the request log with method, status, key and latency.
export function LogsPage() {
  return (
    <>
      <PageHeader title="Logs">
        <span className="swl">
          Errors only
          <Switch isOn={false} label="Errors only" />
        </span>
        <Segments options={['Requests', 'Audit trail']} selected="Requests" />
      </PageHeader>
      <div className="card">
        <TableRow columns={LOG_COLUMNS} isHeader>
          <span>Time</span>
          <span>Method</span>
          <span>Path</span>
          <span>Status</span>
          <span>Key</span>
          <span>Latency (ms)</span>
        </TableRow>
        {REQUEST_LOGS.map((log) => (
          <TableRow key={log.time} columns={LOG_COLUMNS} minHeight={40}>
            <span className="num pend">{log.time}</span>
            <span className={classNames('meth', log.method === 'GET' && 'get')}>{log.method}</span>
            <code className="mono">{log.path}</code>
            <span>
              <em className={classNames('code', log.status >= 500 && 'bad')}>{log.status}</em>
            </span>
            <span>{log.key}</span>
            <span className="num">{log.latency}</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
