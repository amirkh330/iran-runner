import React, { useEffect, useRef } from 'react'
import { Box } from '@chakra-ui/react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { IMapViewProps } from './MapView.type'

const MapView: React.FC<IMapViewProps> = ({ center = [51.505, -0.09] }) => {
  const mapRef = useRef<L.Map | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) return
    mapRef.current = L.map(containerRef.current).setView(center as any, 13)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(mapRef.current)

    return () => {
      mapRef.current?.remove()
    }
  }, [])

  return <Box ref={containerRef} height={["60vh","80vh"]} borderRadius="md" overflow="hidden" />
}

export default MapView
