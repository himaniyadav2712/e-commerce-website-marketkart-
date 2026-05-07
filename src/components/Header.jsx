import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

function Header() {
  const { totalItems, theme, setTheme } = useStore()

  return (
    <header className="app-header">
      <div className="brand-shell">
        <Link to="/" className="brand-link">
          <span className="brand-mark">MK</span>
          <div>
            <strong>MarketKart</strong>
            <small>Smart local commerce</small>
          </div>
        </Link>
      </div>

      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/cart">Cart ({totalItems})</NavLink>
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </div>
    </header>
  )
}

export default Header
