
'use client';

import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import { CabMarkerIcon } from './cab-marker';
import { LatLng, LatLngExpression, Map } from 'leaflet';

type Location = {
  lat: number;
  lng: number;
};

const POLLING_RATE = 5000; // 5 seconds
const INITIAL_CENTER: Location = { lat: 37.7749, lng: -122.4194 };
const INITIAL_ZOOM = 15;

function MapUpdater({ cabLocation }: { cabLocation: Location | null }) {
  const map = useMap();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (cabLocation) {
      const newCenter = new LatLng(cabLocation.lat, cabLocation.lng);
      if (isFirstLoad.current) {
        map.setView(newCenter, INITIAL_ZOOM);
        isFirstLoad.current = false;
      }
    }
  }, [cabLocation, map]);

  return cabLocation ? (
    <Marker position={[cabLocation.lat, cabLocation.lng]} icon={CabMarkerIcon} />
  ) : null;
}

export default function MapView() {
  const [cabLocation, setCabLocation] = useState<Location | null>(null);
  
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await fetch('/api/location');
        if (response.ok) {
          const data = await response.json();
          if (data && typeof data.lat === 'number' && typeof data.lng === 'number') {
            setCabLocation(data);
          }
        }
      } catch (error) {
        console.error('Failed to fetch cab location:', error);
      }
    };

    fetchLocation();
    const intervalId = setInterval(fetchLocation, POLLING_RATE);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="w-full h-full">
      <MapContainer 
        center={INITIAL_CENTER as LatLngExpression} 
        zoom={INITIAL_ZOOM} 
        scrollWheelZoom={true} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater cabLocation={cabLocation} />
      </MapContainer>
    </div>
  );
}
