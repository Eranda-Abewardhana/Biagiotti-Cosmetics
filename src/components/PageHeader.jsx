import { Link } from 'react-router-dom'
import './PageHeader.css'

export default function PageHeader({ title, image, breadcrumbs = [] }) {
  return (
    <div className="page-header" style={image ? { backgroundImage: `url(${image})` } : {}}>
      <div className="page-header-overlay" />
      <div className="page-header-inner">
        <h1 className="page-header-title">{title}</h1>
        {breadcrumbs.length > 0 && (
          <nav className="page-header-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i}>
                <span className="breadcrumb-sep"> / </span>
                {crumb.href ? <Link to={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </span>
            ))}
          </nav>
        )}
      </div>
    </div>
  )
}
