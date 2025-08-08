"use client";

import * as React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap, useMapEvents } from 'react-leaflet';
import type { Property, PropertyFilters } from '@/types';
import { Button } from '@/components/ui/button';
import { Home, Building, LandPlot } from 'lucide-react';
import L from 'leaflet';
import ReactDOMServer from 'react-dom/server';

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

function MapEvents({ onSetFilterCenter, onSetNewPropertyLocation }: {
  onSetFilterCenter: (center: { lat: number; lng: number; }) => void;
  onSetNewPropertyLocation: (location: { lat: number; lng: number; }) => void;
}) {
  useMapEvents({
    click(e) {
      onSetNewPropertyLocation(e.latlng);
    },
    contextmenu(e) {
      e.originalEvent.preventDefault();
      onSetFilterCenter(e.latlng);
    },
  });
  return null;
}

function ChangeView({ center, zoom }: { center: {lat: number, lng: number}, zoom: number }) {
  const map = useMap();
  React.useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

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
  const selectedProperty = properties.find(p => p.id === selectedPropertyId);
  const mapRef = React.useRef<L.Map>(null);

  React.useEffect(() => {
    if (mapRef.current && selectedProperty) {
      mapRef.current.panTo(selectedProperty.location);
    }
  }, [selectedProperty]);

  const center: L.LatLngExpression = selectedProperty?.location || { lat: -31.4173, lng: -64.1837 };

  // By wrapping the MapContainer in a Fragment with a key, we force React to re-mount the component
  // when the key changes, which prevents the "Map container is already initialized" error in strict mode.
  return (
    <React.Fragment key={Math.random()}>
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapEvents 
          onSetFilterCenter={onSetFilterCenter}
          onSetNewPropertyLocation={onSetNewPropertyLocation}
        />
        
        {properties.map((property) => (
          <Marker
            key={property.id}
            position={property.location}
            icon={createCustomIcon(property.type, selectedPropertyId === property.id)}
            eventHandlers={{
              click: () => {
                onSelectProperty(property.id);
              },
            }}
          >
            {selectedPropertyId !== property.id && (
              <Popup>
                 <div className="p-2 space-y-1">
                  <h3 className="font-bold text-md text-foreground">{property.type}</h3>
                  <p className="text-sm text-muted-foreground">Price: ${property.price.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Area: {property.area} m²</p>
                  <p className="text-sm text-muted-foreground">Age: {property.age} years</p>
                  <Button size="sm" className="mt-2" onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${property.location.lat},${property.location.lng}`, '_blank')}>
                    View on Google Maps
                  </Button>
                </div>
              </Popup>
            )}
          </Marker>
        ))}

        {selectedProperty && (
          <Popup position={selectedProperty.location} >
            <div className="p-2 space-y-1">
              <h3 className="font-bold text-md text-foreground">{selectedProperty.type}</h3>
              <p className="text-sm text-muted-foreground">Price: ${selectedProperty.price.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Area: {selectedProperty.area} m²</p>
              <p className="text-sm text-muted-foreground">Age: {selectedProperty.age} years</p>
              <Button size="sm" className="mt-2" onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${selectedProperty.location.lat},${selectedProperty.location.lng}`, '_blank')}>
                View on Google Maps
              </Button>
            </div>
          </Popup>
        )}

        {filters.center && (
          <Circle
              center={filters.center}
              radius={filters.radius}
              pathOptions={{ color: '#FFB74D', fillColor: '#FFB74D', fillOpacity: 0.15, weight: 2 }}
          />
        )}
      </MapContainer>
    </React.Fragment>
  );
}