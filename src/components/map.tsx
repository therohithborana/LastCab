'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L, { LatLngExpression } from 'leaflet';
import { CabMarkerIcon } from './cab-marker';

const INITIAL_CENTER: LatLngExpression = [37.7749, -122.4194];
const INITIAL_ZOOM = 15;
const POLLING_INTERVAL = 5000; // 5 seconds

export default function Map() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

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

      // Add a non-movable marker initially
      const marker = L.marker(INITIAL_CENTER, { icon: CabMarkerIcon }).addTo(map);
      markerRef.current = marker;
    }

    // Function to fetch and update location
    const updateLocation = async () => {
      try {
        const response = await fetch('/api/location');
        if (!response.ok) return;

        const data = await response.json();
        if (data && typeof data.lat === 'number' && typeof data.lng === 'number') {
          const newLatLng: LatLngExpression = [data.lat, data.lng];
          const map = mapInstanceRef.current;
          const marker = markerRef.current;

          if (map && marker) {
            // If the marker has the default position, it's the first real update, so pan the view.
            if (marker.getLatLng().equals(L.latLng(INITIAL_CENTER))) {
                map.panTo(newLatLng);
            }
            marker.setLatLng(newLatLng);
          }
        }
      } catch (error) {
        console.error("Failed to fetch location:", error);
      }
    };
    
    // Start polling
    const intervalId = setInterval(updateLocation, POLLING_INTERVAL);


    // Cleanup function to run on component unmount
    return () => {
      clearInterval(intervalId);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []); // Empty dependency array ensures this runs only once

  return <div ref={mapContainerRef} className="w-full h-full" />;
}
