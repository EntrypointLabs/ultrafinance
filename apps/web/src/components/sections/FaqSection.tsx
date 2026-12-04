import { staggerDelay } from '../../lib/revealTiming'
import { useState } from 'react'
import { FAQS } from '../../content/faqs'
import { classNames } from '../../lib/classNames'
import { Reveal } from '../common/Reveal'
import { SectionHeading } from '../common/SectionHeading'

const NONE_OPEN = -1

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(NONE_OPEN)

  function toggleQuestion(index: number) {
    setOpenIndex((current) => (current === index ? NONE_OPEN : index))
  }

  return (
    <section className="sec" id="faqs">
      <SectionHeading eyebrow="FAQs" title="Frequently Asked Questions" />
      <div className="faqs" id="faqlist">
        {FAQS.map((faq, index) => {
          const isOpen = index === openIndex
          return (
            <Reveal key={faq.question} variant="card" className="faqw" delay={staggerDelay(index)}>
              <button className={classNames('fq', isOpen && 'open')} type="button" aria-expanded={isOpen} id={`fq${index}`} onClick={() => toggleQuestion(index)}>
                <span className="fqh">
                  {faq.question}
                  <span className="fqi" aria-hidden="true" />
                </span>
                <span className="fqa">{faq.answer}</span>
              </button>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
