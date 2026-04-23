import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './CartPage.css'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart()
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)

  const applyCoupon = () => {
    if (coupon.trim()) setCouponApplied(true)
  }

  return (
    <div className="cart-page">
      {/* Page header */}
      <div className="cart-page-header">
        <h1 className="cart-page-title">Cart</h1>
      </div>

      <div className="cart-page-body">
        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is currently empty.</p>
            <Link to="/shop" className="cart-empty-btn">Return to Shop</Link>
          </div>
        ) : (
          <>
            {/* Cart Table */}
            <div className="cart-table-wrap">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th className="cart-th-remove"></th>
                    <th className="cart-th-product">Product</th>
                    <th className="cart-th-price">Price</th>
                    <th className="cart-th-qty">Quantity</th>
                    <th className="cart-th-sub">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(({ product, quantity }) => (
                    <tr key={product.slug} className="cart-row">
                      <td className="cart-td-remove">
                        <button
                          className="cart-remove-btn"
                          onClick={() => removeFromCart(product.slug)}
                          aria-label="Remove"
                        >×</button>
                      </td>
                      <td className="cart-td-product">
                        <Link to={`/shop/${product.slug}`} className="cart-product-img-link">
                          <img src={product.images[0]} alt={product.name} className="cart-product-img" />
                        </Link>
                        <Link to={`/shop/${product.slug}`} className="cart-product-name">{product.name}</Link>
                      </td>
                      <td className="cart-td-price">${product.price.toFixed(2)}</td>
                      <td className="cart-td-qty">
                        <div className="cart-qty-stepper">
                          <button onClick={() => updateQuantity(product.slug, quantity - 1)}>−</button>
                          <span>{quantity}</span>
                          <button onClick={() => updateQuantity(product.slug, quantity + 1)}>+</button>
                        </div>
                      </td>
                      <td className="cart-td-sub">${(product.price * quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Coupon + Update row */}
              <div className="cart-actions-row">
                <div className="cart-coupon">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    className="cart-coupon-input"
                  />
                  <button className="cart-coupon-btn" onClick={applyCoupon}>Apply Coupon</button>
                  {couponApplied && <span className="cart-coupon-msg">Coupon applied!</span>}
                </div>
                <button className="cart-update-btn" onClick={() => {}}>Update Cart</button>
              </div>
            </div>

            {/* Cart Totals */}
            <div className="cart-totals">
              <h2 className="cart-totals-title">Cart Totals</h2>
              <table className="cart-totals-table">
                <tbody>
                  <tr>
                    <th>Subtotal</th>
                    <td>${cartTotal.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <th>Total</th>
                    <td className="cart-total-final">${cartTotal.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
              <Link to="/contact" className="cart-checkout-btn">Proceed to Checkout</Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
