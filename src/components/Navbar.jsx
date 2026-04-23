import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Navbar.css'

const navLeft = [
  {
    label: 'Home',
    href: '/',
    dropdown: [
      { label: 'Cosmetics Home', href: '/' },
      { label: 'Grid Home', href: '/' },
      { label: 'Product Gallery', href: '/shop' },
      { label: 'Fullscreen Slider', href: '/' },
      { label: 'Skincare Home', href: '/' },
      { label: 'Landing', href: '/' },
    ],
  },
  {
    label: 'Pages',
    href: '#',
    dropdown: [
      { label: 'About Us', href: '/' },
      { label: 'Our Team', href: '/' },
      { label: 'FAQ Page', href: '/' },
      { label: 'Coming Soon', href: '/' },
      { label: 'Pricing Plans', href: '/' },
    ],
  },
  {
    label: 'Blog',
    href: '#',
    dropdown: [
      { label: 'Standard', href: '#' },
      { label: 'Centered', href: '#' },
      { label: 'No Sidebar', href: '#' },
    ],
  },
]

const navRight = [
  {
    label: 'Shop',
    href: '/shop',
    mega: true,
    columns: [
      {
        title: 'Product Types',
        links: [
          { label: 'Standard', href: '/shop/a-dream' },
          { label: 'Grouped', href: '/shop' },
          { label: 'Variable', href: '/shop/face-potion' },
          { label: 'External', href: '/shop' },
          { label: 'Virtual', href: '/shop' },
          { label: 'Downloadable', href: '/shop' },
          { label: 'New', href: '/shop/s-dream' },
          { label: 'Sold', href: '/shop' },
          { label: 'On Sale', href: '/shop/beauty-toner' },
        ],
      },
      {
        title: 'Shop Lists',
        links: [
          { label: 'Right Sidebar', href: '/shop' },
          { label: 'Left Sidebar', href: '/shop' },
          { label: 'No Sidebar', href: '/shop' },
          { label: 'Filter by Category', href: '/shop' },
          { label: 'Product Carousel', href: '/shop' },
          { label: 'Product Exhibition List', href: '/shop' },
          { label: 'Simple List', href: '/shop' },
        ],
      },
      {
        title: 'Shop Layouts',
        links: [
          { label: 'Two Columns', href: '/shop' },
          { label: 'Three Columns', href: '/shop' },
          { label: 'Three Columns Wide', href: '/shop' },
          { label: 'Four Columns', href: '/shop' },
          { label: 'Four Columns Wide', href: '/shop' },
          { label: 'Five Columns', href: '/shop' },
          { label: 'Five Columns Wide', href: '/shop' },
          { label: 'Six Columns Wide', href: '/shop' },
        ],
      },
      {
        title: 'Shop Pages',
        links: [
          { label: 'My Account', href: '#' },
          { label: 'Cart', href: '#' },
          { label: 'Wishlist', href: '#' },
          { label: 'Checkout', href: '#' },
          { label: 'Order Tracking', href: '#' },
        ],
      },
    ],
  },
  {
    label: 'Portfolio',
    href: '/portfolio',
    dropdown: [
      { label: 'Gallery', href: '/portfolio' },
      { label: 'Standard', href: '/portfolio' },
      { label: 'Two Columns', href: '/portfolio' },
      { label: 'Three Columns', href: '/portfolio' },
      { label: 'Four Columns', href: '/portfolio' },
    ],
  },
  {
    label: 'Contact',
    href: '/contact',
    dropdown: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Get in Touch', href: '/contact' },
    ],
  },
]

