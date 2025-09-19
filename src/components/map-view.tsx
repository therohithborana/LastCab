'use client';

import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import { CabMarkerIcon } from './cab-marker';
import { LatLngExpression } from 'leaflet';

const INITIAL_CENTER: LatLngExpression = [37.7749, -122.4194];
const INITIAL_ZOOM = 15;

export default function MapView() {
  const map = useMemo(() => (
    <MapContainer 
        center={INITIAL_CENTER} 
        zoom={INITIAL_ZOOM} 
        scrollWheelZoom={true} 
        className="dark-map"
        style={{ height: '100%', width: '100%' }}
    >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <Marker position={INITIAL_CENTER} icon={CabMarkerIcon} />
    </MapContainer>
  ), []);

  return (
    <div className="w-full h-full">
      {map}
    </div>
  );
}
