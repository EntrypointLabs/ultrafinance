import { staggerDelay } from '../../lib/revealTiming'
import type { ReactNode } from 'react'
import { classNames } from '../../lib/classNames'
import { GradientBackdrop, type BackdropPalette } from '../common/GradientBackdrop'
import { CheckIcon, CrossIcon } from '../common/Icons'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

const DO_IT_YOURSELF = [
  'Integrate six venues one by one',
  'Run nodes, RPCs and wallets',
  'Build order books and routing',
  'Hire trading engineers',
  'Write KYC and limits into code',
  'Months before the first trade',
]

const WITH_ULTRAFINANCE = [
  'One API for every asset class',
  'No RPC, wallet or node setup',
  'Order books and routing handled',
  'Your team stays on the frontend',
  'KYC tiers and limits in the dashboard',
  'Live in test mode on day one',
]

interface ComparisonColumnProps {
  title: string
  palette: BackdropPalette
  items: string[]
  icon: ReactNode
  isOurs?: boolean
  index: number
}

function ComparisonColumn({ title, palette, items, icon, isOurs, index }: ComparisonColumnProps) {
  return (
    <Reveal variant="card" className={classNames('ccol', isOurs && 'us-col')} delay={staggerDelay(index)}>
      <div className={classNames('chd us', !isOurs && 'gray')}>
        <GradientBackdrop palette={palette} />
        <span>{title}</span>
      </div>
      {items.map((item) => (
        <div key={item} className="citem">
          {icon}
          {item}
        </div>
      ))}
    </Reveal>
  )
}

export function ComparisonSection() {
  return (
    <section className="sec">
      <SectionHeading eyebrow="Comparison" title="Building It Yourself vs. UltraFinance Platform" />
      <div className="cmp">
        <ComparisonColumn title="On your own" palette="p4" items={DO_IT_YOURSELF} icon={<CrossIcon />} index={0} />
        <ComparisonColumn title="UltraFinance" palette="p2" items={WITH_ULTRAFINANCE} icon={<CheckIcon />} isOurs index={1} />
      </div>
    </section>
  )
}
