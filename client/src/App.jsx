import React, { useState } from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import products from './data/products'

export default function App() {
  const [cart, setCart] = useState([])

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id)
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p)
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function removeFromCart(productId) {
    setCart(prev => prev.filter(p => p.id !== productId))
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Test Shop</h1>
      </header>
      <main className="main">
        <ProductList products={products} onAdd={addToCart} />
        <Cart items={cart} onRemove={removeFromCart} />
      </main>
    </div>
  )
}
