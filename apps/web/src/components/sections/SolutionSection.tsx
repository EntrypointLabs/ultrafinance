import { staggerDelay } from '../../lib/revealTiming'
import type { ReactNode } from 'react'
import { GradientBackdrop, type BackdropPalette } from '../common/GradientBackdrop'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'
import { ApiKeysPanel } from '../solution/ApiKeysPanel'
import { BestPricePanel } from '../solution/BestPricePanel'
import { KycTiersPanel } from '../solution/KycTiersPanel'
import { MarketsPanel } from '../solution/MarketsPanel'
import { WalletsPanel } from '../solution/WalletsPanel'

interface Capability {
  title: string
  description: string
  palette: BackdropPalette
  panel: ReactNode
}

const FIRST_ROW: Capability[] = [
  {
    title: 'Every Asset Class',
    description: 'Crypto, stocks, indices, commodities and forex, as spot or perps, through the same endpoints.',
    palette: 'p1',
    panel: <MarketsPanel />,
  },
  {
    title: 'Best Price Across Venues',
    description: 'Every order is priced across connected venues, fees included, then sent where the fill is best.',
    palette: 'p2',
    panel: <BestPricePanel />,
  },
  {
    title: 'Test and Live Environments',
    description: 'Build against simulated order books with test keys, then switch the same integration to live.',
    palette: 'p3',
    panel: <ApiKeysPanel />,
  },
]

const SECOND_ROW: Capability[] = [
  {
    title: 'No Wallets, Nodes or RPCs to Run',
    description: 'We hold the wallets and run the infrastructure across networks. You never touch a node or a private key.',
    palette: 'p4',
    panel: <WalletsPanel />,
  },
  {
    title: 'KYC Tiers and Policies',
    description: 'Decide what each verification tier can trade and how much it can withdraw per day.',
    palette: 'p5',
    panel: <KycTiersPanel />,
  },
]

function CapabilityRow({ className, capabilities }: { className: string; capabilities: Capability[] }) {
  return (
    <div className={className}>
      {capabilities.map((capability, index) => (
        <Reveal key={capability.title} variant="card" className="fcard" delay={staggerDelay(index)}>
          <div className="fvis">
            <GradientBackdrop palette={capability.palette} />
            {capability.panel}
          </div>
          <div className="ftxt">
            <h3>{capability.title}</h3>
            <p>{capability.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export function SolutionSection() {
  return (
    <section className="sec" id="features">
      <SectionHeading eyebrow="Solution" title="We Run the Stack. You Ship the Frontend." />
      <div className="bento">
        <CapabilityRow className="brow r1" capabilities={FIRST_ROW} />
        <CapabilityRow className="brow r2" capabilities={SECOND_ROW} />
      </div>
    </section>
  )
}
