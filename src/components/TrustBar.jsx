import React from 'react'
import Icon from './Icon.jsx'

const benefits = [
  { icon: 'check', title: '100% Authentic', detail: 'Guaranteed quality' },
  { icon: 'truck', title: 'Fast Delivery', detail: 'Within 2–5 days' },
  { icon: 'bag', title: 'Cash on Delivery', detail: 'Safe and convenient' },
  { icon: 'support', title: 'Great Support', detail: 'We’re here to help' },
]

export default function TrustBar() {
  return <section className="trust-bar container-shell">
    {benefits.map((benefit, index) => <div key={benefit.title} className={`trust-item ${index < 3 ? 'sm:border-l sm:border-white/30' : ''}`}>
      <span className="text-snap"><Icon name={benefit.icon} size={22} /></span>
      <span className="flex flex-col gap-1"><b>{benefit.title}</b><small>{benefit.detail}</small></span>
    </div>)}
  </section>
}
