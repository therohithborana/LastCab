'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/header';
import 'leaflet/dist/leaflet.css';
import { Skeleton } from '@/components/ui/skeleton';

const MapView = dynamic(() => import('@/components/map-view'), { 
  ssr: false,
  loading: () => <Skeleton className="w-full h-full bg-card" />,
});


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
