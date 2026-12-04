import { staggerDelay } from '../../lib/revealTiming'
import { GradientBackdrop, type BackdropPalette } from '../common/GradientBackdrop'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

const BENEFITS: Array<{ title: string; description: string; palette: BackdropPalette; icon: string }> = [
  { title: 'Scoped API Keys', description: 'Read, trade or withdraw rights per key.', palette: 'p1', icon: 'var(--i-key)' },
  { title: 'Two-Person Approval', description: 'Large treasury moves need a second approver.', palette: 'p2', icon: 'var(--i-team)' },
  { title: 'SSO and Passkeys', description: 'SAML single sign-on, passkeys and audit logs.', palette: 'p3', icon: 'var(--i-shield)' },
]

export function BenefitsSection() {
  return (
    <section className="sec" id="benefits">
      <SectionHeading eyebrow="Benefits" title="Built for Teams That Move Real Money" />
      <div className="row3">
        {BENEFITS.map((benefit, index) => (
          <Reveal key={benefit.title} variant="card" className="bcard" delay={staggerDelay(index)}>
            <div className="bvis">
              <GradientBackdrop palette={benefit.palette} />
              <div className="panel" />
              <GradientBackdrop palette={benefit.palette} cutoutIcon={benefit.icon} />
            </div>
            <div className="ftxt">
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
