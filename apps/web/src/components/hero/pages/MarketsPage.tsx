import { fixedIconSize } from '../../../lib/iconSizing'
import { ASSET_SPRITES } from '../../../content/sprites'
import { LISTED_MARKETS, PRODUCT_ROUTING } from '../../../content/dashboard'
import { Sprite } from '../../common/Sprite'
import { CardHeader, PageHeader, PrimaryWithSecondary, Segments, Switch, TableRow, VenueLogos } from './DashboardBuildingBlocks'

const ROUTING_COLUMNS = '1.4fr 1.3fr .8fr .9fr 36px'
const MARKET_COLUMNS = '1.5fr .8fr 1fr .9fr .9fr 50px'

// MarketsPage mirrors the console's Markets: venue routing per product and the listed markets table.
export function MarketsPage() {
  return (
    <>
      <PageHeader title="Markets" />
      <div className="card">
        <CardHeader title="Venue by Product" />
        {PRODUCT_ROUTING.map((product) => (
          <TableRow key={product.name} columns={ROUTING_COLUMNS} minHeight={52} isMuted={!product.isOn}>
            <PrimaryWithSecondary primary={product.name} secondary={product.description} />
            <VenueLogos venues={product.venues} />
            <span className="pend">{product.listed}</span>
            <button className="mini" type="button">
              Smart routing
            </button>
            <Switch isOn={product.isOn} label={`${product.name} listed`} />
          </TableRow>
        ))}
      </div>
      <div className="card">
        <CardHeader title="Markets">
          <Segments options={['Perps', 'Spot', 'Stocks', 'Gold', 'FX']} selected="Perps" />
        </CardHeader>
        <TableRow columns={MARKET_COLUMNS} isHeader>
          <span>Market</span>
          <span>Asset Class</span>
          <span>Venues</span>
          <span>Max Leverage (x)</span>
          <span>24h Volume (USD)</span>
          <span>Listed</span>
        </TableRow>
        {LISTED_MARKETS.map((market) => (
          <TableRow key={market.symbol} columns={MARKET_COLUMNS}>
            <span className="idn">
              <Sprite id={ASSET_SPRITES[market.asset]} style={fixedIconSize(24)} />
              <PrimaryWithSecondary primary={market.symbol} secondary={market.name} />
            </span>
            <span>{market.assetClass}</span>
            <VenueLogos venues={['binance', 'okx', 'hyperliquid', 'lighter', 'variational']} extra="+1" />
            <span className="num">{market.maxLeverage}</span>
            <span className="num">{market.volume}</span>
            <Switch isOn label={`${market.symbol} listed`} />
          </TableRow>
        ))}
      </div>
    </>
  )
}
