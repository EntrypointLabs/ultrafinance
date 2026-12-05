import { AVATARS } from '../../../content/avatars'
import { COPY_STEPS, COPY_SUMMARY, COPY_TRADERS } from '../../../content/dashboard'
import { AvatarIdentity, CardHeader, KpiCard, PageActionButton, PageHeader, StatusDot, TableRow } from './DashboardBuildingBlocks'

const TRADER_COLUMNS = '1.3fr .6fr .9fr .8fr .7fr .7fr .7fr 70px'

// CopyTradingPage mirrors the console's Copy Trading: totals, how a copy is placed and the traders table.
export function CopyTradingPage() {
  return (
    <>
      <PageHeader title="Copy Trading">
        <PageActionButton label="Turn off copy trading" />
      </PageHeader>
      <div className="kpis">
        {COPY_SUMMARY.map((summary) => (
          <KpiCard key={summary.label} label={summary.label} value={summary.value} note={summary.note} />
        ))}
      </div>
      <div className="card">
        <CardHeader title="How a Copy Is Placed" />
        <ol className="steps">
          {COPY_STEPS.map((step, index) => (
            <li key={step.title}>
              <i className="num">0{index + 1}</i>
              <b>{step.title}</b>
              <small>{step.body}</small>
            </li>
          ))}
        </ol>
      </div>
      <div className="card">
        <CardHeader title="Traders" />
        <TableRow columns={TRADER_COLUMNS} isHeader>
          <span>Trader</span>
          <span>Copiers</span>
          <span>Copying (USD)</span>
          <span>Return, 30d (%)</span>
          <span>Drawdown (%)</span>
          <span>Fees (USD)</span>
          <span>Status</span>
          <span />
        </TableRow>
        {COPY_TRADERS.map((trader, index) => (
          <TableRow key={trader.name} columns={TRADER_COLUMNS}>
            <AvatarIdentity avatar={AVATARS[index + 5]} primary={trader.name} secondary={trader.products} />
            <span className="num">{trader.copiers}</span>
            <span className="num">{trader.copying}</span>
            <span className="num ok">{trader.returnPct}</span>
            <span className="num">{trader.drawdown}</span>
            <span className="num">{trader.fees}</span>
            <StatusDot label="Listed" tone="active" />
            <PageActionButton label="Pause" />
          </TableRow>
        ))}
      </div>
    </>
  )
}
