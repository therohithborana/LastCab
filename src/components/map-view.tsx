'use client';

import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import { CabMarkerIcon } from './cab-marker';
import { LatLng, LatLngExpression } from 'leaflet';
import { Skeleton } from './ui/skeleton';

type Location = {
  lat: number;
  lng: number;
};

const POLLING_RATE = 5000; // 5 seconds
const INITIAL_CENTER: Location = { lat: 37.7749, lng: -122.4194 };
const INITIAL_ZOOM = 15;


function MapUpdater({ cabLocation }: { cabLocation: Location | null }) {
  const map = useMap();
  useEffect(() => {
    if (cabLocation) {
      const newCenter = new LatLng(cabLocation.lat, cabLocation.lng);
      map.flyTo(newCenter, map.getZoom());
    }
  }, [cabLocation, map]);

  return cabLocation ? (
    <Marker position={[cabLocation.lat, cabLocation.lng]} icon={CabMarkerIcon} />
  ) : null;
}

function Map({ cabLocation }: { cabLocation: Location | null }) {
    return (
        <MapContainer 
            center={INITIAL_CENTER as LatLngExpression} 
            zoom={INITIAL_ZOOM} 
            scrollWheelZoom={true} 
            className="dark-map"
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <MapUpdater cabLocation={cabLocation} />
        </MapContainer>
    )
}

export default function MapView() {
  const [cabLocation, setCabLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);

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
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
    const intervalId = setInterval(fetchLocation, POLLING_RATE);

    return () => clearInterval(intervalId);
  }, []);

  if (loading) {
    return <Skeleton className="w-full h-full bg-card" />;
  }

  return (
    <div className="w-full h-full">
      <Map cabLocation={cabLocation} />
    </div>
  );
}
