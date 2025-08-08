"use client";

import * as React from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Property, PropertyFilters } from '@/types';
import { Home, Building, LandPlot } from 'lucide-react';
import ReactDOMServer from 'react-dom/server';
import { Button } from '@/components/ui/button';


const propertyIcons = {
  House: <Home className="h-5 w-5 text-white" />,
  Apartment: <Building className="h-5 w-5 text-white" />,
  Lot: <LandPlot className="h-5 w-5 text-white" />,
};

const propertyColors = {
  House: '#ea580c',
  Apartment: '#2563eb',
  Lot: '#16a34a',
};

const createCustomIcon = (type: Property['type'], selected: boolean) => {
  const iconHtml = ReactDOMServer.renderToString(
    <div className={`p-2 rounded-full shadow-lg`} style={{ backgroundColor: propertyColors[type], border: selected ? '2px solid #FFB74D' : 'none' }}>
      {propertyIcons[type]}
    </div>
  );
  return L.divIcon({
    html: iconHtml,
    className: 'bg-transparent border-none',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const createPopupContent = (property: Property) => {
  const container = document.createElement('div');
  container.className = "p-2 space-y-1";
  container.innerHTML = `
    <h3 class="font-bold text-md text-foreground">${property.type}</h3>
    <p class="text-sm text-muted-foreground">Price: $${property.price.toLocaleString()}</p>
    <p class="text-sm text-muted-foreground">Area: ${property.area} m²</p>
    <p class="text-sm text-muted-foreground">Age: ${property.age} years</p>
  `;
  const button = document.createElement('button');
  button.className = "mt-2 text-sm text-white bg-primary p-2 rounded-md hover:bg-primary/90";
  button.innerText = 'View on Google Maps';
  button.onclick = () => window.open(`https://www.google.com/maps/search/?api=1&query=${property.location.lat},${property.location.lng}`, '_blank');
  container.appendChild(button);
  return container;
};


export default function MapComponent({
  properties,
  filters,
  selectedPropertyId,
  onSelectProperty,
  onSetFilterCenter,
  onSetNewPropertyLocation,
}: {
  properties: Property[];
  filters: PropertyFilters;
  selectedPropertyId: string | null;
  onSelectProperty: (id: string | null) => void;
  onSetFilterCenter: (center: { lat: number; lng: number }) => void;
  onSetNewPropertyLocation: (location: { lat: number; lng: number }) => void;
}) {
  const mapRef = React.useRef<L.Map | null>(null);
  const mapContainerRef = React.useRef<HTMLDivElement>(null);
  const markersRef = React.useRef<L.Marker[]>([]);
  const circleRef = React.useRef<L.Circle | null>(null);

  React.useEffect(() => {
    if (mapRef.current || !mapContainerRef.current) return;

    mapRef.current = L.map(mapContainerRef.current).setView([-31.4173, -64.1837], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapRef.current);

    mapRef.current.on('click', (e) => {
      onSetNewPropertyLocation(e.latlng);
    });

    mapRef.current.on('contextmenu', (e) => {
      e.originalEvent.preventDefault();
      onSetFilterCenter(e.latlng);
    });

  }, [onSetFilterCenter, onSetNewPropertyLocation]);

  React.useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    properties.forEach(property => {
      const icon = createCustomIcon(property.type, selectedPropertyId === property.id);
      const marker = L.marker(property.location, { icon }).addTo(mapRef.current!);
      
      const popupContent = createPopupContent(property);
      marker.bindPopup(popupContent);
      
      marker.on('click', () => {
        onSelectProperty(property.id);
      });
      markersRef.current.push(marker);
    });
  }, [properties, selectedPropertyId, onSelectProperty]);
  
  React.useEffect(() => {
    if (!mapRef.current) return;

    const selectedProperty = properties.find(p => p.id === selectedPropertyId);
    if(selectedProperty) {
      mapRef.current.setView(selectedProperty.location, 15);
      const marker = markersRef.current.find(m => (m.getLatLng().lat === selectedProperty.location.lat && m.getLatLng().lng === selectedProperty.location.lng));
      marker?.openPopup();
    } else {
        if(properties.length > 0) {
            // If no property is selected, fit bounds to all properties
            const bounds = L.latLngBounds(properties.map(p => p.location));
            mapRef.current.fitBounds(bounds, { padding: [50, 50] });
        }
    }
  }, [selectedPropertyId, properties]);


  React.useEffect(() => {
    if (!mapRef.current) return;
    if (circleRef.current) {
      circleRef.current.remove();
      circleRef.current = null;
    }
    if (filters.center) {
      circleRef.current = L.circle(filters.center, {
        radius: filters.radius,
        color: '#FFB74D',
        fillColor: '#FFB74D',
        fillOpacity: 0.15,
        weight: 2,
      }).addTo(mapRef.current);
    }
  }, [filters]);

  return <div ref={mapContainerRef} style={{ height: '100%', width: '100%' }} />;
}
