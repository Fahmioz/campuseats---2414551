import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { setVendorOpen, subscribeToMyVendor } from '../services/vendors.js'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function DashboardPage() {
  const { user } = useAuth()
  const { data: vendor, loading, error } = useSubscription(subscribeToMyVendor, [user?.uid])
  const [actionError, setActionError] = useState('')

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) {
    return <p className="muted">You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.</p>
  }

  async function handleOpenChange(event) {
    setActionError('')
    try {
      await setVendorOpen(vendor.id, event.target.checked)
    } catch (updateError) {
      setActionError(`Could not update the shop status: ${updateError.message}`)
    }
  }

  return (
    <section>
      <h2 className="section-title">{vendor.name} dashboard</h2>
      <label>
        <input type="checkbox" checked={vendor.isOpen} onChange={handleOpenChange} />
        {' '}Open now
      </label>
      {actionError && <p className="field-error" role="alert">{actionError}</p>}
      <VendorOrders ownerUid={user.uid} />
      <MenuManager vendorId={vendor.id} />
    </section>
  )
}

export default DashboardPage
