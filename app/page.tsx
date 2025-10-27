'use client';

import dynamic from 'next/dynamic';

const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <p>Caricamento mappa...</p>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="w-full h-screen">
      <Map />
    </div>
  );
}
