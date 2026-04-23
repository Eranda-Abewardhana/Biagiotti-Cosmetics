import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import PageHeader from '../components/PageHeader'
import { products } from '../data/products'
import './ProductPage.css'

function StarRating({ rating }) {
  return (
    <div className="pdp-stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= rating ? 'star star--filled' : 'star'}>★</span>
      ))}
      <span className="pdp-review-count">({rating} customer review{rating !== 1 ? 's' : ''})</span>
    </div>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const { addToCart } = useCart()
  const product = products.find(p => p.slug === slug)
  const [activeImg, setActiveImg] = useState(0)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [wishlist, setWishlist] = useState(false)

  if (!product) {
    return (
      <div style={{ padding: '120px 24px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Cormorant, Georgia, serif', fontSize: 32, fontWeight: 300 }}>
          Product not found
        </h2>
        <Link to="/shop" style={{ marginTop: 24, display: 'inline-block', fontFamily: 'Poppins, sans-serif', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: '#1a1a1a', borderBottom: '1px solid currentColor' }}>
          Return to Shop
        </Link>
      </div>
    )
  }

  const related = products.filter(p => p.category === product.category && p.slug !== product.slug).slice(0, 4)

  const handleAddToCart = () => {
    const cartProduct = {
      ...product,
      images: product.imgs || [product.img],
    }
    addToCart(cartProduct, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="product-page">
      <PageHeader
        title="Shop"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg"
        breadcrumbs={[
          { label: 'Shop', href: '/shop' },
          { label: product.name },
        ]}
      />

      <div className="pdp-container">
        <div className="pdp-layout">
          {/* Images */}
          <div className="pdp-images">
            {/* Thumbnails */}
            {product.imgs.length > 1 && (
              <div className="pdp-thumbs">
                {product.imgs.map((img, i) => (
                  <button
                    key={i}
                    className={`pdp-thumb ${i === activeImg ? 'pdp-thumb--active' : ''}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
            {/* Main image */}
            <div className="pdp-main-image">
              <img src={(product.imgs || [product.img])[activeImg] || product.img} alt={product.name} />
            </div>
          </div>

          {/* Details */}
          <div className="pdp-details">
            <h1 className="pdp-name">{product.name.toUpperCase()}</h1>
            <p className="pdp-price">${product.price.toFixed(2)}</p>
            <StarRating rating={product.rating} />

            <div className="pdp-divider" />

            <p className="pdp-description">{product.description}</p>

            <div className="pdp-divider" />

            {/* Quantity + Add to cart */}
            <div className="pdp-actions">
              <div className="pdp-qty">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="qty-btn">−</button>
                <span className="qty-value">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="qty-btn">+</button>
              </div>
              <button className="pdp-buy-btn" onClick={handleAddToCart}>
                {added ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
              <button
                className={`pdp-wish-btn ${wishlist ? 'pdp-wish-btn--active' : ''}`}
                onClick={() => setWishlist(w => !w)}
                aria-label="Add to wishlist"
              >
                {wishlist ? '♥' : '♡'}
              </button>
            </div>

            <div className="pdp-meta">
              <p><strong>SKU:</strong> {product.sku}</p>
              <p><strong>Category:</strong> {product.category}</p>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="pdp-related">
            <h2 className="pdp-related-title">Related Products</h2>
            <div className="pdp-related-grid">
              {related.map(p => (
                <Link to={`/shop/${p.slug}`} key={p.slug} className="pdp-related-card">
                  <div className="pdp-related-img">
                    <img src={p.img} alt={p.name} />
                  </div>
                  <p className="pdp-related-cat">{p.category}</p>
                  <p className="pdp-related-name">{p.name}</p>
                  <p className="pdp-related-price">${p.price.toFixed(2)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
