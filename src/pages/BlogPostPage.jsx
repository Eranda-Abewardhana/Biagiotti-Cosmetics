import { useParams, Link, Navigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { blogPosts } from '../data/blogPosts'
import './BlogPostPage.css'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) return <Navigate to="/blog" replace />

  const related = blogPosts.filter(p => p.slug !== slug && p.category === post.category).slice(0, 3)
  const currentIndex = blogPosts.findIndex(p => p.slug === slug)
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null

  return (
    <div className="blog-post-page">
      <PageHeader
        title={post.title}
        image={post.img}
        breadcrumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
      />

      <div className="bpp-container">
        <div className="bpp-layout">
          {/* Article */}
          <article className="bpp-article">
            {/* Hero image */}
            <div className="bpp-hero-img">
              <img src={post.img} alt={post.title}
                onError={e => { e.target.src = 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg' }}
              />
            </div>

            {/* Post meta */}
            <div className="bpp-meta">
              <span className="bpp-cat">{post.category}</span>
              <span className="bpp-sep">|</span>
              <span>{post.date}</span>
              <span className="bpp-sep">|</span>
              <span>By <strong>{post.author}</strong></span>
            </div>

            <h1 className="bpp-title">{post.title}</h1>

            {/* Content */}
            <div
              className="bpp-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            {post.tags && (
              <div className="bpp-tags-row">
                <span className="bpp-tags-label">Tags:</span>
                {post.tags.map(tag => (
                  <span key={tag} className="bpp-tag">{tag}</span>
                ))}
              </div>
            )}

            {/* Prev / Next navigation */}
            <div className="bpp-nav">
              {prevPost ? (
                <Link to={`/blog/${prevPost.slug}`} className="bpp-nav-link bpp-nav-prev">
                  <span className="bpp-nav-label">← Previous Post</span>
                  <span className="bpp-nav-title">{prevPost.title}</span>
                </Link>
              ) : <span />}
              {nextPost ? (
                <Link to={`/blog/${nextPost.slug}`} className="bpp-nav-link bpp-nav-next">
                  <span className="bpp-nav-label">Next Post →</span>
                  <span className="bpp-nav-title">{nextPost.title}</span>
                </Link>
              ) : <span />}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="bpp-sidebar">
            {/* Author box */}
            <div className="bpp-widget">
              <h4 className="bpp-widget-title">About the Author</h4>
              <div className="bpp-author-box">
                <div className="bpp-author-avatar">{post.author.charAt(0)}</div>
                <div>
                  <p className="bpp-author-name">{post.author}</p>
                  <p className="bpp-author-bio">Beauty expert and cosmetics journalist with over 10 years of industry experience.</p>
                </div>
              </div>
            </div>

            {/* Related posts */}
            {related.length > 0 && (
              <div className="bpp-widget">
                <h4 className="bpp-widget-title">Related Posts</h4>
                <div className="bpp-related">
                  {related.map(rp => (
                    <Link key={rp.slug} to={`/blog/${rp.slug}`} className="bpp-related-item">
                      <img src={rp.img} alt={rp.title}
                        onError={e => { e.target.src = 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg' }}
                      />
                      <div>
                        <p className="bpp-related-title">{rp.title}</p>
                        <p className="bpp-related-date">{rp.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="bpp-widget">
              <h4 className="bpp-widget-title">Tags</h4>
              <div className="bpp-tags-cloud">
                {post.tags.map(tag => (
                  <span key={tag} className="bpp-tag-cloud-item">{tag}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
