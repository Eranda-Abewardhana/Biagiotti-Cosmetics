import { useEffect } from 'react'
import { useState } from 'react'
import './SubscribePopup.css'

export default function SubscribePopup({ open, onClose }) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSent(true)
      setTimeout(() => {
        setSent(false)
        setEmail('')
        onClose()
      }, 1800)
    }
  }

  if (!open) return null

  return (
    <div className="popup-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup-box">
        {/* Close */}
        <button className="popup-close" onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 29 29">
            <line stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" x1="3" y1="3" x2="26" y2="26"/>
            <line stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" x1="3" y1="26" x2="26" y2="3"/>
          </svg>
        </button>

        {/* Left decorative image */}
        <div className="popup-image">
          <img
            src="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/new-featured-home-3-img-2.jpg"
            alt="Stay in touch"
          />
        </div>

        {/* Content */}
        <div className="popup-content">
          <p className="popup-sub">subscribe</p>
          <h2 className="popup-title">Stay in Touch</h2>
          <p className="popup-text">
            Subscribe to our newsletter and we'll send you exclusive updates about new products, special offers and promotions.
          </p>

          {sent ? (
            <div className="popup-success">✓ Thank you for subscribing!</div>
          ) : (
            <form className="popup-form" onSubmit={handleSubmit}>
              <input
                autoFocus
                type="email"
                placeholder="E-mail address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="popup-input"
              />
              <button type="submit" className="popup-btn">Send</button>
            </form>
          )}

          <p className="popup-note">*At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.</p>
        </div>
      </div>
    </div>
  )
}
