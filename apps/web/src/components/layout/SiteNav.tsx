import { useHideOnScrollDown } from '../../hooks/useHideOnScrollDown'
import { classNames } from '../../lib/classNames'
import { PLATFORM_URL } from '../../lib/links'
import { BrandName } from '../common/BrandName'
import { SectionLink } from '../common/SectionLink'

const SECTION_LINKS = [
  { href: '#features', label: 'Product' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#use-cases', label: 'Use cases' },
  { href: '#faqs', label: 'FAQs' },
] as const

interface SiteNavProps {
  isMenuOpen: boolean
  onToggleMenu: () => void
}

export function SiteNav({ isMenuOpen, onToggleMenu }: SiteNavProps) {
  const isHidden = useHideOnScrollDown(isMenuOpen)

  return (
    <div className={classNames('navwrap', isHidden && 'is-hidden')} id="navwrap">
      <nav className={classNames('nav', isMenuOpen && 'is-open')} id="nav" aria-label="Main">
        <div className="nav-in">
          <SectionLink className="brand" href="#hero" aria-label="UltraFinance Platform home">
            <BrandName />
          </SectionLink>
          <div className="links">
            {SECTION_LINKS.map((link) => (
              <SectionLink key={link.href} href={link.href}>
                {link.label}
              </SectionLink>
            ))}
          </div>
          <div className="act">
            <a className="btn btn-primary" href={PLATFORM_URL} style={{ height: 36, padding: '0 14px' }}>
              Open the Platform
            </a>
          </div>
          <button className="ham" id="ham" type="button" aria-label="Toggle menu" aria-expanded={isMenuOpen} onClick={onToggleMenu}>
            <svg className="ic bars" width="20" height="12" viewBox="0 0 20 12">
              <path d="M1 1h18M1 11h18" />
            </svg>
            <svg className="ic x" width="16" height="16" viewBox="0 0 16 16">
              <path d="M2 2l12 12M14 2 2 14" />
            </svg>
          </button>
        </div>
        <div className="mnav">
          {SECTION_LINKS.map((link) => (
            <SectionLink key={link.href} href={link.href}>
              {link.label}
            </SectionLink>
          ))}
          <a className="btn btn-primary" href={PLATFORM_URL}>
            Open the Platform
          </a>
        </div>
      </nav>
    </div>
  )
}
