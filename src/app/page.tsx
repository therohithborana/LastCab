'use client';

import Header from '@/components/header';
import MapView from '@/components/map-view';
import { GOOGLE_MAPS_API_KEY } from '@/lib/config';
import { APIProvider } from '@vis.gl/react-google-maps';

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      <main className="flex-1 flex flex-col">
        <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
          <MapView />
        </APIProvider>
      </main>
    </div>
  );
}
