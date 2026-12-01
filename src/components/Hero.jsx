import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="hero-banner container-shell">
      <img src="/assets/01_hero_banner_visual.png" alt="A curated collection of makeup and skincare products" />
      <div className="hero-copy">
        <h1>Beauty deserves<br /><span>the best</span></h1>
        <p>Shop authentic beauty and skincare from leading brands,<br className="hidden sm:block" /> delivered quickly across Lebanon.</p>
        <a href="#products">Shop Now <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}
