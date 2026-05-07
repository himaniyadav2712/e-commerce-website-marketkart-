import { useEffect, useRef } from 'react'
import { useStore } from '../context/StoreContext'
import FilterBar from '../components/FilterBar'
import ProductCard from '../components/ProductCard'

function ShopPage() {
  const {
    loading,
    error,
    displayedProducts,
    filteredProducts,
    loadNextPage,
    products,
  } = useStore()

  const remaining = Math.max(0, filteredProducts.length - displayedProducts.length)
  const lastItemRef = useRef()

  useEffect(() => {
    if (!lastItemRef.current || remaining <= 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadNextPage()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(lastItemRef.current)

    return () => observer.disconnect()
  }, [remaining, loadNextPage])

  return (
    <main className="page-shell shop-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Shop</p>
          <h1>Browse products</h1>
          <p className="page-copy">Use search, category filters, and sorting to find the best deals.</p>
        </div>
        <p className="page-stats">
          {products.length} products loaded · {displayedProducts.length} visible
        </p>
      </header>

      <FilterBar />

      {loading ? (
        <div className="status-message">Loading products...</div>
      ) : error ? (
        <div className="status-error">{error}</div>
      ) : (
        <section className="product-grid">
          {displayedProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              ref={index === displayedProducts.length - 1 ? lastItemRef : null}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default ShopPage
