import React from 'react'
import Icon from './Icon.jsx'

export default function ProductCard({ product, onAdd }) {
  return (
    <article className={`product-card group${product.originalPrice ? ' is-on-sale' : ''}`}>
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.originalPrice && <span className="product-sale-badge">Sale</span>}
      </div>
      <div className="product-details">
        <span className="product-brand">{product.brand}</span>
        <h3>{product.name}</h3>
        <p className="product-price">
          ${product.price.toFixed(2)}
          {product.originalPrice && <del className="product-original-price">${product.originalPrice.toFixed(2)}</del>}
        </p>
        <button onClick={() => onAdd(product)}><Icon name="bag" size={15} /> Add to Cart</button>
      </div>
    </article>
  )
}
