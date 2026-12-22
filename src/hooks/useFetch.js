import { useEffect, useState } from 'react'

const BASE_URL = 'https://fakestoreapi.com'

export default function useFetch(path) {
  const [state, setState] = useState({ path, data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState({ path, data: null, loading: true, error: null })

    fetch(BASE_URL + path, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => setState({ path, data, loading: false, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ path, data: null, loading: false, error })
      })

    return () => controller.abort()
  }, [path, attempt])

  const retry = () => setAttempt((n) => n + 1)
  // Don't show the previous path's data while the new request starts
  const current = state.path === path ? state : { data: null, loading: true, error: null }
  return { ...current, retry }
}
