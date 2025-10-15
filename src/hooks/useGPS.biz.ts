import { useEffect, useRef, useState } from 'react'

export default function useGPS() {
  const watchId = useRef<number | null>(null)
  const [position, setPosition] = useState<GeolocationPosition | null>(null)
  const [error, setError] = useState<GeolocationPositionError | null>(null)

  useEffect(() => {
    return () => {
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current)
    }
  }, [])

  const start = (opts: PositionOptions = { enableHighAccuracy: true, maximumAge: 1000 }) => {
    if (!('geolocation' in navigator)) {
      setError({ code: 0, message: 'Geolocation not supported' } as any)
      return
    }

    watchId.current = navigator.geolocation.watchPosition(
      (pos) => setPosition(pos),
      (err) => setError(err),
      opts
    ) as unknown as number
  }

  const stop = () => {
    if (watchId.current !== null) {
      navigator.geolocation.clearWatch(watchId.current)
      watchId.current = null
    }
  }

  return { position, error, start, stop }
}