/* ---- Dropdown Component ---- */
function DropdownMenu({ items }) {
  return (
    <div className="nav-dropdown">
      <ul>
        {items.map(item => (
          <li key={item.label}>
            <Link to={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---- Mega Menu Component ---- */
function MegaMenu({ columns }) {
  return (
    <div className="nav-mega">
      <div className="nav-mega-inner">
        {columns.map(col => (
          <div key={col.title} className="nav-mega-col">
            <h6 className="nav-mega-title">{col.title}</h6>
            <ul>
              {col.links.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---- Single Nav Item ---- */
function NavItem({ item, isActive }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  // Close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const hasSubmenu = item.dropdown || item.mega

  return (
    <li
      ref={ref}
      className={`nav-item ${open ? 'nav-item--open' : ''} ${isActive ? 'nav-item--active' : ''}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link to={item.href} className="nav-link" onClick={() => setOpen(false)}>
        {item.label}
        {hasSubmenu && <span className="nav-arrow">›</span>}
      </Link>
      {open && item.dropdown && <DropdownMenu items={item.dropdown} />}
      {open && item.mega && <MegaMenu columns={item.columns} />}
    </li>
  )
}

/* ---- Mini Cart ---- */
function MiniCart({ onClose }) {
  const { items, cartTotal, removeFromCart, cartCount } = useCart()
  const navigate = useNavigate()
  const ref = useRef(null)

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [onClose])

  return (
    <div className="mini-cart" ref={ref}>
      {items.length === 0 ? (
        <div className="mini-cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/shop" onClick={onClose} className="mini-cart-shop-btn">Shop Now</Link>
        </div>
      ) : (
        <>
          <div className="mini-cart-items">
            {items.map(({ product, quantity }) => (
              <div key={product.slug} className="mini-cart-item">
                <img src={product.images[0]} alt={product.name} className="mini-cart-img" />
                <div className="mini-cart-item-info">
                  <p className="mini-cart-item-name">{product.name}</p>
                  <p className="mini-cart-item-qty">{quantity} × ${product.price.toFixed(2)}</p>
                </div>
                <button
                  className="mini-cart-remove"
                  onClick={() => removeFromCart(product.slug)}
                  aria-label="Remove"
                >×</button>
              </div>
            ))}
          </div>
          <div className="mini-cart-footer">
            <div className="mini-cart-total">
              <span>TOTAL:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="mini-cart-actions">
              <button className="mini-cart-btn" onClick={() => { navigate('/cart'); onClose() }}>View Cart</button>
              <button className="mini-cart-btn mini-cart-btn--checkout" onClick={onClose}>Check Out</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [miniCartOpen, setMiniCartOpen] = useState(false)
  const location = useLocation()
  const { cartCount } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location])

  const isActive = (href) => location.pathname === href

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--sticky' : ''}`} id="top">
        <div className="navbar-inner">

          {/* 1. Wishlist — far left */}
          <Link to="#" className="navbar-wishlist">
            <span className="wishlist-heart">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="13" viewBox="2.509 5.441 19.902 15.583">
                <path stroke="currentColor" strokeWidth="0.9" strokeMiterlimit="10" fill="none"
                  d="M12.5,20.514c-2.217-0.705-4.058-2.137-4.058-2.137c-1.704-1.273-2.892-2.516-2.892-2.516c-0.708-0.699-1.3-1.494-1.753-2.385c-0.708-1.389-0.971-3.06-0.464-4.563C3.982,6.993,5.958,6.29,5.958,6.29c1.351-0.485,3.188-0.513,4.595,0.244C11.96,7.291,12.5,8.482,12.5,8.482s0.541-1.191,1.945-1.949c1.409-0.757,3.245-0.729,4.598-0.244c0,0,1.975,0.703,2.623,2.624c0.508,1.503,0.244,3.174-0.465,4.563c-0.452,0.891-1.044,1.686-1.752,2.385c0,0-1.188,1.242-2.893,2.516C16.557,18.377,14.717,19.809,12.5,20.514z" />
              </svg>
            </span>
            <span>Wishlist</span>
          </Link>

          {/* 2. Left nav (Home, Pages, Blog) */}
          <nav className="navbar-nav navbar-nav--left">
            <ul>
              {navLeft.map(item => (
                <NavItem key={item.label} item={item} isActive={isActive(item.href)} />
              ))}
            </ul>
          </nav>

          {/* 3. Center logo */}
          <div className="navbar-logo">
            <Link to="/">
              <img src="/logo.png" alt="Biagiotti" className="logo-dark" />
            </Link>
          </div>

          {/* 4. Right nav (Shop, Portfolio, Contact) */}
          <nav className="navbar-nav navbar-nav--right">
            <ul>
              {navRight.map(item => (
                <NavItem key={item.label} item={item} isActive={isActive(item.href)} />
              ))}
            </ul>
          </nav>

          {/* 5. Action icons — far right */}
          <div className="navbar-icons">
            <button className="nav-icon" onClick={() => setSearchOpen(o => !o)} aria-label="Search">
              <svg width="17" height="17" viewBox="0 0 25 25" fill="none">
                <path fill="currentColor" d="M16.963,15.664c1.21-1.302,1.957-3.041,1.957-4.955c0-4.021-3.271-7.293-7.293-7.293c-4.021,0-7.292,3.271-7.292,7.293c0,4.021,3.271,7.292,7.292,7.292c1.747,0,3.352-0.619,4.609-1.647l4.871,4.59l0.686-0.729L16.963,15.664z M5.334,10.709c0-3.47,2.823-6.293,6.292-6.293s6.293,2.823,6.293,6.293c0,3.469-2.823,6.292-6.293,6.292S5.334,14.179,5.334,10.709z"/>
              </svg>
            </button>
            <button className="nav-icon" aria-label="Cart" onClick={() => setMiniCartOpen(o => !o)} id="cart-icon-btn">
              <svg width="13" height="19" viewBox="2 1.844 16 21.561" fill="none">
                <path fill="currentColor" d="M14.295,7.404v-1.51c0-0.041-0.05-4.05-4.342-4.05c-3.092,0-4.139,2.505-4.263,3.875v1.685H2v16h16v-16H14.295z M6.688,5.765c0.011-0.119,0.303-2.921,3.265-2.921c3.227,0,3.34,2.739,3.342,3.05v1.51H6.688V5.765z M17,22.404H3v-14h2.69v4c-0.133,0.13-0.216,0.311-0.216,0.512c0,0.396,0.321,0.717,0.716,0.717c0.396,0,0.717-0.32,0.717-0.717c0-0.201-0.083-0.382-0.217-0.512l-0.001-4h6.606v4c-0.133,0.13-0.217,0.311-0.217,0.512c0,0.396,0.32,0.717,0.717,0.717c0.395,0,0.717-0.32,0.717-0.717c0-0.201-0.084-0.381-0.217-0.512v-4H17V22.404z"/>
              </svg>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
            {miniCartOpen && <MiniCart onClose={() => setMiniCartOpen(false)} />}
            <button className="nav-icon nav-hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
              <svg width="30" height="14" viewBox="0 0 50 20">
                <rect x="5" y="1"  width="40" height="1.8" fill="currentColor" />
                <rect x="5" y="9"  width="40" height="1.8" fill="currentColor" />
                <rect x="5" y="17" width="40" height="1.8" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="search-bar">
            <div className="search-bar-inner">
              <input autoFocus type="text" placeholder="Search products..." className="search-input" />
              <button className="search-close" onClick={() => setSearchOpen(false)} aria-label="Close">
                <svg width="16" height="16" viewBox="0 0 29 29">
                  <line stroke="currentColor" strokeWidth="1.5" x1="3" y1="3" x2="26" y2="26"/>
                  <line stroke="currentColor" strokeWidth="1.5" x1="3" y1="26" x2="26" y2="3"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}>
        <div className="mobile-drawer-header">
          <img src="/logo.png" alt="Biagiotti" style={{ height: 28 }} />
          <button onClick={() => setMobileOpen(false)} className="mobile-close" aria-label="Close">✕</button>
        </div>
        <nav className="mobile-nav">
          {[...navLeft, ...navRight].map(item => (
            <div key={item.label} className="mobile-nav-item">
              <Link to={item.href} onClick={() => setMobileOpen(false)}>{item.label}</Link>
            </div>
          ))}
        </nav>
        <div className="mobile-drawer-footer">
          <Link to="/shop" onClick={() => setMobileOpen(false)} className="mobile-shop-btn">Shop Now</Link>
        </div>
      </div>
      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />}
    </>
  )
}
