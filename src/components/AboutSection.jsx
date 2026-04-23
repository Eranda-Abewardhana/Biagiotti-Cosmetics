import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './AboutSection.css'

export default function AboutSection() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`about-section ${visible ? 'about-section--visible' : ''}`} id="about" ref={ref}>
      {/* Left decorative blob */}
      <div className="about-blob">
        <img
          src="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-1.png"
          alt="Decorative"
          className="about-blob-img"
          onError={e => { e.target.style.display = 'none' }}
        />
        {/* SVG blob fallback */}
        <svg className="about-blob-svg" viewBox="0 0 220 280" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 30,60 C 0,20 60,-10 110,10 C 160,30 210,50 200,110 C 190,170 160,220 110,240 C 60,260 0,250 20,180 C 40,110 60,100 30,60 Z"
            fill="#f5e6d3"
          />
        </svg>
      </div>

      {/* Right editorial image */}
      <div className="about-image">
        <img
          src="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-2.jpg"
          alt="About Biagiotti"
          loading="lazy"
          onError={e => {
            e.target.src = 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/new-img-for-home-3.jpg'
          }}
        />
      </div>

      {/* Text content */}
      <div className="about-content">
        <div className="about-script">perfect shades</div>
        <h2 className="about-title">About This<br/>Cosmetic Brand</h2>
        <p className="about-text">
          At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium
          voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint
          occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt
          mollitia animi. At vero cos et accusamus et iusto odi. No brute nonumam elaboraret
          ius, eu sint omnesque deserunt mei.
        </p>
        <p className="about-text">
          Audiam vidisse debitis ea pro, nec in natum iudoctam. Et cum alia comprehensam.
          Sumo ornatus ad per, pri ei epicuri consulatu, eund iusto pro an. Et sed nihil pericula.
        </p>
        <div className="about-actions">
          <Link to="/shop" className="about-btn about-btn--solid">Shop Now</Link>
          <Link to="/contact" className="about-btn about-btn--outline">Contact Us</Link>
        </div>
      </div>
    </section>
  )
}
