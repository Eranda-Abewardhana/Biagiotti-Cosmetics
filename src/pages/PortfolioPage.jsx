import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import './PortfolioPage.css'

const galleryItems = [
  {
    id: 1,
    categories: ['bodycare'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg',
    title: 'Body Brush',
    subtitle: 'Bodycare',
  },
  {
    id: 2,
    categories: ['cosmetics'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/new-img-for-home-3.jpg',
    title: 'Foundation Model',
    subtitle: 'Cosmetics',
  },
  {
    id: 3,
    categories: ['cosmetics'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-4.jpg',
    title: 'Powder Blush',
    subtitle: 'Cosmetics',
  },
  {
    id: 4,
    categories: ['makeup'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-3.jpg',
    title: 'Lip Collection',
    subtitle: 'Make Up',
  },
  {
    id: 5,
    categories: ['bodycare'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-6.jpg',
    title: 'Body Oil Essentials',
    subtitle: 'Bodycare',
  },
  {
    id: 6,
    categories: ['makeup'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-banner-1.jpg',
    title: 'Eye Palette',
    subtitle: 'Make Up',
  },
  {
    id: 7,
    categories: ['cosmetics'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/rev-home-3-img-2.jpg',
    title: 'Skin Glow',
    subtitle: 'Cosmetics',
  },
  {
    id: 8,
    categories: ['bodycare'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg',
    title: 'Moisturising Ritual',
    subtitle: 'Bodycare',
  },
  {
    id: 9,
    categories: ['makeup'],
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-4.jpg',
    title: 'Glam Brushes',
    subtitle: 'Make Up',
  },
]

const tabs = [
  { key: 'all', label: 'Show All' },
  { key: 'bodycare', label: 'Bodycare' },
  { key: 'cosmetics', label: 'Cosmetics' },
  { key: 'makeup', label: 'Make Up' },
]

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeTab === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.categories.includes(activeTab))

  return (
    <div className="portfolio-page">
      <PageHeader
        title="Gallery"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg"
        breadcrumbs={[
          { label: 'Portfolio', href: '/portfolio' },
          { label: 'Gallery' },
        ]}
      />

      <div className="portfolio-container">
        {/* Filter tabs */}
        <div className="portfolio-tabs">
          {tabs.map(tab => (
            <button
              key={tab.key}
              className={`portfolio-tab ${activeTab === tab.key ? 'portfolio-tab--active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="portfolio-grid">
          {filtered.map(item => (
            <div
              key={item.id}
              className="portfolio-item"
              onClick={() => setLightbox(item)}
            >
              <img src={item.img} alt={item.title} loading="lazy" />
              <div className="portfolio-item-overlay">
                <div className="portfolio-item-info">
                  <p className="portfolio-item-subtitle">{item.subtitle}</p>
                  <h3 className="portfolio-item-title">{item.title}</h3>
                </div>
                <span className="portfolio-zoom">+</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <img src={lightbox.img} alt={lightbox.title} />
            <div className="lightbox-caption">
              <p>{lightbox.subtitle}</p>
              <h3>{lightbox.title}</h3>
            </div>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          </div>
        </div>
      )}
    </div>
  )
}
