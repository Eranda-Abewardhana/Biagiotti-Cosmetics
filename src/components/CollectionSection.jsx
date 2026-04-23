import { Link } from 'react-router-dom'
import './CollectionSection.css'

const products = [
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/new-featured-home-3-img-1.jpg',
    name: 'Creme Z',
    category: 'Body Oil',
    price: '$46.00',
    slug: 'creme-z',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/new-featured-home-3-img-2.jpg',
    name: 'Balm',
    category: 'Body Oil',
    price: '$25.00',
    slug: 'balm',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/new-featured-home-3-img-3.jpg',
    name: 'Easy Spray',
    category: 'Body Oil',
    price: '$28.00',
    slug: 'easy-spray',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/new-featured-home-3-img-4.jpg',
    name: 'Tint Balm',
    category: 'Body Oil',
    price: '$25.00',
    slug: 'tint-balm',
  },
]

function ProductCard({ img, name, category, price, slug }) {
  return (
    <div className="product-card">
      <Link to={`/shop/${slug}`} className="product-image-wrap">
        <img src={img} alt={name} loading="lazy" />
        <div className="product-overlay">
          <button className="add-to-cart-btn">Add to Cart</button>
          <button className="wishlist-btn" aria-label="Add to wishlist">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="14" viewBox="0 0 21 17">
              <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                d="M20,5.4595A4.6116,4.6116,0,0,0,15.25,1,5.2377,5.2377,0,0,0,10.5,3.8378,5.2377,5.2377,0,0,0,5.75,1,4.6116,4.6116,0,0,0,1,5.4595C1,9.4122,6.1277,13.4155,10.5,16,14.8721,13.4155,20,9.4122,20,5.4595Z" />
            </svg>
          </button>
        </div>
      </Link>
      <div className="product-info">
        <h4 className="product-name"><Link to={`/shop/${slug}`}>{name}</Link></h4>
        <p className="product-category">{category}</p>
        <p className="product-price">{price}</p>
        <div className="product-stars">★★★★★</div>
      </div>
    </div>
  )
}

export default function CollectionSection() {
  return (
    <section className="collection-section">
      <div className="collection-container">
        <div className="collection-layout">
          {/* Side image */}
          <div className="collection-image-side">
            <img
              src="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/new-img-for-home-3.jpg"
              alt="Collection"
            />
          </div>

          {/* Products */}
          <div className="collection-products-side">
            <div className="section-header">
              <span className="section-tagline">perfect shades</span>
              <h2 className="section-title">Picks from Our Collection</h2>
              <p className="section-subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
            </div>
            <div className="products-grid-2col">
              {products.map(p => (
                <ProductCard key={p.name} {...p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
