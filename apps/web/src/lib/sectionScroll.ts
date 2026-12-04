const SCROLL_DURATION_MS = 1000

const easeOutQuart = (progress: number) => 1 - Math.pow(1 - progress, 4)

let activeScrollId = 0

export function cancelSectionScroll() {
  activeScrollId++
}

function animateWindowScrollTo(targetY: number) {
  const startY = window.scrollY
  const distance = targetY - startY
  const startTime = performance.now()
  const scrollId = ++activeScrollId
  const step = (now: number) => {
    if (scrollId !== activeScrollId) return
    const progress = Math.min(1, (now - startTime) / SCROLL_DURATION_MS)
    window.scrollTo(0, startY + distance * easeOutQuart(progress))
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export function findSection(sectionId: string) {
  return sectionId ? document.getElementById(sectionId) : null
}

export function scrollToSection(section: HTMLElement) {
  try {
    history.replaceState(null, '', '#' + section.id)
  } catch {
    // Sandboxed frames can refuse history writes; scrolling should still happen.
  }
  animateWindowScrollTo(Math.max(0, section.getBoundingClientRect().top + window.scrollY))
}
