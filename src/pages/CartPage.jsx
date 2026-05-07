import { useMemo } from 'react'
import { useStore } from '../context/StoreContext'

function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useStore()

  const hasItems = cart.length > 0

  const formattedTotal = useMemo(
    () => cartTotal.toLocaleString(undefined, { style: 'currency', currency: 'USD' }),
    [cartTotal],
  )

  return (
    <main className="page-shell cart-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Cart</p>
          <h1>Your order summary</h1>
          <p className="page-copy">Adjust quantities, remove items, and review your total before checkout.</p>
        </div>
      </header>

      {hasItems ? (
        <section className="cart-grid">
          {cart.map((item) => (
            <article key={item.id} className="cart-row">
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="cart-body">
                <h2>{item.title}</h2>
                <p>{item.category}</p>
                <div className="quantity-control">
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>
              </div>
              <div className="cart-actions">
                <span className="cart-price">${(item.price * item.quantity).toFixed(2)}</span>
                <button type="button" className="button button-secondary" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </article>
          ))}
          <div className="cart-summary">
            <p>Total</p>
            <strong>{formattedTotal}</strong>
          </div>
        </section>
      ) : (
        <div className="status-message">Your cart is empty. Add products from the shop.</div>
      )}
    </main>
  )
}

export default CartPage
