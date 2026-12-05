import { API_HEALTH, OVERVIEW_KPIS, type DashboardPageId } from '../../../content/dashboard'
import { CardHeader, KpiCard, PageHeader, Segments } from './DashboardBuildingBlocks'
import { StackedBarChart } from './VolumeChart'

// OverviewPageProps are the live counts the attention list shows and the way to jump to a page.
interface OverviewPageProps {
  pendingTreasuryMoves: number
  pendingAgentRequests: number
  failingWebhooks: number
  onOpenPage: (page: DashboardPageId) => void
}

const VOLUME_SERIES = [
  { color: '#dcdcd9', base: 40, spread: 45, growth: 0.6 },
  { color: '#3b6ff6', base: 10, spread: 22, growth: 0 },
]

// OverviewPage mirrors the console's Overview: attention list, setup, 24h figures, volume and API health.
export function OverviewPage({ pendingTreasuryMoves, pendingAgentRequests, failingWebhooks, onOpenPage }: OverviewPageProps) {
  return (
    <>
      <PageHeader title="Overview" />
      <div className="g2">
        <div className="card">
          <CardHeader title="Needs Attention" />
          <div className="ar">
            <b>{pendingTreasuryMoves}</b>treasury moves waiting for approval<a onClick={() => onOpenPage('treasury')}>Review</a>
          </div>
          <div className="ar">
            <b>{pendingAgentRequests}</b>agent requests waiting for approval<a onClick={() => onOpenPage('agents')}>Review</a>
          </div>
          <div className={failingWebhooks ? 'ar bad' : 'ar'}>
            <b>{failingWebhooks}</b>
            {failingWebhooks ? 'webhook endpoint failing' : 'webhook endpoints failing'}
            <a onClick={() => onOpenPage('hooks')}>{failingWebhooks ? 'Fix' : 'View'}</a>
          </div>
        </div>
        <div className="card">
          <CardHeader title="Setup">
            <small>5 of 7</small>
          </CardHeader>
          <div className="bar">
            <i style={{ width: '71%' }} />
          </div>
          <div className="ar">
            <b>5</b>Review user policies<a onClick={() => onOpenPage('policies')}>Start</a>
          </div>
          <div className="ar">
            <b>6</b>Invite your team<a onClick={() => onOpenPage('team')}>Start</a>
          </div>
        </div>
      </div>
      <div className="ovbar">
        <span>Perps and spot</span>
        <Segments options={['All', 'Perps', 'Spot']} selected="All" />
      </div>
      <div className="kpis">
        {OVERVIEW_KPIS.map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} change={kpi.change} comparison={kpi.comparison}>
            <span className="spb">
              <i style={{ flex: kpi.split }} />
              <i className="s" style={{ flex: 100 - kpi.split }} />
            </span>
            <span>{kpi.note}</span>
          </KpiCard>
        ))}
      </div>
      <div className="g2">
        <div className="card">
          <CardHeader title="Volume, 30 Days (USD)">
            <span className="lgd">
              <span>
                <i style={{ background: '#dcdcd9' }} />
                Perps
              </span>
              <span>
                <i style={{ background: '#3b6ff6' }} />
                Spot
              </span>
              <b>$4.36M</b>
            </span>
          </CardHeader>
          <div className="chw">
            <StackedBarChart series={VOLUME_SERIES} seed={19} />
          </div>
        </div>
        <div className="card">
          <CardHeader title="API Health, 24h">
            <a className="lnk" onClick={() => onOpenPage('logs')}>
              View logs
            </a>
          </CardHeader>
          <dl className="stats">
            {API_HEALTH.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd className="num">{stat.value}</dd>
              </div>
            ))}
            <div>
              <dt>Failed Webhooks, 24h</dt>
              <dd className={failingWebhooks ? 'num bad' : 'num'}>{failingWebhooks ? 3 : 0}</dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  )
}
