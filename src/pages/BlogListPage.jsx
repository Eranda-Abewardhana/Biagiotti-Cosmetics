import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { blogPosts } from '../data/blogPosts'
import './BlogListPage.css'

const categories = ['All', 'Lipstick', 'Skincare', 'Makeup Tips', 'Trends', 'Fragrance']

export default function BlogListPage() {
  return (
    <div className="blog-list-page">
      <PageHeader
        title="Our Blog"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg"
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <div className="blp-container">
        <div className="blp-layout">
          {/* Main posts grid */}
          <main className="blp-main">
            <div className="blp-grid">
              {blogPosts.map(post => (
                <article key={post.slug} className="blp-card">
                  <Link to={`/blog/${post.slug}`} className="blp-img-wrap">
                    <img src={post.img} alt={post.title} loading="lazy"
                      onError={e => { e.target.src = 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg' }}
                    />
                    <div className="blp-date-badge">
                      <span className="blp-month">{post.month}</span>
                      <span className="blp-day">{post.day}</span>
                    </div>
                  </Link>
                  <div className="blp-card-body">
                    <p className="blp-meta">
                      <span className="blp-cat">{post.category}</span>
                      <span className="blp-sep"> — </span>
                      <span>By <span className="blp-author">{post.author}</span></span>
                    </p>
                    <h2 className="blp-title">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="blp-excerpt">{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="blp-read-more">Read More</Link>
                  </div>
                </article>
              ))}
            </div>
          </main>

          {/* Sidebar */}
          <aside className="blp-sidebar">
            {/* Search */}
            <div className="blp-widget">
              <h4 className="blp-widget-title">Search</h4>
              <div className="blp-search">
                <input type="text" placeholder="Search posts..." className="blp-search-input" />
                <button className="blp-search-btn">→</button>
              </div>
            </div>

            {/* Categories */}
            <div className="blp-widget">
              <h4 className="blp-widget-title">Categories</h4>
              <ul className="blp-cat-list">
                {categories.filter(c => c !== 'All').map(cat => (
                  <li key={cat}>
                    <Link to={`/blog?cat=${cat.toLowerCase()}`}>{cat}</Link>
                    <span className="blp-cat-count">
                      ({blogPosts.filter(p => p.category === cat).length})
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Posts */}
            <div className="blp-widget">
              <h4 className="blp-widget-title">Recent Posts</h4>
              <div className="blp-recent">
                {blogPosts.slice(0, 3).map(post => (
                  <Link key={post.slug} to={`/blog/${post.slug}`} className="blp-recent-item">
                    <img src={post.img} alt={post.title}
                      onError={e => { e.target.src = 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg' }}
                    />
                    <div>
                      <p className="blp-recent-title">{post.title}</p>
                      <p className="blp-recent-date">{post.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="blp-widget">
              <h4 className="blp-widget-title">Tags</h4>
              <div className="blp-tags">
                {['Beauty', 'Lipstick', 'Skincare', 'Foundation', 'Primer', 'Fragrance', 'Trends', 'Routine', 'Color'].map(tag => (
                  <span key={tag} className="blp-tag">{tag}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
