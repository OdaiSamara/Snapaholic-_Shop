import React from 'react'
import Icon from './Icon.jsx'

export default function SectionHeading({ eyebrow, title, description, linkText, linkHref = '#', light = false }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className={`mb-1 text-xs font-extrabold tracking-[.08em] ${light ? 'text-snap' : 'text-[#a17b00]'}`}>{eyebrow}</p>}
        <h2 className={`text-xl font-extrabold sm:text-2xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
        {description && <p className={`mt-2 text-sm leading-6 ${light ? 'text-white/75' : 'text-stone-600'}`}>{description}</p>}
      </div>
      {linkText && <a href={linkHref} className="inline-flex shrink-0 items-center gap-1 text-sm font-extrabold text-[#806200] transition hover:text-ink">{linkText}<Icon name="arrow" size={15} /></a>}
    </div>
  )
}
