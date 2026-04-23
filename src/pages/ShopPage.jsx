import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { products, categories } from '../data/products'
import './ShopPage.css'

function StarRating({ rating }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= rating ? 'star star--filled' : 'star'}>★</span>
      ))}
    </div>
  )
}

function ProductCard({ product }) {
  const [wishlist, setWishlist] = useState(false)
  return (
    <div className="shop-product-card">
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <Link to={`/shop/${product.slug}`} className="shop-product-image">
        <img src={product.img} alt={product.name} loading="lazy" />
        <div className="shop-product-actions">
          <button className="btn-cart">Add to Cart</button>
          <button
            className={`btn-wish ${wishlist ? 'btn-wish--active' : ''}`}
            onClick={e => { e.preventDefault(); setWishlist(w => !w) }}
            aria-label="Wishlist"
          >
            {wishlist ? '♥' : '♡'}
          </button>
        </div>
      </Link>
      <div className="shop-product-info">
        <p className="shop-product-category">{product.category}</p>
        <h3 className="shop-product-name">
          <Link to={`/shop/${product.slug}`}>{product.name}</Link>
        </h3>
        <StarRating rating={product.rating} />
        <p className="shop-product-price">${product.price.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [sort, setSort] = useState('default')

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    if (sort === 'name') return a.name.localeCompare(b.name)
    return 0
  })

  return (
    <div className="shop-page">
      <PageHeader
        title="Shop"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg"
        breadcrumbs={[{ label: 'Shop' }]}
      />

      <div className="shop-container">
        {/* Toolbar */}
        <div className="shop-toolbar">
          {/* Category filters */}
          <div className="shop-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort + count */}
          <div className="shop-sort">
            <span className="shop-count">{sorted.length} products</span>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="sort-select"
            >
              <option value="default">Default sorting</option>
              <option value="name">Sort by name</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="shop-grid">
          {sorted.map(product => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
