import { staggerDelay } from '../../lib/revealTiming'
import type { ReactNode } from 'react'
import type { VenueId } from '../../content/venues'
import { PLATFORM_URL } from '../../lib/links'
import { GradientBackdrop, type BackdropPalette } from '../common/GradientBackdrop'
import { ArrowRightIcon } from '../common/Icons'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'
import { VenueLogo } from '../common/Sprite'

function ModeTabs({ options, selected }: { options: string[]; selected: string }) {
  return (
    <div className="seg3">
      {options.map((option) => (
        <span key={option} className={option === selected ? 'on' : undefined}>
          {option}
        </span>
      ))}
    </div>
  )
}

function CreateOrganizationPreview() {
  return (
    <>
      <h5>Your Organization</h5>
      <span className="lbl2">Organization name</span>
      <div className="fld">Halo Markets</div>
      <span className="lbl2">Products</span>
      <ModeTabs options={['Perps and Spot', 'Perps', 'Spot']} selected="Perps and Spot" />
      <div
        className="fld"
        style={{ justifyContent: 'center', background: 'var(--c-up)', borderColor: 'var(--c-up)', color: '#fff', fontWeight: 500 }}
      >
        Continue
      </div>
    </>
  )
}

function TestModePreview() {
  return (
    <>
      <div className="bn">Test mode</div>
      <ModeTabs options={['Test', 'Live']} selected="Test" />
      <span className="lbl2">Secret key</span>
      <div className="fld code">sk_test_••••••••c81b</div>
      <div className="ok-l" style={{ marginBottom: 12 }}>
        <span className="live-dot" />
        Simulated order books
      </div>
      <span className="lbl2">Webhook endpoint</span>
      <div className="fld code">api.halomarkets.app/hooks</div>
    </>
  )
}

const CONNECTED_VENUES: Array<{ id: VenueId; name: string }> = [
  { id: 'binance', name: 'Binance' },
  { id: 'okx', name: 'OKX' },
  { id: 'hyperliquid', name: 'Hyperliquid' },
  { id: 'lighter', name: 'Lighter' },
]

function GoLivePreview() {
  return (
    <>
      <ModeTabs options={['Test', 'Live']} selected="Live" />
      {CONNECTED_VENUES.map((venue) => (
        <div key={venue.id} className="vr">
          <VenueLogo venue={venue.id} sizePx={20} />
          {venue.name}
          <em>Connected</em>
        </div>
      ))}
    </>
  )
}

const STEPS: Array<{ title: string; palette: BackdropPalette; panelId: string; preview: ReactNode }> = [
  { title: 'Create Your Organization', palette: 'p4', panelId: 'sd1', preview: <CreateOrganizationPreview /> },
  { title: 'Build in Test Mode', palette: 'p5', panelId: 'sd2', preview: <TestModePreview /> },
  { title: 'Switch to Live', palette: 'p1', panelId: 'sd3', preview: <GoLivePreview /> },
]

export function HowItWorksSection() {
  return (
    <section className="sec" id="how-it-works">
      <SectionHeading eyebrow="How it works" title="Go Live in Three Steps" />
      <div className="row3">
        {STEPS.map((step, index) => (
          <Reveal key={step.title} variant="card" className="bcard" delay={staggerDelay(index)}>
            <div className="bvis">
              <GradientBackdrop palette={step.palette} />
              <div className="panel sd" id={step.panelId}>
                {step.preview}
              </div>
            </div>
            <div className="ftxt">
              <span className="slabel">Step {index + 1}</span>
              <h3 style={{ marginTop: 6 }}>{step.title}</h3>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal variant="up" className="center">
        <a className="btn btn-primary lg" href={PLATFORM_URL}>
          Open the Platform <ArrowRightIcon />
        </a>
      </Reveal>
    </section>
  )
}
