'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L, { LatLngExpression } from 'leaflet';
import { CabMarkerIcon } from './cab-marker';

const INITIAL_CENTER: LatLngExpression = [37.7749, -122.4194];
const INITIAL_ZOOM = 15;

export default function Map() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // This effect runs only once on component mount
    if (mapContainerRef.current && !mapInstanceRef.current) {
      // Create map instance
      const map = L.map(mapContainerRef.current).setView(INITIAL_CENTER, INITIAL_ZOOM);
      mapInstanceRef.current = map;

      // Add tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      }).addTo(map);

      // Add marker
      L.marker(INITIAL_CENTER, { icon: CabMarkerIcon }).addTo(map);
    }

    // Cleanup function to run on component unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []); // Empty dependency array ensures this runs only once

  return <div ref={mapContainerRef} className="w-full h-full" />;
}
