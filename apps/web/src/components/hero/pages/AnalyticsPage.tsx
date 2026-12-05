import { ANALYTICS_KPIS } from '../../../content/dashboard'
import { CardHeader, KpiCard, PageHeader, Segments, Switch } from './DashboardBuildingBlocks'
import { StackedBarChart } from './VolumeChart'

const PRODUCT_SERIES = [
  { color: '#dcdcd9', base: 30, spread: 30, growth: 0.5 },
  { color: '#3b6ff6', base: 10, spread: 16, growth: 0 },
  { color: '#8ea8ff', base: 6, spread: 10, growth: 0 },
  { color: '#e9b949', base: 3, spread: 6, growth: 0 },
  { color: '#2fb6a5', base: 2, spread: 5, growth: 0 },
]

const PRODUCT_NAMES = ['Perps', 'Spot', 'Stocks', 'Gold', 'FX']

// AnalyticsPage mirrors the console's Analytics: range, trading figures and volume by product.
export function AnalyticsPage() {
  return (
    <>
      <PageHeader title="Analytics" />
      <div className="ovbar">
        <span className="ph-a">
          <Segments options={['7D', '30D', '90D', '1Y']} selected="30D" />
          <button className="mini" type="button">
            All products
          </button>
          <span className="swl">
            Compare
            <Switch isOn label="Compare" />
          </span>
        </span>
        <Segments options={['Trading', 'Revenue', 'Traders', 'Execution']} selected="Trading" />
      </div>
      <div className="kpis">
        {ANALYTICS_KPIS.map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} change={kpi.change} isDecline={kpi.isDecline} comparison="vs previous 30 days" />
        ))}
      </div>
      <div className="card">
        <CardHeader title="Volume by Product (USD)">
          <span className="lgd">
            {PRODUCT_SERIES.map((layer, index) => (
              <span key={layer.color}>
                <i style={{ background: layer.color }} />
                {PRODUCT_NAMES[index]}
              </span>
            ))}
          </span>
        </CardHeader>
        <p className="sub">Notional traded, by product.</p>
        <div className="chw">
          <StackedBarChart series={PRODUCT_SERIES} seed={7} />
        </div>
      </div>
    </>
  )
}
