import { staggerDelay } from '../../lib/revealTiming'
import { useState } from 'react'
import { PLANS, type Plan } from '../../content/plans'
import { classNames } from '../../lib/classNames'
import { GradientBackdrop } from '../common/GradientBackdrop'
import { ArrowRightIcon, SmallCheckIcon } from '../common/Icons'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

function PlanPrice({ plan, isYearly }: { plan: Plan; isYearly: boolean }) {
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice
  return (
    <div className="price num">
      {price}
      {price.startsWith('$') && <small>/{isYearly ? 'yr' : 'mo'}</small>}
    </div>
  )
}

function PlanCard({ plan, isYearly, index }: { plan: Plan; isYearly: boolean; index: number }) {
  return (
    <Reveal variant="card" className={classNames('plan', plan.className)} delay={staggerDelay(index)}>
      <div className={classNames('chd us', plan.headerTone)}>
        <GradientBackdrop palette={plan.backdrop} />
        <span>
          {plan.name}
          {plan.isPopular && (
            <>
              {' '}
              <em>Popular</em>
            </>
          )}
        </span>
      </div>
      <div className="pbody">
        <PlanPrice plan={plan} isYearly={isYearly} />
        <div className="pfor">{plan.audience}</div>
        <div className="pinc">{plan.includesLabel}</div>
        <ul className="pl">
          {plan.features.map((feature) => (
            <li key={feature}>
              <i>
                <SmallCheckIcon />
              </i>
              {feature}
            </li>
          ))}
        </ul>
        {plan.cta.isPrimary ? (
          <a className="btn btn-primary" href={plan.cta.href}>
            {plan.cta.label} <ArrowRightIcon />
          </a>
        ) : (
          <a className="btn" href={plan.cta.href} style={{ background: 'var(--raised)' }}>
            {plan.cta.label}
          </a>
        )}
      </div>
    </Reveal>
  )
}

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section className="sec" id="pricing">
      <SectionHeading eyebrow="Pricing" title="Start Free, Upgrade When You Need More" />
      <Reveal variant="up" className="toggle-row">
        <span id="lm" className={classNames(!isYearly && 'on-l')}>
          Monthly
        </span>
        <button
          className={classNames('sw', isYearly && 'on')}
          id="sw"
          type="button"
          role="switch"
          aria-checked={isYearly}
          aria-label="Bill yearly"
          onClick={() => setIsYearly((current) => !current)}
        >
          <i />
        </button>
        <span id="ly" className={classNames(isYearly && 'on-l')}>
          Yearly
        </span>
      </Reveal>
      <div className="plans">
        {PLANS.map((plan, index) => (
          <PlanCard key={plan.name} plan={plan} isYearly={isYearly} index={index} />
        ))}
      </div>
    </section>
  )
}
