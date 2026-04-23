import { Link } from 'react-router-dom'
import './BlogSection.css'

const posts = [
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg',
    day: '08', month: 'Apr',
    cat: 'Lipstick', author: 'Jenny Lee',
    title: 'The Cosmetics World',
    excerpt: 'Est diam debiris an, error recusabo id pro, quo elipit civibus ut. Mel ut tamquam erroribus, ad nonumy vituperata mei.',
    slug: 'cosmetics-world',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-4.jpg',
    day: '08', month: 'Apr',
    cat: 'Lipstick', author: 'Jenny Lee',
    title: 'Prep a Good Primer',
    excerpt: 'Est diam debiris an, error recusabo id pro, quo elipit civibus ut. Mel ut tamquam erroribus, ad nonumy vituperata mei.',
    slug: 'prep-good-primer',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg',
    day: '08', month: 'Apr',
    cat: 'Lipstick', author: 'Jenny Lee',
    title: 'Know How to Apply It',
    excerpt: 'Est diam debiris an, error recusabo id pro, quo elipit civibus ut. Mel ut tamquam erroribus, ad nonumy vituperata mei.',
    slug: 'know-how-apply',
  },
  {
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-3.jpg',
    day: '08', month: 'Apr',
    cat: 'Lipstick', author: 'Jenny Lee',
    title: '50 Shades of Great',
    excerpt: 'Est diam debiris an, error recusabo id pro, quo elipit civibus ut. Mel ut tamquam erroribus, ad nonumy vituperata mei.',
    slug: '50-shades',
  },
]

export default function BlogSection() {
  return (
    <section className="blog-section">
      {/* Decorative powder smear */}
      <div className="blog-smear" aria-hidden="true" />

      <div className="blog-container">
        <div className="section-header">
          <span className="section-tagline">perfect shades</span>
          <h2 className="section-title">Find Your Beauty Match</h2>
          <p className="section-subtitle">At vero eos et accusamus et iusto</p>
        </div>

        <div className="blog-grid">
          {posts.map(post => (
            <article key={post.slug} className="blog-card">
              {/* Image + date badge */}
              <Link to={`/blog/${post.slug}`} className="blog-image-wrap">
                <img src={post.img} alt={post.title} loading="lazy"
                onError={e => {
                  const fallbacks = [
                    'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg',
                    'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-4.jpg',
                    'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg',
                    'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-3.jpg',
                  ]
                  const idx = posts.indexOf(post) % fallbacks.length
                  if (e.target.src !== fallbacks[idx]) e.target.src = fallbacks[idx]
                }}
              />
                <div className="blog-date-badge">
                  <span className="blog-date-month">{post.month}</span>
                  <span className="blog-date-day">{post.day}</span>
                </div>
              </Link>

              {/* Post meta */}
              <div className="blog-card-body">
                <p className="blog-meta">
                  <span className="blog-cat">{post.cat}</span>
                  <span className="blog-sep"> – </span>
                  <span className="blog-author">By <span className="blog-author-name">{post.author}</span></span>
                </p>
                <h3 className="blog-title">
                  <Link to={`/blog/${post.slug}`}>{post.title.toUpperCase()}</Link>
                </h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="blog-read-more">Read More</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
