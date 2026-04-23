import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './ProductCarousel.css'

const carouselProducts = [
  // ... (keeping the same products)
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/Shop-img-18-600x803.jpg',
    name: 'Summer Mirage',
    category: 'Lip Gloss',
    price: 32,
    oldPrice: null,
    badge: 'New',
    slug: 'a-dream',
    rating: 5,
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-32-600x803.jpg',
    name: 'Stick Lipstick',
    category: 'Lip Gloss',
    price: 43,
    oldPrice: null,
    badge: null,
    slug: 'lotion-k',
    rating: 5,
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/shop-img6-new-600x803.jpg',
    name: 'Film Eyeshadow',
    category: 'Lip Gloss',
    price: 23,
    oldPrice: 27,
    badge: 'Sale',
    slug: 'drops-for-eyes',
    rating: 4,
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-34-600x803.jpg',
    name: 'Wild Palettes',
    category: 'Lip Gloss',
    price: 25,
    oldPrice: null,
    badge: null,
    slug: 'lipstick-mat',
    rating: 5,
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/Shop-img-18-600x803.jpg',
    name: 'Rose Serum',
    category: 'Skin Care',
    price: 38,
    oldPrice: null,
    badge: 'New',
    slug: 's-dream',
    rating: 5,
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-32-600x803.jpg',
    name: 'Crystal Gloss',
    category: 'Lip Gloss',
    price: 19,
    oldPrice: null,
    badge: null,
    slug: 'beauty-toner',
    rating: 4,
  },
]

function Stars({ rating }) {
  return (
    <div className="pc-stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= rating ? 'pc-star pc-star--on' : 'pc-star'}>★</span>
      ))}
    </div>
  )
}

function CarouselCard({ product }) {
  const [wishlist, setWishlist] = useState(false)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  const handleAdd = (e) => {
    e.preventDefault()
    addToCart({ ...product, images: [product.img] }, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="pc-card">
      {/* Badge */}
      {product.badge && (
        <span className={`pc-badge pc-badge--${product.badge.toLowerCase()}`}>{product.badge}</span>
      )}

      {/* Image */}
      <Link to={`/shop/${product.slug}`} className="pc-image-wrap">
        <img src={product.img} alt={product.name} loading="lazy" />

        {/* Action icons on hover */}
        <div className="pc-actions">
          <button className={`pc-action-btn ${added ? 'pc-action-btn--active' : ''}`} aria-label="Add to cart" title="Add to cart" onClick={handleAdd}>
            <span>{added ? '✓' : '+'}</span>
          </button>
          <Link to={`/shop/${product.slug}`} className="pc-action-btn" aria-label="Quick view">
            <svg width="18" height="12" viewBox="0 0 29 20" fill="none">
              <path stroke="currentColor" strokeWidth="1.2" d="M14.5,1C7.5,1,1,10,1,10s6.5,9,13.5,9S28,10,28,10S21.5,1,14.5,1z"/>
              <circle cx="14.5" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.2" fill="none"/>
            </svg>
          </Link>
          <button
            className={`pc-action-btn ${wishlist ? 'pc-action-btn--active' : ''}`}
            onClick={e => { e.preventDefault(); setWishlist(w => !w) }}
            aria-label="Wishlist"
          >
            {wishlist ? '♥' : '♡'}
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="pc-info">
        <h4 className="pc-name"><Link to={`/shop/${product.slug}`}>{product.name.toUpperCase()}</Link></h4>
        <p className="pc-category">{product.category}</p>
        <div className="pc-price-row">
          {product.oldPrice && <span className="pc-old-price">${product.oldPrice.toFixed(2)}</span>}
          <span className="pc-price">${product.price.toFixed(2)}</span>
        </div>
        <Stars rating={product.rating} />
      </div>
    </div>
  )
}

export default function ProductCarousel() {
  const [offset, setOffset] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(4)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 600) {
        setItemsPerView(2)
      } else if (window.innerWidth <= 900) {
        setItemsPerView(3)
      } else {
        setItemsPerView(4)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxOffset = Math.max(0, carouselProducts.length - itemsPerView)

  // Ensure offset doesn't exceed maxOffset when window resizes
  useEffect(() => {
    if (offset > maxOffset) {
      setOffset(maxOffset)
    }
  }, [maxOffset, offset])

  const prev = () => setOffset(o => Math.max(0, o - 1))
  const next = () => setOffset(o => Math.min(maxOffset, o + 1))

  return (
    <section className="pc-section">
      <div className="pc-container">
        <div className="section-header">
          <span className="section-tagline">perfect shades</span>
          <h2 className="section-title">Find Your Beauty Match</h2>
          <p className="section-subtitle">At vero eos et accusamus et iusto</p>
        </div>

        <div className="pc-wrapper">
          {/* Prev */}
          <button
            className="pc-arrow pc-arrow--prev"
            onClick={prev}
            disabled={offset === 0}
            aria-label="Previous"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="8" height="14" viewBox="0 0 8 14">
              <path stroke="currentColor" strokeWidth="1.2" fill="none" d="M7,1L1,7l6,6"/>
            </svg>
          </button>

          {/* Track */}
          <div className="pc-track-outer">
            <div
              className="pc-track"
              style={{ 
                transform: `translateX(-${offset * (100 / itemsPerView)}%)`,
                width: `${(carouselProducts.length / itemsPerView) * 100}%`
              }}
            >
              {carouselProducts.map((p, i) => (
                <div 
                  key={i} 
                  className="pc-slide"
                  style={{ flex: `0 0 ${100 / carouselProducts.length}%` }}
                >
                  <CarouselCard product={p} />
                </div>
              ))}
            </div>
          </div>

          {/* Next */}
          <button
            className="pc-arrow pc-arrow--next"
            onClick={next}
            disabled={offset >= maxOffset}
            aria-label="Next"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="8" height="14" viewBox="0 0 8 14">
              <path stroke="currentColor" strokeWidth="1.2" fill="none" d="M1,1l6,6L1,13"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
