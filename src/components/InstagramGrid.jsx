import './InstagramGrid.css'

// 8 cells: 7 photos + 1 text/brand card (index 1 = text cell)
const cells = [
  {
    type: 'image',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-6-img-2.jpg',
    alt: 'Beauty brushes',
  },
  {
    type: 'text',
    brand: 'SCRATCH EYELINER',
    sub: 'Beauty. Cosmetics.',
  },
  {
    type: 'image',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-6-img-3.jpg',
    alt: 'Powder cosmetics',
  },
  {
    type: 'image',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-6-img-4.jpg',
    alt: 'Beauty model',
  },
  {
    type: 'image',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-6-img-5.jpg',
    alt: 'Makeup model',
  },
  {
    type: 'image',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-6-img-6.jpg',
    alt: 'Eyeshadow palette',
  },
  {
    type: 'image',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-6-img-7.jpg',
    alt: 'Natural hair beauty',
  },
  {
    type: 'image',
    img: 'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/home-6-img-8.jpg',
    alt: 'Cosmetics collection',
  },
]

// Fallback images from known CDN paths
const fallbacks = [
  'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-5.jpg',
  'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-4.jpg',
  'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-3.jpg',
  'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-6.jpg',
  'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/home-5-img-1.png',
  'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/09/new-img-for-home-3.jpg',
  'https://biagiotti.qodeinteractive.com/wp-content/uploads/2019/08/rev-home-3-img-2.jpg',
]

export default function InstagramGrid() {
  const imageCells = cells.filter(c => c.type === 'image')

  return (
    <section className="instagram-grid">
      {cells.map((cell, i) => {
        if (cell.type === 'text') {
          return (
            <div key={i} className="grid-cell grid-cell--text">
              <div className="grid-text-inner">
                <p className="grid-brand">{cell.brand}</p>
                <p className="grid-sub">{cell.sub}</p>
              </div>
            </div>
          )
        }

        const fallbackIdx = imageCells.indexOf(cell) % fallbacks.length

        return (
          <div key={i} className="grid-cell grid-cell--image">
            <img
              src={cell.img}
              alt={cell.alt}
              loading="lazy"
              onError={e => {
                if (e.target.src !== fallbacks[fallbackIdx]) {
                  e.target.src = fallbacks[fallbackIdx]
                }
              }}
            />
            <div className="grid-cell-overlay">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="20" viewBox="0 0 25 22" fill="none">
                <path stroke="white" strokeWidth="1.2" strokeMiterlimit="10"
                  d="M12.5,20.514c-2.217-0.705-4.058-2.137-4.058-2.137c-1.704-1.273-2.892-2.516-2.892-2.516c-0.708-0.699-1.3-1.494-1.753-2.385c-0.708-1.389-0.971-3.06-0.464-4.563C3.982,6.993,5.958,6.29,5.958,6.29c1.351-0.485,3.188-0.513,4.595,0.244C11.96,7.291,12.5,8.482,12.5,8.482s0.541-1.191,1.945-1.949c1.409-0.757,3.245-0.729,4.598-0.244c0,0,1.975,0.703,2.623,2.624c0.508,1.503,0.244,3.174-0.465,4.563c-0.452,0.891-1.044,1.686-1.752,2.385c0,0-1.188,1.242-2.893,2.516C16.557,18.377,14.717,19.809,12.5,20.514z" />
              </svg>
            </div>
          </div>
        )
      })}
    </section>
  )
}
