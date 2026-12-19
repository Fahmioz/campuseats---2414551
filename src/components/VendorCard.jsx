import { Link, useSearchParams } from 'react-router'

function VendorCard({ vendor }) {
  // Lab 9 B5 (category feature, digit 1): carry a ?cat= from the URL,
  // e.g. the /?cat=Rice shortcut, through to the vendor page menu filter.
  const [params] = useSearchParams()
  const cat = params.get('cat')
  const to = cat ? `/vendor/${vendor.id}?cat=${encodeURIComponent(cat)}` : `/vendor/${vendor.id}`

  return (
    <Link to={to} className="card vendor-card">
      <div className="thumb" aria-hidden="true">{vendor.name.charAt(0)}</div>
      <div>
        <h3>{vendor.name}</h3>
        <p className="muted">{vendor.location}</p>
        <p className="muted">Open: {vendor.openHours}</p>
        <span className={vendor.isOpen ? 'status open' : 'status closed'}>
          {vendor.isOpen ? 'Open now' : 'Closed'}
        </span>
      </div>
    </Link>
  )
}

export default VendorCard
