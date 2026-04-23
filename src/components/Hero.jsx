import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const slides = [
  {
    bg: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-4.jpg',
    script: 'velvet beauty',
    heading: 'Original Style',
    text: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores te quas.',
    btn: 'View More',
    btnHref: '/shop',
    align: 'left',
  },
  {
    bg: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg',
    script: 'pure essence',
    heading: 'Perfect Beauty',
    text: 'Discover our curated collection of premium cosmetics, crafted for the modern woman who values elegance and quality above all.',
    btn: 'Shop Now',
    btnHref: '/shop',
    align: 'left',
  },
  {
    bg: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/rev-home-3-img-2.jpg',
    script: 'new arrivals',
    heading: 'Brand New Look',
    text: 'Explore our latest arrivals — bold colours, silky textures and luxurious formulas that make every moment radiant.',
    btn: 'Explore',
    btnHref: '/shop',
    align: 'left',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [direction, setDirection] = useState('next')

  const go = useCallback((next, dir) => {
    if (animating) return
    setDirection(dir)
    setAnimating(true)
    setTimeout(() => {
      setCurrent(next)
      setAnimating(false)
    }, 550)
  }, [animating])

  const prev = () => go((current - 1 + slides.length) % slides.length, 'prev')
  const next = () => go((current + 1) % slides.length, 'next')

  useEffect(() => {
    const timer = setInterval(() => next(), 7000)
    return () => clearInterval(timer)
  }, [current])

  const slide = slides[current]

  return (
    <section className="hero" id="home">
      {/* Slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? 'hero-slide--active' : ''} ${
            i === current && animating ? `hero-slide--out-${direction}` : ''
          }`}
          style={{ backgroundImage: `url(${s.bg})` }}
          aria-hidden={i !== current}
        />
      ))}

      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className={`hero-content hero-content--${slide.align} ${animating ? 'hero-content--fade' : 'hero-content--in'}`}>
        <div className="hero-content-inner">
          <span className="hero-script">{slide.script}</span>
          <h1 className="hero-heading">{slide.heading.toUpperCase()}</h1>
          <p className="hero-text">{slide.text}</p>
          <Link to={slide.btnHref} className="hero-btn">{slide.btn}</Link>
        </div>
      </div>

      {/* Prev / Next */}
      <button className="hero-nav hero-nav--prev" onClick={prev} aria-label="Previous slide">
        <svg width="8" height="14" viewBox="0 0 8 14"><path stroke="currentColor" strokeWidth="1.2" fill="none" d="M7,1L1,7l6,6"/></svg>
        Prev
      </button>
      <button className="hero-nav hero-nav--next" onClick={next} aria-label="Next slide">
        Next
        <svg width="8" height="14" viewBox="0 0 8 14"><path stroke="currentColor" strokeWidth="1.2" fill="none" d="M1,1l6,6L1,13"/></svg>
      </button>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'hero-dot--active' : ''}`}
            onClick={() => go(i, i > current ? 'next' : 'prev')}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
