import React, { useState } from 'react'
import Icon from './Icon.jsx'

const navItems = [
  ['Makeup', '#categories', 'makeup'], ['Skincare', '#categories', 'skincare'],
  ['Haircare', '#categories', 'haircare'], ['Perfume', '#categories', 'perfume'],
  ['Brands', '#brands', ''], ['SALE', '#products', '', true],
]

export default function Header({ cartCount, onSearch, onSelectCategory, onSelectSale, onOpenCart }) {
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const submit = (event) => { event.preventDefault(); onSearch(query) }

  return (
    <header className="sticky top-0 z-30 bg-ink text-white shadow-lg shadow-black/10">
      <div className="header-inner container-shell">
        <a href="#home" className="header-logo" aria-label="Snapaholic Shop - Home">
          <img src="/assets/snapaholic-logo.png" alt="Snapaholic Shop Cosmetics & Skin Care" />
        </a>
        <form onSubmit={submit} className="header-search">
          <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Search for a product or favorite brand..." aria-label="Search products" />
          <button type="submit" aria-label="Search" className="grid w-12 place-items-center bg-snap text-ink transition hover:bg-yellow-300"><Icon name="search" size={19} /></button>
        </form>
        <div className="header-actions">
          <button className="header-action-button flex flex-col items-center gap-1 text-white/90 transition hover:text-snap" aria-label="My account"><Icon name="user" /><span className="text-sm font-semibold">Account</span></button>
          <button onClick={onOpenCart} className="header-action-button relative flex flex-col items-center gap-1 text-white/90 transition hover:text-snap" aria-label={`Cart, ${cartCount} items`}>
            <Icon name="bag" /><span className="text-sm font-semibold">Cart</span>
            <span className="absolute -right-2 -top-1 grid h-[26px] min-w-[26px] place-items-center rounded-full bg-snap px-1 text-sm font-extrabold text-ink">{cartCount}</span>
          </button>
          <button onClick={() => setMenuOpen((v) => !v)} className="header-action-button mobile-menu-button sm:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'}><Icon name={menuOpen ? 'close' : 'menu'} size={28} /></button>
        </div>
      </div>
      <nav className={`${menuOpen ? 'flex' : 'hidden'} container-shell flex-col gap-0 border-t border-white/10 pb-3 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-7 sm:pb-0`} aria-label="Main navigation">
        {navItems.map(([label, href, categoryId, isSale]) => <a key={label} href={href} onClick={() => { setMenuOpen(false); if (isSale) onSelectSale?.(); else if (categoryId) onSelectCategory?.(categoryId) }} className={`border-b border-white/5 py-3 text-sm font-semibold transition hover:text-snap sm:border-0 sm:py-3 ${isSale ? 'nav-sale' : 'text-white/90'}`}>{label}</a>)}
      </nav>
    </header>
  )
}
