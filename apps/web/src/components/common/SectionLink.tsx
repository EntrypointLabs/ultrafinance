import type { ComponentProps, MouseEvent } from 'react'
import { useCloseMobileMenu } from '../layout/MobileMenuContext'
import { findSection, scrollToSection } from '../../lib/sectionScroll'

type SectionLinkProps = ComponentProps<'a'> & { href: `#${string}` }

export function SectionLink({ href, ...anchorProps }: SectionLinkProps) {
  const closeMobileMenu = useCloseMobileMenu()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const section = findSection(href.slice(1))
    if (!section) return
    event.preventDefault()
    closeMobileMenu()
    scrollToSection(section)
  }

  return <a href={href} onClick={handleClick} {...anchorProps} />
}
