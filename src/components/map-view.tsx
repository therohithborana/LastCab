'use client';

import { useState, useEffect } from 'react';
import { Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { CabMarker } from './cab-marker';
import { GOOGLE_MAPS_API_KEY } from '@/lib/config';
import { AlertCircle } from 'lucide-react';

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

  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="flex items-center justify-center h-full bg-background">
        <div className="text-center p-8 border rounded-lg shadow-md flex flex-col items-center gap-4">
          <AlertCircle className="w-12 h-12 text-destructive" />
          <h2 className="text-xl font-semibold">Map Service Unavailable</h2>
          <p className="text-muted-foreground max-w-sm">
            The Google Maps API key is missing. Please provide a valid API key in your environment configuration to display the map.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <Map
        mapId="last-cab-map"
        style={{ width: '100%', height: '100%' }}
        defaultCenter={center}
        center={cabLocation || center}
        defaultZoom={15}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {cabLocation && (
          <AdvancedMarker position={cabLocation}>
            <CabMarker />
          </AdvancedMarker>
        )}
      </Map>
    </div>
  );
}
