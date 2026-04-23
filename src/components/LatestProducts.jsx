import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './LatestProducts.css'

const products = [
  // Col 1
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-28-600x803.jpg',
    name: 'Rest Complex', category: 'Body Oil',
    desc: 'An dice accommodare ius, porro',
    price: 36, slug: 'rest-complex',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-30-600x803.jpg',
    name: 'Cream-Milk Ex', category: 'Skin Solutions',
    desc: 'An dice accommodare ius, porro',
    price: 18, slug: 'cream-milk-ex', sale: true,
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/Shop-img-18-600x803.jpg',
    name: 'Sebum Control', category: 'Moisturizing',
    desc: 'An dice accommodare ius, porro',
    price: 24, slug: 'sebum-control',
  },
  // Col 2
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-32-600x803.jpg',
    name: 'Sweet Milk', category: 'Body Oil',
    desc: 'An dice accommodare ius, porro',
    price: 46, slug: 'sweet-milk',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/shop-img6-new-600x803.jpg',
    name: 'Body Cream', category: 'Moisturizing',
    desc: 'An dice accommodare ius, porro',
    price: 55, slug: 'body-cream',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-34-600x803.jpg',
    name: 'Hydra On', category: 'Skin Solutions',
    desc: 'An dice accommodare ius, porro',
    price: 34, slug: 'hydra-on',
  },
  // Col 3
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-28-600x803.jpg',
    name: 'Hand Cream', category: 'Moisturizing',
    desc: 'An dice accommodare ius, porro',
    price: 52, slug: 'hand-cream',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/Shop-img-18-600x803.jpg',
    name: 'Body Mist', category: 'Body Oil',
    desc: 'An dice accommodare ius, porro',
    price: 45, slug: 'body-mist',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-32-600x803.jpg',
    name: 'Rewind Effect', category: 'Skin Solutions',
    desc: 'An dice accommodare ius, porro',
    price: 28, slug: 'rewind-effect',
  },
  // Col 4
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-34-600x803.jpg',
    name: 'Moist Lotion', category: 'Moisturizing',
    desc: 'An dice accommodare ius, porro',
    price: 43, slug: 'moist-lotion',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/shop-img6-new-600x803.jpg',
    name: 'Roll Eye Gel', category: 'Skin Solutions',
    desc: 'An dice accommodare ius, porro',
    price: 31, slug: 'roll-eye-gel',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/07/Shop-img-30-600x803.jpg',
    name: 'Clean Cream', category: 'Moisturizing',
    desc: 'An dice accommodare ius, porro',
    price: 32, slug: 'clean-cream',
  },
]

function ListItem({ product }) {
  const { addToCart } = useCart()
  const fullProduct = { ...product, images: [product.img], price: product.price }

  return (
    <div className="lp-item">
      <Link to={`/shop/${product.slug}`} className="lp-thumb">
        <img src={product.img} alt={product.name} loading="lazy" />
      </Link>
      <div className="lp-info">
        <Link to={`/shop/${product.slug}`} className="lp-name">{product.name.toUpperCase()}</Link>
        <p className="lp-desc">{product.desc}, porro</p>
        <p className={`lp-price ${product.sale ? 'lp-price--sale' : ''}`}>
          ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  )
}

export default function LatestProducts() {
  // Split into 4 columns of 3
  const cols = [
    products.slice(0, 3),
    products.slice(3, 6),
    products.slice(6, 9),
    products.slice(9, 12),
  ]

  return (
    <section className="latest-products">
      <div className="lp-container">
        <div className="section-header">
          <h2 className="section-title" style={{ fontFamily: 'Poppins', fontSize: '22px', letterSpacing: '3px', fontWeight: 500, textTransform: 'uppercase', color: '#1a1a1a', margin: '0 0 6px' }}>
            Latest Skincare Essentials
          </h2>
          <p className="section-subtitle">At vero eos et accusamus et iusto</p>
        </div>

        <div className="lp-grid">
          {cols.map((col, ci) => (
            <div key={ci} className="lp-col">
              {col.map(p => (
                <ListItem key={p.slug} product={p} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
