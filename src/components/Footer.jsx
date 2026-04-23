import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer({ onSubscribe }) {
  return (
    <footer className="footer">
      {/* Main footer */}
      <div className="footer-main">
        <div className="footer-grid">
          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <div className="footer-contact">
              <p><em>Address: <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">Seestrasse 21, Zurich</a></em></p>
              <p><em>E-mail: <a href="mailto:biagiottitheme@gmail.com">biagiottitheme@gmail.com</a></em></p>
              <p><em>Phone: <a href="tel:+994117253912">+99 411 725 39 12</a></em></p>
            </div>
          </div>

          {/* Center: logo & description */}
          <div className="footer-col footer-col--center">
            <div className="footer-logo">
              <Link to="/"><img src="/logo_white.png" alt="Biagiotti" /></Link>
            </div>
            <p className="footer-desc">An oasis of online beauty built specifically so your new cosmetics site can take everyone's breaths away.</p>
            <div className="footer-socials">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon">f</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="social-icon">t</a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon">in</a>
              <a href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="social-icon">p</a>
            </div>
          </div>

          {/* Right: Collections + Subscribe */}
          <div className="footer-col footer-col--right">
            <h4 className="footer-heading">Collections</h4>
            <ul className="footer-links">
              <li><Link to="/shop">Body Oil Collection</Link></li>
              <li><Link to="/shop">Skin Solutions Series</Link></li>
              <li><Link to="/shop">Moisturising Range</Link></li>
            </ul>
            <button className="footer-subscribe-btn" onClick={onSubscribe}>
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <nav className="footer-bottom-nav">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms & Conditions</Link>
            <Link to="/">About</Link>
            <Link to="/shop">Shipping Info</Link>
            <Link to="/shop">Returns / Exchanges</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <p className="footer-copyright">© {new Date().getFullYear()} Biagiotti. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
