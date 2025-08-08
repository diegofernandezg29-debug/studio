"use client";

import * as React from 'react';
import { Map, AdvancedMarker, Pin, InfoWindow, useMap, Circle } from '@vis.gl/react-google-maps';
import type { Property, PropertyFilters } from '@/types';
import { Button } from '@/components/ui/button';
import { Home, Building, LandPlot } from 'lucide-react';

const propertyIcons = {
  House: <Home className="h-5 w-5 text-white" />,
  Apartment: <Building className="h-5 w-5 text-white" />,
  Lot: <LandPlot className="h-5 w-5 text-white" />,
};

const propertyColors = {
  House: '#ea580c',
  Apartment: '#2563eb',
  Lot: '#16a34a',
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
  const map = useMap();
  const selectedProperty = properties.find(p => p.id === selectedPropertyId);

  React.useEffect(() => {
    if (map && selectedProperty) {
      map.panTo(selectedProperty.location);
    }
  }, [map, selectedProperty]);

  const handleMapRightClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      onSetFilterCenter({ lat: event.latLng.lat(), lng: event.latLng.lng() });
    }
  };
  
  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      onSetNewPropertyLocation({ lat: event.latLng.lat(), lng: event.latLng.lng() });
    }
  };

  return (
    <Map
      defaultCenter={{ lat: -31.4173, lng: -64.1837 }}
      defaultZoom={13}
      gestureHandling={'greedy'}
      disableDefaultUI={true}
      mapId="tasador-map"
      className="w-full h-full"
      onRightClick={handleMapRightClick}
      onClick={handleMapClick}
    >
      {properties.map((property) => (
        <AdvancedMarker
          key={property.id}
          position={property.location}
          onClick={() => onSelectProperty(property.id)}
        >
          <Pin
            background={propertyColors[property.type]}
            borderColor={selectedPropertyId === property.id ? '#FFB74D' : propertyColors[property.type]}
            glyph={propertyIcons[property.type]}
            scale={selectedPropertyId === property.id ? 1.2 : 1}
          />
        </AdvancedMarker>
      ))}

      {selectedProperty && (
        <InfoWindow
          position={selectedProperty.location}
          onCloseClick={() => onSelectProperty(null)}
          minWidth={200}
        >
          <div className="p-2 space-y-1">
            <h3 className="font-bold text-md text-foreground">{selectedProperty.type}</h3>
            <p className="text-sm text-muted-foreground">Price: ${selectedProperty.price.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Area: {selectedProperty.area} m²</p>
            <p className="text-sm text-muted-foreground">Age: {selectedProperty.age} years</p>
            <Button size="sm" className="mt-2" onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${selectedProperty.location.lat},${selectedProperty.location.lng}`, '_blank')}>
              View on Google Maps
            </Button>
          </div>
        </InfoWindow>
      )}

      {filters.center && (
        <Circle
            center={filters.center}
            radius={filters.radius}
            strokeColor="#FFB74D"
            strokeOpacity={0.8}
            strokeWeight={2}
            fillColor="#FFB74D"
            fillOpacity={0.15}
        />
      )}
    </Map>
  );
}
