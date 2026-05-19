import React from 'react'

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="card">
      <div className="media" style={{backgroundColor:'#f5f5f5'}}>
        <img src={product.image} alt={product.name} />
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="price">${product.price.toFixed(2)}</p>
        <button onClick={onAdd}>Add to cart</button>
      </div>
    </article>
  )
}
