import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import './FaqPage.css'

const faqs = [
  {
    q: 'Are Biagiotti products suitable for sensitive skin?',
    a: 'Yes. All of our formulas are dermatologically tested and free from parabens, sulphates, and artificial fragrances. We recommend doing a patch test before first use. If you have specific concerns, consult your dermatologist.',
  },
  {
    q: 'Are your products cruelty-free and vegan?',
    a: 'All Biagiotti products are 100% cruelty-free — we never test on animals at any stage of development. The majority of our range is also fully vegan. Products that contain ingredients like beeswax or lanolin are clearly marked on the packaging.',
  },
  {
    q: 'What is your return and exchange policy?',
    a: 'We offer a 30-day return policy on all unopened products. If a product is opened and you experience an adverse reaction, please contact our customer care team and we will assist you with a return or exchange.',
  },
  {
    q: 'How long does shipping take?',
    a: 'Standard shipping within the US takes 3–5 business days. Express shipping is available at checkout and typically arrives in 1–2 business days. International orders typically take 7–14 business days depending on destination.',
  },
  {
    q: 'Do you offer free shipping?',
    a: 'Yes! We offer complimentary standard shipping on all orders over $150. International orders qualify for free shipping on orders over $200.',
  },
  {
    q: 'How do I find my perfect foundation shade?',
    a: 'We recommend using our online shade finder tool on each foundation product page. You can also visit one of our in-store concierge locations for a personalised shade match consultation with one of our beauty experts.',
  },
  {
    q: 'Are your products safe during pregnancy?',
    a: "While our products are formulated to the highest safety standards, we recommend consulting your healthcare provider before introducing new cosmetics during pregnancy. We offer a curated 'Pregnancy Safe' collection on our shop page.",
  },
  {
    q: 'How can I track my order?',
    a: 'Once your order has shipped, you will receive a confirmation email with your tracking number. You can use this to track your parcel directly on our website or with the courier.',
  },
]

export default function FaqPage() {
  const [open, setOpen] = useState(null)

  return (
    <div className="faq-page">
      <PageHeader
        title="FAQ"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg"
        breadcrumbs={[{ label: 'Pages', href: '#' }, { label: 'FAQ' }]}
      />

      <section className="faq-section">
        <div className="faq-container">
          <div className="section-header">
            <span className="section-tagline">got questions?</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Everything you need to know about our products, shipping, and policies.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item ${open === i ? 'faq-item--open' : ''}`}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span>{faq.q}</span>
                  <span className="faq-icon">{open === i ? '−' : '+'}</span>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="faq-cta">
            <p>Still have questions? We'd love to help.</p>
            <a href="/contact" className="faq-cta-btn">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  )
}
