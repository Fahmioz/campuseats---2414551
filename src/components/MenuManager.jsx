import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  addMenuItem,
  deleteMenuItem,
  setItemAvailable,
  subscribeToMenu,
} from '../services/vendors.js'
import { ErrorMessage, Loading } from './Status.jsx'

const EMPTY = { name: '', description: '', price: '', category: '', photoUrl: '' }

function MenuManager({ vendorId }) {
  const { data: menu, loading, error } = useSubscription(subscribeToMenu, [vendorId, ''], [])
  const [values, setValues] = useState(EMPTY)
  const [formError, setFormError] = useState('')
  const [actionError, setActionError] = useState('')
  const categories = [...new Set(menu.map((item) => item.category).filter(Boolean))].sort()

  function handleChange(event) {
    setValues((previous) => ({ ...previous, [event.target.name]: event.target.value }))
  }

  async function handleAdd(event) {
    event.preventDefault()
    const price = Number(values.price)
    const category = values.category.trim()
    if (!values.name.trim() || !(price > 0) || !category) {
      setFormError('Name, a price above 0 and a category are required.')
      return
    }

    setFormError('')
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        category,
        price,
        photoUrl: values.photoUrl.trim(),
      })
      setValues(EMPTY)
    } catch (addError) {
      setFormError(addError.message)
    }
  }

  async function handleAvailabilityChange(itemId, available) {
    setActionError('')
    try {
      await setItemAvailable(vendorId, itemId, available)
    } catch (updateError) {
      setActionError(`Could not update availability: ${updateError.message}`)
    }
  }

  async function handleDelete(itemId) {
    setActionError('')
    try {
      await deleteMenuItem(vendorId, itemId)
    } catch (deleteError) {
      setActionError(`Could not delete the menu item: ${deleteError.message}`)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <div>
              <p className="cart-name">{item.name} · RM {Number(item.price).toFixed(2)}</p>
              <p className="muted">{item.category}</p>
            </div>
            <label>
              <input
                type="checkbox"
                checked={item.available}
                onChange={(event) => handleAvailabilityChange(item.id, event.target.checked)}
              />
              {' '}Available
            </label>
            <button type="button" className="link danger" onClick={() => handleDelete(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {['name', 'description', 'price', 'category', 'photoUrl'].map((field) => (
          <label key={field} htmlFor={`menu-${field}`}>
            {field === 'photoUrl' ? 'Photo link (optional)' : field === 'category' ? 'Category' : field}
            <input
              id={`menu-${field}`}
              name={field}
              type={field === 'price' ? 'number' : 'text'}
              min={field === 'price' ? '0.01' : undefined}
              step={field === 'price' ? '0.01' : undefined}
              list={field === 'category' ? 'menu-categories' : undefined}
              value={values[field]}
              onChange={handleChange}
              required={field !== 'description' && field !== 'photoUrl'}
            />
          </label>
        ))}
        <datalist id="menu-categories">
          {categories.map((category) => <option key={category} value={category} />)}
        </datalist>
        {formError && <p className="field-error" role="alert">{formError}</p>}
        {actionError && <p className="field-error" role="alert">{actionError}</p>}
        <button type="submit" className="btn">Add item</button>
      </form>
    </div>
  )
}

export default MenuManager
