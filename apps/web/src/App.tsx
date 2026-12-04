import { useCallback, useState } from 'react'
import { StripeDivider } from './components/common/StripeDivider'
import { HeroSection } from './components/hero/HeroSection'
import { RevealArmingContext } from './components/common/RevealArmingContext'
import { CloseMobileMenuContext } from './components/layout/MobileMenuContext'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteNav } from './components/layout/SiteNav'
import { SvgSprites } from './components/layout/SvgSprites'
import { BenefitsSection } from './components/sections/BenefitsSection'
import { ComparisonSection } from './components/sections/ComparisonSection'
import { FaqSection } from './components/sections/FaqSection'
import { FinalCtaSection } from './components/sections/FinalCtaSection'
import { HowItWorksSection } from './components/sections/HowItWorksSection'
import { PricingSection } from './components/sections/PricingSection'
import { ProblemSection } from './components/sections/ProblemSection'
import { SolutionSection } from './components/sections/SolutionSection'
import { UseCasesSection } from './components/sections/UseCasesSection'
import { VenuesSection } from './components/sections/VenuesSection'
import { useCancelSectionScrollOnUserInput } from './hooks/useCancelSectionScrollOnUserInput'
import { useRevealArming } from './hooks/useRevealArming'
import { useSmoothWheelScroll } from './hooks/useSmoothWheelScroll'

export function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  useCancelSectionScrollOnUserInput()
  useSmoothWheelScroll()
  const isRevealArmed = useRevealArming()

  return (
    <RevealArmingContext value={isRevealArmed}>
    <CloseMobileMenuContext value={closeMenu}>
      <SiteNav isMenuOpen={isMenuOpen} onToggleMenu={() => setIsMenuOpen((isOpen) => !isOpen)} />
      <SvgSprites />
      <main className="page">
        <HeroSection />
        <StripeDivider />
        <VenuesSection />
        <StripeDivider />
        <ProblemSection />
        <StripeDivider />
        <SolutionSection />
        <StripeDivider />
        <BenefitsSection />
        <StripeDivider />
        <ComparisonSection />
        <StripeDivider />
        <HowItWorksSection />
        <StripeDivider />
        <PricingSection />
        <StripeDivider />
        <UseCasesSection />
        <StripeDivider />
        <FaqSection />
        <StripeDivider />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </CloseMobileMenuContext>
    </RevealArmingContext>
  )
}
