import { memo, forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

const ProductCard = forwardRef(function ProductCard({ product }, ref) {
  const { addToCart } = useStore()

  return (
    <article className="product-card" ref={ref}>
      <Link to={`/product/${product.id}`} className="product-thumb">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-body">
        <div className="product-meta">
          <span>{product.category}</span>
          <strong>${product.price.toFixed(2)}</strong>
        </div>
        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <p>{product.rating.rate.toFixed(1)} ⭐ ({product.rating.count})</p>
      </div>
      <button type="button" className="button button-primary" onClick={() => addToCart(product)}>
        Add to cart
      </button>
    </article>
  )
})

export default memo(ProductCard)
