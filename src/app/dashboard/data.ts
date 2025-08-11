import type { Property } from '@/types';
import { getInmobiliarias } from './inmobiliarias/data';

function generateRandomSanJuanProperties(count: number): Property[] {
  const properties: Property[] = [];
  const center = { lat: -31.5375, lng: -68.5244 }; // Plaza 25 de Mayo, San Juan
  const propertyTypes: Property['type'][] = ['House', 'Apartment', 'Lot', 'Office', 'Duplex', 'Finca', 'Galpon', 'Tinglado'];
  const inmobiliarias = getInmobiliarias();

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
      case 'Duplex':
        area = Math.floor(Math.random() * 250) + 100; // 100-350 sqm
        price = area * (Math.floor(Math.random() * 700) + 500); // $500-$1200 per sqm
        age = Math.floor(Math.random() * 50); // 0-49 years
        break;
      case 'Apartment':
      case 'Office':
        area = Math.floor(Math.random() * 90) + 40; // 40-130 sqm
        price = area * (Math.floor(Math.random() * 1000) + 600); // $600-$1600 per sqm
        age = Math.floor(Math.random() * 40); // 0-39 years
        break;
      case 'Lot':
        area = Math.floor(Math.random() * 700) + 300; // 300-1000 sqm
        price = area * (Math.floor(Math.random() * 150) + 50); // $50-$200 per sqm
        age = 0;
        break;
      case 'Finca':
        area = Math.floor(Math.random() * 5000) + 1000; // 1000-6000 sqm
        price = area * (Math.floor(Math.random() * 80) + 30); // $30-$110 per sqm
        age = Math.floor(Math.random() * 60); // 0-59 years
        break;
      case 'Galpon':
      case 'Tinglado':
        area = Math.floor(Math.random() * 1000) + 200; // 200-1200 sqm
        price = area * (Math.floor(Math.random() * 200) + 80); // $80-$280 per sqm
        age = Math.floor(Math.random() * 30); // 0-29 years
        break;
    }

    properties.push({
      id: (i + 1).toString(),
      location: { lat, lng },
      type,
      area: Math.round(area),
      age: Math.round(age),
      price: Math.round(price / 1000) * 1000, // Round to nearest 1000
      inmobiliariaId: inmobiliarias[Math.floor(Math.random() * inmobiliarias.length)].id,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 7)), // Randomly within the last week
    });
  }
  return properties.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

let properties: Property[] = generateRandomSanJuanProperties(20);

export function getProperties(): Property[] {
  return properties;
}

export function addProperty(propertyData: Omit<Property, 'id' | 'createdAt'>): Property {
  const newProperty: Property = {
    id: (properties.length + 1).toString(),
    createdAt: new Date(),
    ...propertyData
  };
  properties.unshift(newProperty); // Add to the beginning of the array
  return newProperty;
}
