import { useEffect, useState } from 'react'

export function useSubscription(subscribe, deps, initial = null) {
  const [snapshot, setSnapshot] = useState({
    key: null,
    data: undefined,
    loading: true,
    error: null,
  })
  const dependencyKey = JSON.stringify(deps)
  const ready = deps.every((dependency) => dependency !== null && dependency !== undefined)

  useEffect(() => {
    if (!ready) return

    let active = true
    const unsubscribe = subscribe(
      ...JSON.parse(dependencyKey),
      (data) => {
        if (active) setSnapshot({ key: dependencyKey, data, loading: false, error: null })
      },
      (error) => {
        if (active) {
          setSnapshot({
            key: dependencyKey,
            data: undefined,
            loading: false,
            error: error.message,
          })
        }
      },
    )

    return () => {
      active = false
      unsubscribe()
    }
  }, [subscribe, dependencyKey, ready])

  const isCurrent = snapshot.key === dependencyKey

  return {
    data: isCurrent && snapshot.data !== undefined ? snapshot.data : initial,
    loading: ready && (!isCurrent || snapshot.loading),
    error: isCurrent ? snapshot.error : null,
  }
}
