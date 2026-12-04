import { useState, type FormEvent } from 'react'
import { ArrowRightIcon } from '../common/Icons'

export function NewsletterForm() {
  const [isSubscribed, setIsSubscribed] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubscribed(true)
  }

  return (
    <>
      <form className="nl" id="nl" hidden={isSubscribed} onSubmit={handleSubmit}>
        <input type="email" placeholder="Email address" aria-label="Email address" required />
        <button type="submit">
          Subscribe <ArrowRightIcon />
        </button>
      </form>
      <small className="nlok" id="nlok" hidden={!isSubscribed}>
        Thanks, you're on the list.
      </small>
    </>
  )
}
