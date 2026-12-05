import { staggerDelay } from '../../lib/revealTiming'
import { PLATFORM_URL, SALES_EMAIL_URL } from '../../lib/links'
import { BrandName } from '../common/BrandName'
import { Reveal } from '../common/Reveal'
import { SectionLink } from '../common/SectionLink'
import { NewsletterForm } from './NewsletterForm'

function SocialLinks() {
  return (
    <div className="soc">
      <a href="#" aria-label="UltraFinance on X">
        <svg viewBox="0 0 24 24">
          <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />
        </svg>
      </a>
      <a href="#" aria-label="UltraFinance on LinkedIn">
        <svg viewBox="0 0 24 24">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />
        </svg>
      </a>
      <a href="#" aria-label="UltraFinance on GitHub">
        <svg viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
        </svg>
      </a>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer>
      <div className="foot">
        <div className="ft">
          <Reveal variant="card" className="fbrand" delay={staggerDelay(0)}>
            <SectionLink className="brand" href="#hero">
              <BrandName />
            </SectionLink>
            <p>Infrastructure for financial assets. One API for crypto, stocks and more, and we handle everything underneath.</p>
            <SocialLinks />
          </Reveal>
          <Reveal variant="card" className="fcol" delay={staggerDelay(1)}>
            <h4>Product</h4>
            <SectionLink href="#features">Features</SectionLink>
            <SectionLink href="#how-it-works">How it works</SectionLink>
            <SectionLink href="#pricing">Pricing</SectionLink>
            <SectionLink href="#use-cases">Use cases</SectionLink>
          </Reveal>
          <Reveal variant="card" className="fcol" delay={staggerDelay(2)}>
            <h4>Company</h4>
            <a href={PLATFORM_URL}>Open the Platform</a>
            <SectionLink href="#faqs">FAQs</SectionLink>
            <a href={SALES_EMAIL_URL}>Contact sales</a>
          </Reveal>
        </div>
        <Reveal variant="card" className="fnews" delay={staggerDelay(3)}>
          <div>
            <h4>Newsletter</h4>
            <p>Product updates and new venue launches, about once a month.</p>
          </div>
          <div className="fnews-form">
            <NewsletterForm />
          </div>
        </Reveal>
        <div className="fb">
          <span>© 2026 UltraFinance. All rights reserved.</span>
          <span>Perpetual futures carry a high risk of loss. Nothing here is financial advice.</span>
        </div>
      </div>
    </footer>
  )
}
