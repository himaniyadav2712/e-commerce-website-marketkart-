import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="page-shell error-boundary-page">
          <div className="status-error">
            <h1>Something went wrong</h1>
            <p>{String(this.state.error ?? 'An unexpected error occurred.')}</p>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
