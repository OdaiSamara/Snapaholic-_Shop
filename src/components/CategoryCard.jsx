import React from 'react'

export default function CategoryCard({ category, onSelect }) {
  return (
    <a href="#products" onClick={() => onSelect?.(category.id)} className="category-card group">
      <img src={category.image} alt="" loading="lazy" />
      <b>{category.title}</b>
    </a>
  )
}
