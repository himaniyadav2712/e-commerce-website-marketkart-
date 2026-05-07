import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <main className="page-shell home-page">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Online marketplace</p>
          <h1>MarketKart</h1>
          <p className="hero-copy">
            Discover curated everyday products from the Fake Store API with fast
            search, category filters, dark mode, and intelligent cart persistence.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="button button-primary">
              Start shopping
            </Link>
            <Link to="/cart" className="button button-secondary">
              View cart
            </Link>
          </div>
        </div>
        <div className="hero-illustration">
          <img src="https://images.unsplash.com/photo-1495121605193-b116b5b9c617?auto=format&fit=crop&w=900&q=80" alt="Shopping illustration" loading="lazy" />
        </div>
      </section>
      <section className="about-panel">
        <article>
          <h2>Problem definition</h2>
          <p>
            Build a React-based e-commerce storefront that integrates with a
            public product API, supports search and filters, handles cart state,
            and provides responsive, accessible UI.
          </p>
        </article>
        <article>
          <h2>Advanced feature set</h2>
          <ul>
            <li>Debounced search input</li>
            <li>Category filter + sort control</li>
            <li>Dark mode toggle</li>
            <li>Lazy-loaded routes and image loading</li>
            <li>Cart persistence with local storage</li>
          </ul>
        </article>
      </section>
    </main>
  )
}

export default HomePage
