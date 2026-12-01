import React, { useState } from 'react'
import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function FAQ({ items }) {
  const [opened, setOpened] = useState(0)
  return (
    <section className="min-w-0">
      <SectionHeading eyebrow="HERE TO HELP" title="Frequently Asked Questions" light />
      <div className="border-t border-[#e9e4dc]">
        {items.map((item, index) => {
          const isOpen = opened === index
          return <div key={item.question} className="border-b border-[#e9e4dc]">
            <button aria-expanded={isOpen} onClick={() => setOpened(isOpen ? -1 : index)} className="flex w-full items-center justify-between gap-4 py-3 text-left text-sm font-bold text-white transition hover:text-snap">
              {item.question}<Icon name={isOpen ? 'minus' : 'plus'} className="shrink-0 text-[#a17b00]" size={17} />
            </button>
            {isOpen && <p className="pb-4 text-sm leading-7 text-white/75">{item.answer}</p>}
          </div>
        })}
      </div>
    </section>
  )
}
