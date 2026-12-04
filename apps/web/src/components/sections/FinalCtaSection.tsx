import { PLATFORM_URL } from '../../lib/links'
import { ArrowRightIcon } from '../common/Icons'
import { Reveal } from '../common/Reveal'
import { RevealHeading } from '../common/RevealHeading'
import { SectionLink } from '../common/SectionLink'

export function FinalCtaSection() {
  return (
    <section className="final">
      <div className="dzd" />
      <div className="final-in">
        <RevealHeading as="h2" text="Less Time on Integrations, More Time for Revenue" />
        <Reveal variant="up" className="hero-cta">
          <a className="btn btn-primary lg" href={PLATFORM_URL}>
            Open the Platform <ArrowRightIcon />
          </a>
          <SectionLink className="btn btn-ghost lg" href="#faqs">
            Read FAQs
          </SectionLink>
        </Reveal>
      </div>
    </section>
  )
}
