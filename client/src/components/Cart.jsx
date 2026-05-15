import React from 'react'

export default function Cart({ items, onRemove }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <aside className="cart">
      <h2>Cart</h2>
      {items.length === 0 ? (
        <p className="empty">Cart is empty</p>
      ) : (
        <ul>
          {items.map(i => (
            <li key={i.id} className="cart-item">
              <div>
                {i.name} x {i.qty}
              </div>
              <div>
                <button onClick={() => onRemove(i.id)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="total">Total: ${total.toFixed(2)}</div>
    </aside>
  )
}
