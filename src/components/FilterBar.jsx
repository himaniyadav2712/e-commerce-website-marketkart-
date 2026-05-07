import { useEffect, useState } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import { useStore } from '../context/StoreContext'

function FilterBar() {
  const {
    categories,
    searchQuery,
    selectedCategory,
    sortOrder,
    setSearchQuery,
    setSelectedCategory,
    setSortOrder,
    resetPagination,
  } = useStore()

  const [search, setSearch] = useState(searchQuery)
  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    setSearchQuery(debouncedSearch)
    resetPagination()
  }, [debouncedSearch, resetPagination, setSearchQuery])

  useEffect(() => {
    setSearch(searchQuery)
  }, [searchQuery])

  return (
    <section className="filter-bar">
      <div className="filter-field">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="search"
          value={search}
          placeholder="Search products, brand, description"
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className="filter-field">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(event) => {
            setSelectedCategory(event.target.value)
            resetPagination()
          }}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === 'all' ? 'All categories' : category}
            </option>
          ))}
        </select>
      </div>
      <div className="filter-field">
        <label htmlFor="sort">Sort</label>
        <select
          id="sort"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="low-to-high">Price: low to high</option>
          <option value="high-to-low">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
    </section>
  )
}

export default FilterBar
