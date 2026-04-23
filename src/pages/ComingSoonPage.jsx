import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './ComingSoonPage.css'

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({})

  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate) - new Date()
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 })
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return timeLeft
}

export default function ComingSoonPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const { days, hours, mins, secs } = useCountdown('2025-12-01T00:00:00')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) { setSubmitted(true) }
  }

  return (
    <div className="coming-soon-page">
      {/* Background */}
      <div className="cs-bg" />

      <div className="cs-content">
        {/* Logo */}
        <Link to="/" className="cs-logo">
          <img src="/logo.png" alt="Biagiotti" style={{ height: 40, filter: 'invert(1)' }} />
        </Link>

        <span className="cs-eyebrow">Something Beautiful Is Coming</span>

        <h1 className="cs-heading">We're Getting<br />Ready For You</h1>

        <p className="cs-subtitle">
          Our new collection is launching soon. Be the first to know and receive<br />
          an exclusive early-access offer straight to your inbox.
        </p>

        {/* Countdown */}
        <div className="cs-countdown">
          {[
            { val: days, label: 'Days' },
            { val: hours, label: 'Hours' },
            { val: mins, label: 'Minutes' },
            { val: secs, label: 'Seconds' },
          ].map(({ val, label }) => (
            <div key={label} className="cs-count-unit">
              <span className="cs-count-num">{String(val ?? 0).padStart(2, '0')}</span>
              <span className="cs-count-label">{label}</span>
            </div>
          ))}
        </div>

        {/* Email form */}
        {submitted ? (
          <p className="cs-thankyou">✓ Thank you! We'll be in touch soon.</p>
        ) : (
          <form className="cs-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="cs-input"
            />
            <button type="submit" className="cs-submit">Notify Me</button>
          </form>
        )}

        <Link to="/" className="cs-back">← Back to Home</Link>
      </div>
    </div>
  )
}
