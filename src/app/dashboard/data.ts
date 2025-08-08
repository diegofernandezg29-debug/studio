import type { Property } from '@/types';

// In-memory store for properties to simulate a database
let properties: Property[] = [
  { id: '1', location: { lat: -31.4173, lng: -64.1837 }, type: 'Apartment', area: 75, age: 5, price: 150000 },
  { id: '2', location: { lat: -31.4201, lng: -64.1889 }, type: 'Apartment', area: 60, age: 10, price: 120000 },
  { id: '3', location: { lat: -31.4135, lng: -64.1932 }, type: 'House', area: 150, age: 20, price: 250000 },
  { id: '4', location: { lat: -31.3992, lng: -64.2045 }, type: 'House', area: 200, age: 15, price: 350000 },
  { id: '5', location: { lat: -31.4321, lng: -64.1789 }, type: 'Lot', area: 500, age: 0, price: 80000 },
  { id: '6', location: { lat: -31.405, lng: -64.18 }, type: 'Apartment', area: 85, age: 2, price: 180000 },
  { id: '7', location: { lat: -31.415, lng: -64.205 }, type: 'House', area: 120, age: 30, price: 220000 },
  { id: '8', location: { lat: -31.425, lng: -64.195 }, type: 'Apartment', area: 55, age: 8, price: 110000 },
];

export function getProperties(): Property[] {
  // In a real app, this would fetch from Firebase
  return properties;
}

export function addProperty(propertyData: Omit<Property, 'id'>): Property {
  // In a real app, this would write to Firebase
  const newProperty: Property = {
    id: (properties.length + 1).toString(),
    ...propertyData
  };
  properties.push(newProperty);
  return newProperty;
}
