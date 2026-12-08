import { useEffect, useState } from 'react'
import { subscribeToMenu, subscribeToVendor } from '../services/vendors.js'

export function useVendor(vendorId) {
  const [vendor, setVendor] = useState(undefined)
  const [menu, setMenu] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    async function reset() {
      await Promise.resolve()
      setVendor(undefined)
      setMenu([])
      setError(null)
    }
    reset()

    const handleError = (err) => setError(err.message)
    const stopVendor = subscribeToVendor(vendorId, setVendor, handleError)
    const stopMenu = subscribeToMenu(vendorId, '', setMenu, handleError)

    return () => {
      stopVendor()
      stopMenu()
    }
  }, [vendorId])

  return {
    vendor,
    menu,
    loading: vendor === undefined && !error,
    error,
  }
}
