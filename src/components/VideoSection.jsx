import './VideoSection.css'

export default function VideoSection() {
  return (
    <section
      className="video-section"
      style={{ backgroundImage: `url(https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-6.jpg)` }}
    >
      <div className="video-overlay" />
      <div className="video-content">
        <a
          href="https://vimeo.com/142239321"
          target="_blank"
          rel="noopener noreferrer"
          className="play-btn"
          aria-label="Play video"
        >
          <span className="play-icon">▶</span>
        </a>
        <p className="video-label">Watch Our Story</p>
      </div>
    </section>
  )
}
