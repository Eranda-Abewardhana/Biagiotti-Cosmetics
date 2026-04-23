import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import './AboutPage.css'

const stats = [
  { num: '15+', label: 'Years of Excellence' },
  { num: '200+', label: 'Products Created' },
  { num: '80+', label: 'Countries Worldwide' },
  { num: '1M+', label: 'Happy Customers' },
]

const values = [
  {
    icon: '✦',
    title: 'Pure Ingredients',
    desc: 'We source only the finest natural ingredients, ethically harvested and rigorously tested for purity and potency.',
  },
  {
    icon: '♡',
    title: 'Cruelty Free',
    desc: 'Every product in our range is 100% cruelty-free. We believe beauty should never come at the cost of animal welfare.',
  },
  {
    icon: '◎',
    title: 'Sustainable',
    desc: 'Our packaging is crafted from recycled materials, and we are committed to carbon-neutral operations by 2026.',
  },
  {
    icon: '✿',
    title: 'Science Meets Nature',
    desc: 'Our R&D team blends cutting-edge cosmetic science with time-honoured botanical wisdom for effective, gentle formulas.',
  },
]

export default function AboutPage() {
  return (
    <div className="about-page">
      <PageHeader
        title="About Us"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg"
        breadcrumbs={[{ label: 'Pages', href: '#' }, { label: 'About Us' }]}
      />

      {/* Brand Story */}
      <section className="about-story">
        <div className="about-container">
          <div className="about-story-grid">
            <div className="about-story-img">
              <img
                src="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg"
                alt="Biagiotti brand story"
              />
              <div className="about-story-accent" />
            </div>
            <div className="about-story-text">
              <span className="about-eyebrow">Our Story</span>
              <h2 className="about-heading">Beauty With Purpose,<br />Craft With Soul</h2>
              <p>Founded in 2009, Biagiotti was born from a singular obsession: creating cosmetics that feel as good as they look. Our founder, Isabella Biagiotti, spent years studying botanical science and couture makeup artistry before launching our first collection from a small studio in Florence.</p>
              <p>Today, our formulations are developed by a team of 40 scientists and beauty artists, all united by the belief that luxurious results should never compromise the health of your skin or the health of our planet.</p>
              <Link to="/contact" className="about-cta-btn">Work With Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="about-container">
          <div className="about-stats-grid">
            {stats.map(s => (
              <div key={s.label} className="about-stat">
                <span className="about-stat-num">{s.num}</span>
                <span className="about-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="about-container">
          <div className="section-header">
            <span className="section-tagline">what we stand for</span>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="about-values-grid">
            {values.map(v => (
              <div key={v.title} className="about-value-card">
                <div className="about-value-icon">{v.icon}</div>
                <h3 className="about-value-title">{v.title}</h3>
                <p className="about-value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Banner */}
      <section className="about-mission">
        <div className="about-mission-inner">
          <span className="section-tagline" style={{ color: '#e8b4a0' }}>our mission</span>
          <h2 className="about-mission-heading">
            "To redefine luxury beauty — making it inclusive,<br />sustainable, and endlessly inspiring."
          </h2>
          <Link to="/shop" className="about-mission-btn">Explore Our Range</Link>
        </div>
      </section>
    </div>
  )
}
