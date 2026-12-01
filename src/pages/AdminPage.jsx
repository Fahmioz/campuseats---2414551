import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { approveVendor, subscribeToPendingVendors } from '../services/vendors.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function AdminPage() {
  const { data: pending, loading, error } = useSubscription(subscribeToPendingVendors, [], [])
  const [message, setMessage] = useState('')

  async function handleApprove(vendor) {
    setMessage('')
    try {
      await approveVendor(vendor)
      setMessage(`${vendor.name} approved.`)
    } catch (approvalError) {
      setMessage(`Could not approve: ${approvalError.message}`)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  return (
    <section>
      <h2 className="section-title">Shop applications</h2>
      {message && <p role="status">{message}</p>}
      {pending.length === 0 && <p className="muted">No applications waiting.</p>}
      <ul className="order-list">
        {pending.map((vendor) => (
          <li key={vendor.id} className="card row">
            <p className="cart-name">{vendor.name} · {vendor.location}</p>
            <button className="btn btn-small" type="button" onClick={() => handleApprove(vendor)}>
              Approve
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default AdminPage
