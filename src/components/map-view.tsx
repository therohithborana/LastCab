
'use client';

import { useState, useEffect, createContext, useContext, PropsWithChildren } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import { CabMarkerIcon } from './cab-marker';
import { LatLng, LatLngExpression } from 'leaflet';
import { Skeleton } from './ui/skeleton';

type Location = {
  lat: number;
  lng: number;
};

type LocationContextType = {
  cabLocation: Location | null;
  loading: boolean;
};

const LocationContext = createContext<LocationContextType>({
  cabLocation: null,
  loading: true,
});

const POLLING_RATE = 5000; // 5 seconds
const INITIAL_CENTER: Location = { lat: 37.7749, lng: -122.4194 };
const INITIAL_ZOOM = 15;

function CabLocationProvider({ children }: PropsWithChildren<{}>) {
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

  return (
    <LocationContext.Provider value={{ cabLocation, loading }}>
      {children}
    </LocationContext.Provider>
  );
}


function MapUpdater() {
  const map = useMap();
  const { cabLocation, loading } = useContext(LocationContext);
  
  useEffect(() => {
    if (cabLocation) {
      const newCenter = new LatLng(cabLocation.lat, cabLocation.lng);
      // Only fly to the location if it's different from the current map center
      // to avoid unnecessary movements.
      if (!map.getCenter().equals(newCenter)) {
        map.flyTo(newCenter, map.getZoom());
      }
    }
  }, [cabLocation, map]);

  if (loading || !cabLocation) {
    return null;
  }
  
  return (
    <Marker position={[cabLocation.lat, cabLocation.lng]} icon={CabMarkerIcon} />
  );
}

function Map() {
  const { loading } = useContext(LocationContext);

  if (loading) {
    return <Skeleton className="w-full h-full bg-card" />;
  }

  return (
      <MapContainer 
          center={INITIAL_CENTER as LatLngExpression} 
          zoom={INITIAL_ZOOM} 
          scrollWheelZoom={true} 
          className="dark-map"
          style={{ height: '100%', width: '100%' }}
      >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <MapUpdater />
      </MapContainer>
  )
}

export default function MapView() {
  return (
    <div className="w-full h-full">
      <CabLocationProvider>
        <Map />
      </CabLocationProvider>
    </div>
  );
}

