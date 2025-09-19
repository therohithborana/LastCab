'use client';

import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import { CabMarkerIcon } from './cab-marker';
import { LatLngExpression } from 'leaflet';

type Location = {
  lat: number;
  lng: number;
};

const POLLING_RATE = 5000; // 5 seconds

export default function MapView() {
  const [cabLocation, setCabLocation] = useState<Location | null>(null);
  const [center, setCenter] = useState<Location>({ lat: 37.7749, lng: -122.4194 });

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await fetch('/api/location');
        if (response.ok) {
          const data = await response.json();
          if (data && typeof data.lat === 'number' && typeof data.lng === 'number') {
            setCabLocation(data);
            if (!cabLocation) { // Center map on first valid location
              setCenter(data);
            }
          }
        }
      } catch (error) {
        console.error('Failed to fetch cab location:', error);
      }
    };

    fetchLocation();
    const intervalId = setInterval(fetchLocation, POLLING_RATE);

    return () => clearInterval(intervalId);
  }, [cabLocation]);
  
  const currentPosition = cabLocation ? [cabLocation.lat, cabLocation.lng] as LatLngExpression : null;

  return (
    <div className="w-full h-full">
       <MapContainer center={center as LatLngExpression} zoom={15} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {currentPosition && (
          <Marker position={currentPosition} icon={CabMarkerIcon}>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
