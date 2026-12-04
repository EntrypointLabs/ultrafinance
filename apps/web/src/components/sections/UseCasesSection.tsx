import { staggerDelay } from '../../lib/revealTiming'
import type { ReactNode } from 'react'
import { GradientBackdrop, type BackdropPalette } from '../common/GradientBackdrop'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'
import {
  BrokerUsersPanel,
  FundedAccountsPanel,
  LiveFillsPanel,
  McpConnectionPanel,
  TreasuryNetworksPanel,
  UnifiedWalletPanel,
} from '../use-cases/UseCasePanels'

interface UseCase {
  title: string
  description: string
  palette: BackdropPalette
  panel: ReactNode
}

const USE_CASE_ROWS: UseCase[][] = [
  [
    { title: 'Brokers and Neobanks', description: 'Add stocks, crypto and more to the app you already run.', palette: 'p1', panel: <BrokerUsersPanel /> },
    { title: 'Wallets', description: 'One balance per user across every venue.', palette: 'p2', panel: <UnifiedWalletPanel /> },
    { title: 'Trading Apps', description: 'Stream fills and positions into your own terminal.', palette: 'p3', panel: <LiveFillsPanel /> },
  ],
  [
    { title: 'Prop Firms', description: 'Cap leverage by tier and approve every payout.', palette: 'p4', panel: <FundedAccountsPanel /> },
    { title: 'Agent Builders', description: 'Connect any agent through the MCP server.', palette: 'p5', panel: <McpConnectionPanel /> },
    { title: 'Funds and Desks', description: 'Hold the treasury across networks with approvals.', palette: 'p1', panel: <TreasuryNetworksPanel /> },
  ],
]

export function UseCasesSection() {
  return (
    <section className="sec" id="use-cases">
      <SectionHeading eyebrow="Use cases" title="Made for Teams Building on Markets" />
      {USE_CASE_ROWS.map((useCases) => (
        <div key={useCases[0].title} className="ucgrid">
          {useCases.map((useCase, index) => (
            <Reveal key={useCase.title} variant="card" className="uc" delay={staggerDelay(index)}>
              <div className="ucv">
                <GradientBackdrop palette={useCase.palette} />
                {useCase.panel}
              </div>
              <div className="ftxt">
                <h3>{useCase.title}</h3>
                <p>{useCase.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      ))}
    </section>
  )
}
