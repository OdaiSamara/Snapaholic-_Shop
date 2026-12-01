import React from 'react'

export default function LimitedEdition() {
  return (
    <section id="limited" className="container-shell mt-9 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-xl bg-ink px-6 py-7 text-white sm:flex-row sm:items-center sm:px-10" style={{ backgroundImage: 'radial-gradient(circle at 8% 50%, rgba(247,202,5,.18), transparent 34%)' }}>
      <div><span className="text-xs font-extrabold tracking-widest text-snap">LIMITED-TIME PICKS</span><h2 className="mt-2 text-2xl font-bold">Limited Edition Collection</h2><p className="mt-2 text-sm leading-6 text-white/75">Discover curated finds and standout products before they’re gone.</p></div>
      <a href="#products" className="shrink-0 rounded-full bg-snap px-6 py-3 text-sm font-extrabold text-ink transition hover:bg-yellow-300">Explore the Collection →</a>
    </section>
  )
}
