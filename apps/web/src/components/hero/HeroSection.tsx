import { useRef } from 'react'
import { useFitDashboardToStage } from '../../hooks/useFitDashboardToStage'
import { useHeroScrollTilt } from '../../hooks/useHeroScrollTilt'
import { PLATFORM_URL } from '../../lib/links'
import { GradientBackdrop } from '../common/GradientBackdrop'
import { ArrowRightIcon } from '../common/Icons'
import { Reveal } from '../common/Reveal'
import { SectionLink } from '../common/SectionLink'
import { HeroDashboard } from './HeroDashboard'
import { HeroHeadline } from './HeroHeadline'

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  useHeroScrollTilt(stageRef, dashboardRef, backdropRef)
  useFitDashboardToStage(stageRef, dashboardRef)

  return (
    <section id="hero">
      <div className="hero-top">
        <HeroHeadline />
        <Reveal as="p" variant="up" className="lede" delay=".25s">
          Stocks, crypto, commodities and forex for your users. We run the infrastructure. You ship the frontend.
        </Reveal>
        <Reveal variant="up" className="hero-cta" delay=".4s">
          <a className="btn btn-primary lg" href={PLATFORM_URL}>
            Open the Platform <ArrowRightIcon />
          </a>
          <SectionLink className="btn lg" href="#how-it-works">
            See how it works
          </SectionLink>
        </Reveal>
        <Reveal as="p" variant="up" className="hint" delay=".5s">
          Already on UltraFinance? Go to <b>Profile</b>, then <b>Developers</b>.
        </Reveal>
      </div>
      <div className="stage" ref={stageRef}>
        <GradientBackdrop palette="p3" ref={backdropRef} />
        <HeroDashboard ref={dashboardRef} />
      </div>
    </section>
  )
}
