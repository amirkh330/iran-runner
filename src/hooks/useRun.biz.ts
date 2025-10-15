import { useCallback, useRef, useState, useEffect } from 'react'
import useGPS from './useGPS.biz'
import { haversineDistanceKm, secondsToHMS } from '../utils/calc'

export default function useRun() {
  const gps = useGPS()
  const pointsRef = useRef<Array<{ lat: number; lon: number; ts: number }>>([])
  const [isRunning, setIsRunning] = useState(false)
  const [stats, setStats] = useState<any>({})

  const start = useCallback(() => {
    pointsRef.current = []
    setIsRunning(true)
    gps.start()
  }, [])

  const stop = useCallback(() => {
    gps.stop()
    setIsRunning(false)
    // compute final stats
    const pts = pointsRef.current
    let dist = 0
    for (let i = 1; i < pts.length; i++) {
      dist += haversineDistanceKm(pts[i - 1], pts[i])
    }
    const totalSeconds = pts.length ? Math.floor((pts[pts.length - 1].ts - pts[0].ts) / 1000) : 0
    const pace = dist > 0 ? `${Math.round((totalSeconds / 60) / dist)} min/km` : '--'
    setStats({
      distance: dist,
      time: secondsToHMS(totalSeconds),
      pace
    })
  }, [])

  // collect GPS into pointsRef when gps.position updates
  useEffect(() => {
    if (gps.position && isRunning) {
      const { latitude: lat, longitude: lon } = gps.position.coords
      const ts = gps.position.timestamp
      pointsRef.current.push({ lat, lon, ts })
      // update live stats
      const pts = pointsRef.current
      let dist = 0
      for (let i = 1; i < pts.length; i++) dist += haversineDistanceKm(pts[i - 1], pts[i])
      const totalSeconds = pts.length ? Math.floor((pts[pts.length - 1].ts - pts[0].ts) / 1000) : 0
      const pace = dist > 0 ? `${Math.round((totalSeconds / 60) / dist)} min/km` : '--'
      setStats({
        distance: dist,
        time: secondsToHMS(totalSeconds),
        pace
      })
    }
  }, [gps.position, isRunning])

  return { isRunning, start, stop, stats }
}
