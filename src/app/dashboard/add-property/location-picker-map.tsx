"use client";

import * as React from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default icon issue with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});


export default function LocationPickerMap({ value, onChange }: { value: { lat: number; lng: number }, onChange: (location: { lat: number, lng: number }) => void }) {
  const mapRef = React.useRef<L.Map | null>(null);
  const markerRef = React.useRef<L.Marker | null>(null);
  const mapContainerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (mapRef.current || !mapContainerRef.current) return;

    mapRef.current = L.map(mapContainerRef.current, {
        center: value,
        zoom: 14
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapRef.current);
    
    markerRef.current = L.marker(value, { draggable: true }).addTo(mapRef.current);
    
    mapRef.current.on('click', (e) => {
        const { lat, lng } = e.latlng;
        onChange({ lat, lng });
    });

    markerRef.current.on('dragend', (e) => {
        const { lat, lng } = e.target.getLatLng();
        onChange({ lat, lng });
    });

    return () => {
        if(mapRef.current){
            mapRef.current.remove();
            mapRef.current = null;
        }
    }

  }, []); // Run only once

  React.useEffect(() => {
      if (mapRef.current && markerRef.current) {
          const newLatLng = L.latLng(value.lat, value.lng);
          // Check if the marker is already at the new position to avoid loops
          if (!markerRef.current.getLatLng().equals(newLatLng)) {
            markerRef.current.setLatLng(newLatLng);
            mapRef.current.panTo(newLatLng);
          }
      }
  }, [value]);


  return <div ref={mapContainerRef} className="h-full w-full" />;
}
