import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import './ContactPage.css'

const offices = [
  {
    city: 'Zurich',
    address: 'Address: Seestrasse 21, Zurich',
    email: 'E-mail: biagiottitheme@gmail.com',
    phone: 'Phone: +99 411 725 39 12',
  },
  {
    city: 'Paris',
    address: 'Address: Rue Vieille Du Temple, Paris',
    email: 'E-mail: biagiottitheme@gmail.com',
    phone: 'Phone: +99 411 725 39 12',
  },
  {
    city: 'London',
    address: 'Address: 191 Victoria Street, London',
    email: 'E-mail: biagiottitheme@gmail.com',
    phone: 'Phone: +99 411 725 39 12',
  },
  {
    city: 'Milano',
    address: 'Address: 72 Via Monceau, Milano',
    email: 'E-mail: biagiottitheme@gmail.com',
    phone: 'Phone: +99 411 725 39 12',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="contact-page">
      <PageHeader
        title="Contact Us"
        image="https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-3-new-rev-img-4.jpg"
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* Office locations */}
      <section className="contact-offices">
        <div className="contact-container">
          <div className="offices-grid">
            {offices.map((office) => (
              <div key={office.city} className="office-card">
                <h3 className="office-city">{office.city}</h3>
                <p>{office.address}</p>
                <p>{office.email}</p>
                <p>{office.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ask Us Anything */}
      <section className="contact-form-section">
        <div className="contact-container">
          <div className="contact-form-layout">
            {/* Left text */}
            <div className="contact-form-text">
              <p className="contact-form-sub">get in touch</p>
              <h2 className="contact-form-title">Ask Us Anything</h2>
              <p className="contact-form-desc">
                At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium
                voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi.
              </p>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <span className="contact-info-icon">✉</span>
                  <div>
                    <p className="contact-info-label">E-mail</p>
                    <a href="mailto:biagiottitheme@gmail.com">biagiottitheme@gmail.com</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <span className="contact-info-icon">☎</span>
                  <div>
                    <p className="contact-info-label">Phone</p>
                    <a href="tel:+994117253912">+99 411 725 39 12</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <span className="contact-info-icon">⌖</span>
                  <div>
                    <p className="contact-info-label">Address</p>
                    <p>Seestrasse 21, 8002 Zurich</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right form */}
            <div className="contact-form-wrap">
              {sent ? (
                <div className="contact-success">
                  <h3>Message sent!</h3>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Your name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Name"
                      />
                    </div>
                    <div className="form-group">
                      <label>Your email *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="E-mail"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Subject"
                    />
                  </div>
                  <div className="form-group">
                    <label>Your message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Write your message here..."
                    />
                  </div>
                  <button type="submit" className="contact-submit">Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <div className="contact-map">
        <iframe
          title="Biagiotti Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2702.9067048977!2d8.53541!3d47.36667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479aa0a92d55a41b%3A0x5c5a17f7dea5bfc7!2sSeestrasse%2021%2C%208002%20Z%C3%BCrich!5e0!3m2!1sen!2sch!4v1616000000000!5m2!1sen!2sch"
          width="100%"
          height="420"
          style={{ border: 0, display: 'block' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}
