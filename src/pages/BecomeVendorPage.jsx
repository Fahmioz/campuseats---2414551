import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { applyAsVendor, subscribeToMyVendor } from '../services/vendors.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function BecomeVendorPage() {
  const { user } = useAuth()
  const { data: vendor, loading, error } = useSubscription(subscribeToMyVendor, [user?.uid])
  const [values, setValues] = useState({ name: '', location: '', openHours: '' })
  const [formError, setFormError] = useState('')

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (vendor) {
    return vendor.approved
      ? <p>Approved. Go to your <Link to="/dashboard">dashboard</Link>.</p>
      : <p className="muted">Your application is waiting for an admin.</p>
  }

  function handleChange(event) {
    setValues((previous) => ({ ...previous, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (Object.values(values).some((value) => !value.trim())) {
      setFormError('Fill in all three fields.')
      return
    }

    setFormError('')
    try {
      await applyAsVendor(user, {
        name: values.name.trim(),
        location: values.location.trim(),
        openHours: values.openHours.trim(),
      })
    } catch (submitError) {
      setFormError(submitError.message)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Open a shop on CampusEats</h2>
      <label htmlFor="name">Shop name</label>
      <input id="name" name="name" value={values.name} onChange={handleChange} />
      <label htmlFor="location">Location</label>
      <input id="location" name="location" value={values.location} onChange={handleChange} />
      <label htmlFor="openHours">Opening hours</label>
      <input id="openHours" name="openHours" value={values.openHours} onChange={handleChange} />
      {formError && <p className="field-error" role="alert">{formError}</p>}
      <button type="submit" className="btn">Apply</button>
    </form>
  )
}

export default BecomeVendorPage
