import type { Property } from '@/types';

function generateRandomSanJuanProperties(count: number): Property[] {
  const properties: Property[] = [];
  const center = { lat: -31.5375, lng: -68.5244 }; // Plaza 25 de Mayo, San Juan
  const propertyTypes: Property['type'][] = ['House', 'Apartment', 'Lot'];

  for (let i = 0; i < count; i++) {
    const type = propertyTypes[Math.floor(Math.random() * propertyTypes.length)];
    // Generate random coordinates within a ~10km radius of the center
    const lat = center.lat + (Math.random() - 0.5) * 0.18;
    const lng = center.lng + (Math.random() - 0.5) * 0.18;
    
    let area: number;
    let price: number;
    let age: number;

    switch (type) {
      case 'House':
        area = Math.floor(Math.random() * 250) + 100; // 100-350 sqm
        price = area * (Math.floor(Math.random() * 700) + 500); // $500-$1200 per sqm
        age = Math.floor(Math.random() * 50); // 0-49 years
        break;
      case 'Apartment':
        area = Math.floor(Math.random() * 90) + 40; // 40-130 sqm
        price = area * (Math.floor(Math.random() * 1000) + 600); // $600-$1600 per sqm
        age = Math.floor(Math.random() * 40); // 0-39 years
        break;
      case 'Lot':
        area = Math.floor(Math.random() * 700) + 300; // 300-1000 sqm
        price = area * (Math.floor(Math.random() * 150) + 50); // $50-$200 per sqm
        age = 0;
        break;
    }

    properties.push({
      id: (i + 1).toString(),
      location: { lat, lng },
      type,
      area: Math.round(area),
      age: Math.round(age),
      price: Math.round(price / 1000) * 1000, // Round to nearest 1000
    });
  }
  return properties;
}


// In-memory store for properties to simulate a database
let properties: Property[] = generateRandomSanJuanProperties(100);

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
