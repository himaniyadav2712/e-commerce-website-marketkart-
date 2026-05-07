import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, addToCart } = useStore()

  const product = useMemo(
    () => products.find((item) => String(item.id) === String(id)),
    [products, id],
  )

  if (!product) {
    return (
      <main className="page-shell detail-page">
        <div className="status-error">Product not found.</div>
        <button type="button" className="button button-secondary" onClick={() => navigate('/shop')}>
          Back to shop
        </button>
      </main>
    )
  }

  return (
    <main className="page-shell detail-page">
      <div className="detail-grid">
        <div className="detail-media">
          <img src={product.image} alt={product.title} loading="lazy" />
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <div className="detail-meta">
            <span>${product.price.toFixed(2)}</span>
            <span>{product.rating.rate.toFixed(1)} ⭐</span>
          </div>
          <p>{product.description}</p>
          <button type="button" className="button button-primary" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </main>
  )
}

export default ProductDetailPage
