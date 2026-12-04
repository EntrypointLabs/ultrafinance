import { fixedIconSize } from '../../../lib/iconSizing'
import { ASSET_SPRITES } from '../../../content/sprites'
import { RECENT_ORDERS, type DashboardPageId } from '../../../content/dashboard'
import { Sprite } from '../../common/Sprite'
import { KpiCard, PageHeader, TableRow } from './DashboardBuildingBlocks'
import { VolumeChart } from './VolumeChart'

interface OverviewPageProps {
  pendingTreasuryMoves: number
  pendingAgentRequests: number
  failingWebhooks: number
  onOpenPage: (page: DashboardPageId) => void
  onGoLive: () => void
}

const ORDER_COLUMNS = '1fr .6fr .8fr 1.2fr .9fr 1fr'

export function OverviewPage({ pendingTreasuryMoves, pendingAgentRequests, failingWebhooks, onOpenPage, onGoLive }: OverviewPageProps) {
  return (
    <>
      <PageHeader title="Overview" />
      <div className="g2">
        <div className="card">
          <div className="ch">Needs Attention</div>
          <div className="ar">
            <b>{pendingTreasuryMoves}</b>treasury moves waiting for approval<a onClick={() => onOpenPage('treasury')}>Review</a>
          </div>
          <div className="ar">
            <b>{pendingAgentRequests}</b>agent requests waiting for approval<a onClick={() => onOpenPage('agents')}>Review</a>
          </div>
          {failingWebhooks ? (
            <div className="ar bad">
              <b>{failingWebhooks}</b>webhook endpoint failing<a onClick={() => onOpenPage('hooks')}>Fix</a>
            </div>
          ) : (
            <div className="ar">
              <b>0</b>webhook endpoints failing<a onClick={() => onOpenPage('hooks')}>View</a>
            </div>
          )}
        </div>
        <div className="card">
          <div className="ch">
            Setup<small>5 of 7</small>
          </div>
          <div className="bar">
            <i style={{ width: '71%' }} />
          </div>
          <div className="ar">
            <b>6</b>Invite your team<a onClick={() => onOpenPage('team')}>Start</a>
          </div>
          <div className="ar">
            <b>7</b>Go live<a onClick={onGoLive}>Start</a>
          </div>
        </div>
      </div>
      <div className="kpis">
        <KpiCard label="Volume, 24h (USD)" value="187,430" change="+26.1%" />
        <KpiCard label="Active Users, 24h" value="38" change="+5.6%" />
        <KpiCard label="Fees, 24h (USD)" value="79" change="+26.1%" />
        <KpiCard label="Treasury (USD)" value="50,000" change="+0.4%" comparison="vs 24h ago" />
      </div>
      <div className="g2">
        <div className="card">
          <div className="ch">
            Volume, 30 Days (USD)
            <span className="lgd">
              <span>
                <i style={{ background: '#dcdcd9' }} />
                Perps
              </span>
              <span>
                <i style={{ background: '#3b6ff6' }} />
                Spot
              </span>
            </span>
          </div>
          <div style={{ padding: '10px 12px 8px' }}>
            <VolumeChart />
          </div>
        </div>
        <div className="card">
          <div className="ch">API Health, 24h</div>
          <div className="hl">
            Requests<b className="num">18,420</b>
          </div>
          <div className="hl">
            Error rate (%)<b>1.84</b>
          </div>
          <div className="hl">
            Latency, p50 (ms)<b>41</b>
          </div>
          <div className="hl">
            Failed webhooks<b className={failingWebhooks ? 'bad' : ''}>{failingWebhooks ? 3 : 0}</b>
          </div>
        </div>
      </div>
      <div className="card" style={{ marginTop: 10 }}>
        <div className="ch">Recent Orders</div>
        {RECENT_ORDERS.map((order) => (
          <TableRow key={order.asset} columns={ORDER_COLUMNS}>
            <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Sprite id={ASSET_SPRITES[order.asset]} style={fixedIconSize(20)} />
              <b>{order.asset}</b>
            </span>
            <span className={order.side === 'Buy' ? 'ok' : 'bad'}>{order.side}</span>
            <span className="num">{order.quantity}</span>
            <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <Sprite id={`v-${order.venue}`} style={{ width: 16, height: 16 }} />
              {order.venueName}
            </span>
            <span className="num">{order.price}</span>
            <span className="pend">{order.user}</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
