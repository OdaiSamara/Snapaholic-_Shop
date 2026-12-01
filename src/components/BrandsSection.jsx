import React, { useRef } from 'react'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'

export default function BrandsSection({ brands }) {
  const brandsStripRef = useRef(null)

  return (
    <section id="brands" className="brands-section">
      <div className="container-shell">
        <SectionHeading title="Shop by Brand" />
        <div className="brands-strip-wrap">
          <div id="brands-list" className="brands-strip" ref={brandsStripRef}>
            {brands.map((brand) => <a href="#products" key={brand.name} aria-label={brand.name}>
              <img src={brand.image} alt="" aria-hidden="true" loading="lazy" />
              <span className="brand-wordmark">{brand.name}</span>
            </a>)}
          </div>
          <button className="brands-scroll-hint" type="button" aria-label="Scroll to more brands" aria-controls="brands-list" onClick={() => brandsStripRef.current?.scrollBy({ left: brandsStripRef.current.clientWidth * 0.75, behavior: 'smooth' })}>
            <Icon name="arrow" size={18} />
          </button>
        </div>
        <a className="brands-view-all" href="#brands-list">Explore all 250 brands <Icon name="arrow" size={16} /></a>
      </div>
    </section>
  )
}
