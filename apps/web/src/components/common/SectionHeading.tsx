import { Reveal } from './Reveal'
import { RevealHeading } from './RevealHeading'

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="sec-h">
      <Reveal as="span" variant="up" className="eyebrow">
        {eyebrow}
      </Reveal>
      <RevealHeading as="h2" className="t" text={title} />
    </div>
  )
}
