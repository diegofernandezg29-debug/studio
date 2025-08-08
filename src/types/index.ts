export type Property = {
  id: string;
  location: {
    lat: number;
    lng: number;
  };
  type: 'Apartment' | 'House' | 'Lot';
  area: number; // in square meters
  age: number; // in years
  price: number; // in USD
};
