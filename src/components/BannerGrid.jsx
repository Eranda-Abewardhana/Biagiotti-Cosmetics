import './BannerGrid.css'

const banners = [
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg',
    subtitle: 'Perfect',
    title: 'Foundation',
    href: '#',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-4.jpg',
    subtitle: 'Organic',
    title: 'Body Oil',
    href: '#',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-3.jpg',
    subtitle: 'Must Have',
    title: 'Make Up',
    href: '#',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-banner-1.jpg',
    subtitle: 'Organic',
    title: 'Foundation',
    href: '#',
  },
]

export default function BannerGrid() {
  return (
    <section id="shop" className="banner-grid">
      {banners.map((b, i) => (
        <a href={b.href} key={i} className="banner-item">
          <div className="banner-image">
            <img src={b.img} alt={b.title} loading="lazy" />
          </div>
          <div className="banner-text">
            <p className="banner-subtitle">{b.subtitle}</p>
            <h3 className="banner-title">{b.title}</h3>
          </div>
        </a>
      ))}
    </section>
  )
}
