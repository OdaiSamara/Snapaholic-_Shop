import React, { useState } from 'react'

export default function Newsletter({ onNotify }) {
  const [email, setEmail] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    onNotify('Your email was received in this demo.')
    setEmail('')
  }
  return (
    <section className="newsletter-panel">
      <span className="text-xs font-extrabold text-snap">BE THE FIRST TO KNOW</span>
      <h2 className="mt-2 text-2xl font-bold text-white">Subscribe to our newsletter</h2>
      <p className="mt-2 text-sm leading-6 text-white/75">Get the latest offers and new arrivals.</p>
      <form onSubmit={submit} className="mt-5 flex flex-col gap-2 sm:flex-row">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" className="newsletter-email" />
        <button className="newsletter-submit">Subscribe Now</button>
      </form>
    </section>
  )
}
