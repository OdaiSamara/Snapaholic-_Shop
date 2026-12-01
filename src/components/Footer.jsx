import React from 'react'

const footerGroups = [
  { title: 'Quick Links', links: [['Home', '#home'], ['Brands', '#brands'], ['SALE', '#products'], ['About Us', '#home'], ['Contact Us', 'mailto:hello@snapaholicshop.com']] },
  { title: 'Customer Care', links: [['Shipping & Delivery', '#faq'], ['Returns Policy', '#faq'], ['FAQs', '#faq']] },
]

export default function Footer({ onSelectSale }) {
  return (
    <footer id="footer" className="site-footer">
      <div className="container-shell footer-main">
        <div><a href="#home"><img src="/assets/snapaholic-logo.png" alt="Snapaholic Shop" /></a><div className="social-links" aria-label="Social media"><a href="#footer" aria-label="Facebook">f</a><a href="#footer" aria-label="Instagram">◎</a><a href="#footer" aria-label="TikTok">♪</a><a href="#footer" aria-label="YouTube">▶</a></div></div>
        {footerGroups.map((group) => <div key={group.title}><h3>{group.title}</h3><ul>{group.links.map(([label, href]) => <li key={label}><a href={href} onClick={label === 'SALE' ? onSelectSale : undefined}>{label}</a></li>)}</ul></div>)}
        <div className="footer-legal"><h3>Shopping information</h3><p>Delivery in Lebanon only · Prices in USD</p><p>© {new Date().getFullYear()} Snapaholic Shop. All rights reserved.</p></div>
      </div>
    </footer>
  )
}
