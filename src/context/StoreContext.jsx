import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('marketkart-cart') ?? '[]')
    } catch (error) {
      return []
    }
  })
  const [theme, setTheme] = useState(() => localStorage.getItem('marketkart-theme') || 'light')
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState('featured')
  const [page, setPage] = useState(1)

  useEffect(() => {
    localStorage.setItem('marketkart-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('marketkart-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    async function loadProducts() {
      setLoading(true)
      setError(null)

      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products'),
          fetch('https://fakestoreapi.com/products/categories'),
        ])

        if (!productsRes.ok || !categoriesRes.ok) {
          throw new Error('Unable to load product data')
        }

        const [productsData, categoriesData] = await Promise.all([
          productsRes.json(),
          categoriesRes.json(),
        ])

        setProducts(productsData)
        setCategories(['all', ...categoriesData])
      } catch (fetchError) {
        setError(fetchError instanceof Error ? fetchError.message : 'Unexpected API error')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    let list = [...products]

    if (selectedCategory !== 'all') {
      list = list.filter((item) => item.category === selectedCategory)
    }

    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase()
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query),
      )
    }

    if (sortOrder === 'low-to-high') {
      list.sort((a, b) => a.price - b.price)
    } else if (sortOrder === 'high-to-low') {
      list.sort((a, b) => b.price - a.price)
    } else if (sortOrder === 'rating') {
      list.sort((a, b) => b.rating.rate - a.rating.rate)
    }

    return list
  }, [products, selectedCategory, searchQuery, sortOrder])

  const displayedProducts = useMemo(() => {
    const pageSize = 8
    return filteredProducts.slice(0, page * pageSize)
  }, [filteredProducts, page])

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.quantity * item.price, 0)

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
            : item,
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
  }

  const updateQuantity = (productId, quantity) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (productId) => {
    setCart((current) => current.filter((item) => item.id !== productId))
  }

  const resetPagination = () => setPage(1)
  const loadNextPage = () => setPage((prev) => prev + 1)

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartTotal,
        totalItems,
        products,
        categories,
        loading,
        error,
        displayedProducts,
        filteredProducts,
        theme,
        searchQuery,
        selectedCategory,
        sortOrder,
        page,
        addToCart,
        updateQuantity,
        removeFromCart,
        setSearchQuery,
        setSelectedCategory,
        setSortOrder,
        setPage,
        resetPagination,
        loadNextPage,
        setTheme,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used inside StoreProvider')
  }
  return context
}
