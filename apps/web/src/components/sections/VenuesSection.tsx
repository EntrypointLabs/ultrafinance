import { staggerDelay } from '../../lib/revealTiming'
import { VENUES } from '../../content/venues'
import { Reveal } from '../common/Reveal'
import { VenueLogo } from '../common/Sprite'

export function VenuesSection() {
  return (
    <section className="venues">
      <Reveal as="p" variant="up">
        Liquidity from the venues your users already trust
      </Reveal>
      <div className="vrow">
        {VENUES.map((venue, index) => (
          <Reveal key={venue.id} variant="card" className="vcell" delay={staggerDelay(index)}>
            <span>
              <VenueLogo venue={venue.id} />
              {venue.name}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
