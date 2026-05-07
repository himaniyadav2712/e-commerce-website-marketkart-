import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="page-shell notfound-page">
      <div className="status-message">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="button button-primary">
          Return home
        </Link>
      </div>
    </main>
  )
}

export default NotFoundPage
