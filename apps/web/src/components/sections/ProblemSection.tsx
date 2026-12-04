import { staggerDelay } from '../../lib/revealTiming'
import type { ReactNode } from 'react'
import { GradientBackdrop, type BackdropPalette } from '../common/GradientBackdrop'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'
import { InfrastructureStackDiagram } from '../problem/InfrastructureStackDiagram'
import { UnfilledRolesDiagram } from '../problem/UnfilledRolesDiagram'
import { VenueSprawlDiagram } from '../problem/VenueSprawlDiagram'

const PROBLEMS: Array<{ title: string; palette: BackdropPalette; diagram: ReactNode }> = [
  { title: 'Six Venues, Six Integrations', palette: 'p1', diagram: <VenueSprawlDiagram /> },
  { title: 'Nodes, RPCs and Wallets to Run', palette: 'p2', diagram: <InfrastructureStackDiagram /> },
  { title: 'Trading Engineers to Hire', palette: 'p3', diagram: <UnfilledRolesDiagram /> },
]

export function ProblemSection() {
  return (
    <section className="sec">
      <SectionHeading eyebrow="Problem" title="Adding Trading Means Building an Exchange Stack" />
      <div className="row3">
        {PROBLEMS.map((problem, index) => (
          <Reveal key={problem.title} variant="card" className="fcard" delay={staggerDelay(index)}>
            <div className="pvis">
              <GradientBackdrop palette={problem.palette} />
              <div className="panel">{problem.diagram}</div>
            </div>
            <div className="ftxt">
              <h3>{problem.title}</h3>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
