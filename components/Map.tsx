'use client';

import { MapContainer, TileLayer, Marker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PLACES } from '@/lib/places';

// Fix per l'icona del marker in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function Map() {
  // Calcola il centro della mappa basandosi sui punti
  const center: [number, number] = [37.5, 25.0];

  return (
    <MapContainer
      center={center}
      zoom={5}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {PLACES.map((place, index) => (
        <Marker key={index} position={[place.lat, place.lon]}>
          <Tooltip permanent direction="top" offset={[0, -25]}>
            <div style={{ fontWeight: 'bold', fontSize: '12px' }}>
              {place.name}
            </div>
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
