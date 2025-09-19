'use client';

import Header from '@/components/header';
import MapView from '@/components/map-view';
import 'leaflet/dist/leaflet.css';


export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      <main className="flex-1 flex flex-col">
          <MapView />
      </main>
    </div>
  );
}
