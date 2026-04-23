import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import './PricingPage.css'

const plans = [
  {
    name: 'Starter',
    tagline: 'Perfect for beginners',
    price: { monthly: 19, yearly: 15 },
    color: '#f7f3f0',
    textColor: '#1a1a1a',
    features: [
      'Access to 20 curated products',
      'Monthly beauty box (2 samples)',
      'Email-only customer support',
      'Free shipping on orders $80+',
      'Beauty tips newsletter',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Signature',
    tagline: 'Our most popular plan',
    price: { monthly: 49, yearly: 39 },
    color: '#1a1a1a',
    textColor: 'white',
    features: [
      'Full catalogue access (200+ products)',
      'Monthly beauty box (5 premium samples)',
      'Priority email & chat support',
      'Free shipping on all orders',
      'Early access to new launches',
      'Exclusive members-only discounts (15%)',
      'Personalised shade consultation',
    ],
    cta: 'Get Signature',
    highlighted: true,
  },
  {
    name: 'Luxe',
    tagline: 'The ultimate experience',
    price: { monthly: 99, yearly: 79 },
    color: '#f7f3f0',
    textColor: '#1a1a1a',
    features: [
      'Everything in Signature',
      'Quarterly luxury gift set',
      'Dedicated beauty concierge',
      'Annual in-person consultation',
      'VIP event invitations',
      'Free express shipping always',
      '25% members discount',
    ],
    cta: 'Go Luxe',
    highlighted: false,
  },
]

export default function PricingPage() {
  const [yearly, setYearly] = useState(false)

  return (
    <div className="pricing-page">
      <PageHeader
        title="Pricing Plans"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg"
        breadcrumbs={[{ label: 'Pages', href: '#' }, { label: 'Pricing Plans' }]}
      />

      <section className="pricing-section">
        <div className="pricing-container">
          <div className="section-header">
            <span className="section-tagline">membership</span>
            <h2 className="section-title">Choose Your Beauty Plan</h2>
            <p className="section-subtitle">Join our members community for exclusive access, discounts, and curated boxes.</p>
          </div>

          {/* Toggle */}
          <div className="pricing-toggle">
            <span className={!yearly ? 'pricing-toggle-label--active' : 'pricing-toggle-label'}>Monthly</span>
            <button
              className={`pricing-toggle-btn ${yearly ? 'pricing-toggle-btn--on' : ''}`}
              onClick={() => setYearly(y => !y)}
              aria-label="Toggle billing period"
            >
              <span className="pricing-toggle-knob" />
            </button>
            <span className={yearly ? 'pricing-toggle-label--active' : 'pricing-toggle-label'}>
              Yearly <span className="pricing-save-badge">Save 20%</span>
            </span>
          </div>

          {/* Cards */}
          <div className="pricing-grid">
            {plans.map(plan => (
              <div
                key={plan.name}
                className={`pricing-card ${plan.highlighted ? 'pricing-card--highlighted' : ''}`}
                style={{ background: plan.color, color: plan.textColor }}
              >
                {plan.highlighted && <div className="pricing-popular-badge">Most Popular</div>}
                <div className="pricing-card-top">
                  <h3 className="pricing-plan-name">{plan.name}</h3>
                  <p className="pricing-plan-tagline">{plan.tagline}</p>
                  <div className="pricing-price">
                    <span className="pricing-currency">$</span>
                    <span className="pricing-amount">{yearly ? plan.price.yearly : plan.price.monthly}</span>
                    <span className="pricing-period">/mo</span>
                  </div>
                </div>

                <ul className="pricing-features">
                  {plan.features.map((f, i) => (
                    <li key={i}>
                      <span className="pricing-check">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`pricing-cta-btn ${plan.highlighted ? 'pricing-cta-btn--light' : 'pricing-cta-btn--dark'}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
