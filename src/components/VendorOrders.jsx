import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { STATUSES, subscribeToVendorOrders, updateOrderStatus } from '../services/orders.js'
import { ErrorMessage, Loading } from './Status.jsx'

function VendorOrders({ ownerUid }) {
  const { data: orders, loading, error } = useSubscription(
    subscribeToVendorOrders,
    [ownerUid],
    [],
  )
  const [actionError, setActionError] = useState('')
  const activeOrders = orders.filter((order) => order.status !== 'Collected')

  async function handleAdvance(order, nextStatus) {
    setActionError('')
    try {
      await updateOrderStatus(order.id, nextStatus)
    } catch (updateError) {
      setActionError(`Could not update the order: ${updateError.message}`)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  return (
    <div className="card">
      <h3>Incoming orders ({activeOrders.length})</h3>
      {actionError && <p className="field-error" role="alert">{actionError}</p>}
      {activeOrders.length === 0 && <p className="muted">No active orders.</p>}
      <ul className="cart-list">
        {activeOrders.map((order) => {
          const currentStatusIndex = STATUSES.indexOf(order.status)
          const nextStatus = currentStatusIndex >= 0
            ? STATUSES[currentStatusIndex + 1]
            : null
          return (
            <li key={order.id} className="cart-line">
              <div>
                <p className="cart-name">{order.studentName} · {order.pickupTime}</p>
                <p className="muted">
                  {order.items.map((item) => `${item.qty}× ${item.name}`).join(', ')}
                </p>
              </div>
              <p className="tag">{order.status}</p>
              {nextStatus && (
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() => handleAdvance(order, nextStatus)}
                >
                  Mark {nextStatus}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default VendorOrders
