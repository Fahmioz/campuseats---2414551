import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { AuthContext } from './auth-context.js'
import { auth } from '../firebase.js'
import { ensureUserProfile, subscribeToProfile } from '../services/users.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [profileError, setProfileError] = useState('')

  useEffect(() => {
    let stopProfile = () => {}
    let generation = 0

    const stopAuth = onAuthStateChanged(auth, async (nextUser) => {
      const currentGeneration = ++generation
      stopProfile()
      stopProfile = () => {}
      setUser(nextUser)
      setProfile(null)
      setProfileError('')

      if (!nextUser) {
        setLoading(false)
        return
      }

      setLoading(true)

      try {
        await ensureUserProfile(nextUser)
        if (currentGeneration !== generation) return

        stopProfile = subscribeToProfile(
          nextUser.uid,
          (nextProfile) => {
            if (currentGeneration !== generation) return
            setProfile(nextProfile)
            setLoading(false)
          },
          (error) => {
            if (currentGeneration !== generation) return
            console.error('Could not load the user profile.', error)
            setProfileError(error.message)
            setLoading(false)
          },
        )
      } catch (error) {
        if (currentGeneration !== generation) return
        console.error('Could not create the user profile.', error)
        setProfileError(error.message)
        setLoading(false)
      }
    })

    return () => {
      generation += 1
      stopAuth()
      stopProfile()
    }
  }, [])

  const role = profile?.role ?? null

  return (
    <AuthContext.Provider value={{ user, profile, role, loading, profileError }}>
      {children}
    </AuthContext.Provider>
  )
}
