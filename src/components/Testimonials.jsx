import { useState, useEffect } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    quote: "I don't work with a glam squad to get me together for the red carpet. I really enjoy the time it takes to do it myself, to choose my clothes and do my own makeup and my own hair.",
    author: 'Dita Von Teese',
  },
  {
    quote: "Beauty is being the best possible version of yourself on the inside and out. The right cosmetics are a powerful tool for self-expression and confidence.",
    author: 'Sophia Loren',
  },
  {
    quote: "The best thing is to look natural, but it takes makeup to look natural. Biagiotti gives me everything I need to achieve that effortless elegance.",
    author: 'Calvin Klein',
  },
]

// Rose petal SVG paths (decorative) — elongated teardrop petal shape
function RosePetal({ className, style }) {
  return (
    <svg className={`petal ${className}`} style={style} viewBox="0 0 50 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse
        cx="25" cy="55" rx="22" ry="50"
        fill="#c4446c"
        opacity="0.82"
        transform="rotate(-8,25,55)"
      />
      <ellipse
        cx="25" cy="45" rx="14" ry="36"
        fill="#e0607a"
        opacity="0.5"
        transform="rotate(-8,25,55)"
      />
    </svg>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)

  const goTo = (i) => {
    if (animating || i === active) return
    setAnimating(true)
    setTimeout(() => {
      setActive(i)
      setAnimating(false)
    }, 350)
  }

  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length)
  const next = () => goTo((active + 1) % testimonials.length)

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [active])

  const t = testimonials[active]

  return (
    <section className="testimonials">
      {/* Decorative petals */}
      <RosePetal className="petal--1" style={{ bottom: '8%', left: '6%', width: 90, transform: 'rotate(-20deg)' }} />
      <RosePetal className="petal--2" style={{ bottom: '12%', left: '10%', width: 60, transform: 'rotate(15deg)' }} />
      <RosePetal className="petal--3" style={{ top: '15%', right: '5%', width: 80, transform: 'rotate(40deg)' }} />
      <RosePetal className="petal--4" style={{ top: '8%', right: '9%', width: 55, transform: 'rotate(-10deg)' }} />

      {/* Background watermark script */}
      <div className="testimonials-watermark">You said about us</div>

      <div className="testimonials-inner">
        <div className="testimonials-header">
          <span className="testimonials-script">perfect shades</span>
          <h2 className="testimonials-title">Testimonials</h2>
        </div>

        {/* Prev */}
        <button className="test-nav test-nav--prev" onClick={prev} aria-label="Previous">‹</button>

        {/* Quote */}
        <div className={`testimonials-quote ${animating ? 'testimonials-quote--fade' : 'testimonials-quote--in'}`}>
          <p className="testimonials-text">"{t.quote}"</p>
          <p className="testimonials-author">— {t.author} —</p>
        </div>

        {/* Next */}
        <button className="test-nav test-nav--next" onClick={next} aria-label="Next">›</button>

        {/* Dots */}
        <div className="testimonials-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`test-dot ${i === active ? 'test-dot--active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
