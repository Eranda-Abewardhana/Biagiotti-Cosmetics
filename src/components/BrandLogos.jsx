import './BrandLogos.css'

const logos = [
  { name: 'FACE', style: 'bold-serif' },
  { name: 'Eyelash', style: 'script' },
  { name: 'VOGUE', style: 'caps' },
  { name: 'B', style: 'monogram' },
  { name: 'Satiné', style: 'script' },
  { name: 'ESTELLE', style: 'caps' },
  { name: 'Antiesque', style: 'script' },
  { name: '✿', style: 'icon' },
]

export default function BrandLogos() {
  return (
    <section className="brand-logos">
      <div className="brand-logos-inner">
        {logos.map((logo, i) => (
          <div key={i} className={`brand-logo brand-logo--${logo.style}`}>
            {logo.style === 'monogram' ? (
              <span className="monogram-letter">{logo.name}</span>
            ) : (
              <span>{logo.name}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
