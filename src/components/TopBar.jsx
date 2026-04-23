import './TopBar.css'

export default function TopBar({ onSubscribe }) {
  return (
    <div className="top-bar">
      <div className="top-bar-inner">
        <div className="top-bar-left">
          <a href="mailto:biagiottitheme@gmail.com" className="top-bar-link">
            biagiottitheme@gmail.com
          </a>
        </div>
        <div className="top-bar-center">
          <span className="top-bar-promo">Free shipping on international orders of $150+</span>
        </div>
        <div className="top-bar-right">
          <a href="#login" className="top-bar-link">Log In</a>
          <span className="top-bar-sep">|</span>
          <button className="top-bar-link top-bar-btn" onClick={onSubscribe}>Subscribe</button>
        </div>
      </div>
    </div>
  )
}
