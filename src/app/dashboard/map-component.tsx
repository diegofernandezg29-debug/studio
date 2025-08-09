"use client";

import * as React from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Property } from '@/types';
import { Home, Building, LandPlot, Building2, Briefcase, Tractor, Warehouse, Tent } from 'lucide-react';
import ReactDOMServer from 'react-dom/server';

// Mapping more property types to icons
const propertyIcons: { [key in Property['type']]: React.ReactElement } = {
  House: <Home className="h-5 w-5 text-white" />,
  Apartment: <Building className="h-5 w-5 text-white" />,
  Duplex: <Building2 className="h-5 w-5 text-white" />,
  Lot: <LandPlot className="h-5 w-5 text-white" />,
  Office: <Briefcase className="h-5 w-5 text-white" />,
  Finca: <Tractor className="h-5 w-5 text-white" />,
  Galpon: <Warehouse className="h-5 w-5 text-white" />,
  Tinglado: <Tent className="h-5 w-5 text-white" />,
};

const defaultIcon = <Home className="h-5 w-5 text-white" />;

const propertyColors: { [key in Property['type']]: string } = {
  House: '#B91C1C', // Red-700
  Apartment: '#981E21', // Primary Red
  Duplex: '#8B1E21',
  Lot: '#F87171', // Red-400
  Office: '#B91C1C',
  Finca: '#F87171',
  Galpon: '#981E21',
  Tinglado: '#8B1E21',
};
const defaultColor = '#B91C1C';

const createCustomIcon = (type: Property['type'], selected: boolean) => {
  const iconHtml = ReactDOMServer.renderToString(
    <div className={`p-2 rounded-full shadow-lg`} style={{ backgroundColor: propertyColors[type] || defaultColor, border: selected ? '3px solid #FBBF24' : 'none' }}>
      {propertyIcons[type] || defaultIcon}
    </div>
  );
  return L.divIcon({
    html: iconHtml,
    className: 'bg-transparent border-none',
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
};

const createPopupContent = (property: Property) => {
  const container = document.createElement('div');
  container.className = "p-1 space-y-1";
  container.innerHTML = `
    <h3 class="font-bold text-md text-foreground">${property.type}</h3>
    <p class="text-sm text-muted-foreground">Precio: $${property.price.toLocaleString()}</p>
    <p class="text-sm text-muted-foreground">Superficie: ${property.area} m²</p>
    <p class="text-sm text-muted-foreground">Antigüedad: ${property.age} años</p>
  `;
  return container;
};

export default function MapComponent({
  properties,
  selectedPropertyId,
  onSelectProperty,
}: {
  properties: Property[];
  selectedPropertyId: string | null;
  onSelectProperty: (id: string | null) => void;
}) {
  const mapRef = React.useRef<L.Map | null>(null);
  const mapContainerRef = React.useRef<HTMLDivElement>(null);
  const markersRef = React.useRef<Map<string, L.Marker>>(new Map());

  React.useEffect(() => {
    if (mapRef.current || !mapContainerRef.current) return;

    const sanJuanCenter: L.LatLngTuple = [-31.5375, -68.5244];

    mapRef.current = L.map(mapContainerRef.current, {
        center: sanJuanCenter,
        zoom: 14
    });

    const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapRef.current);

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    });
    
    const baseMaps = {
        "Calle": streetLayer,
        "Satélite": satelliteLayer
    };

    L.control.layers(baseMaps).addTo(mapRef.current);


    return () => {
        if(mapRef.current){
            mapRef.current.remove();
            mapRef.current = null;
        }
    }

  }, []);

  React.useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;
    const currentMarkers = markersRef.current;
    const newMarkers = new Map<string, L.Marker>();

    // Add/Update markers
    properties.forEach(property => {
      const isSelected = selectedPropertyId === property.id;
      const icon = createCustomIcon(property.type, isSelected);

      if (currentMarkers.has(property.id)) {
        const marker = currentMarkers.get(property.id)!;
        marker.setLatLng(property.location);
        marker.setIcon(icon); // Update icon in case selection changed
        newMarkers.set(property.id, marker);
        currentMarkers.delete(property.id);
      } else {
        const marker = L.marker(property.location, { icon }).addTo(map);
        const popupContent = createPopupContent(property);
        marker.bindPopup(popupContent);
        marker.on('click', (e) => {
          L.DomEvent.stopPropagation(e);
          onSelectProperty(property.id);
        });
        newMarkers.set(property.id, marker);
      }
    });

    // Remove old markers
    currentMarkers.forEach(marker => marker.remove());

    markersRef.current = newMarkers;

  }, [properties, selectedPropertyId, onSelectProperty]);
  
  React.useEffect(() => {
    if (!mapRef.current || !selectedPropertyId) return;

    const selectedProperty = properties.find(p => p.id === selectedPropertyId);
    const marker = markersRef.current.get(selectedPropertyId);

    if(selectedProperty && marker) {
      mapRef.current.setView(selectedProperty.location, 16);
      marker.openPopup();
    }
    
  }, [selectedPropertyId, properties]);

  return <div ref={mapContainerRef} className="h-full w-full" />;
}