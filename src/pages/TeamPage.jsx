import PageHeader from '../components/PageHeader'
import './TeamPage.css'

const team = [
  {
    name: 'Isabella Biagiotti',
    role: 'Founder & Creative Director',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg',
    bio: 'With 20 years in luxury beauty, Isabella founded Biagiotti after studying botanical science in Paris and couture makeup at the Accademia di Belle Arti in Florence.',
    social: { ig: '#', tw: '#', li: '#' },
  },
  {
    name: 'Sophie Laurent',
    role: 'Head of Product Development',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-4.jpg',
    bio: 'A chemist and beauty enthusiast, Sophie leads our R&D team in developing groundbreaking formulas that balance efficacy with skin-loving botanicals.',
    social: { ig: '#', tw: '#', li: '#' },
  },
  {
    name: 'Mei Tanaka',
    role: 'Lead Makeup Artist',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg',
    bio: 'Mei has worked backstage at Paris, Milan and New York Fashion Week for over a decade. Her expertise shapes every product's performance and wearability.',
    social: { ig: '#', tw: '#', li: '#' },
  },
  {
    name: 'Amara Diallo',
    role: 'Sustainability Director',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-3.jpg',
    bio: 'Amara ensures that every decision we make — from sourcing to packaging — aligns with our commitment to environmental responsibility.',
    social: { ig: '#', tw: '#', li: '#' },
  },
  {
    name: 'Jenny Lee',
    role: 'Brand & Content Director',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg',
    bio: 'Jenny crafts the visual and editorial identity of Biagiotti, from campaign concepts to our award-winning beauty editorial content.',
    social: { ig: '#', tw: '#', li: '#' },
  },
  {
    name: 'Carlos Mendez',
    role: 'Customer Experience Lead',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-4.jpg',
    bio: 'Carlos is obsessed with creating seamless, delightful experiences for every Biagiotti customer, from first discovery to repeat purchase.',
    social: { ig: '#', tw: '#', li: '#' },
  },
]

function SocialIcon({ type }) {
  const icons = {
    ig: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>,
    tw: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg>,
    li: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z"/></svg>,
  }
  return icons[type] || null
}

export default function TeamPage() {
  return (
    <div className="team-page">
      <PageHeader
        title="Our Team"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg"
        breadcrumbs={[{ label: 'Pages', href: '#' }, { label: 'Our Team' }]}
      />

      <section className="team-section">
        <div className="team-container">
          <div className="section-header">
            <span className="section-tagline">the people behind the brand</span>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">Passionate experts united by a love for beauty, science, and sustainability.</p>
          </div>

          <div className="team-grid">
            {team.map(member => (
              <div key={member.name} className="team-card">
                <div className="team-card-img-wrap">
                  <img src={member.img} alt={member.name}
                    onError={e => { e.target.src = 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-1.jpg' }}
                  />
                  <div className="team-card-overlay">
                    <p className="team-card-bio">{member.bio}</p>
                    <div className="team-card-social">
                      {Object.entries(member.social).map(([type, href]) => (
                        <a key={type} href={href} aria-label={type} className="team-social-link">
                          <SocialIcon type={type} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="team-card-info">
                  <h3 className="team-member-name">{member.name}</h3>
                  <p className="team-member-role">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
