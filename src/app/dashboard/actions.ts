'use server'

import { z } from 'zod';
import type { Property } from '@/types';
import { addProperty as dbAddProperty } from './data';

const addPropertySchema = z.object({
  location: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  type: z.enum(['Apartment', 'House', 'Lot']),
  area: z.coerce.number().positive('La superficie debe ser un número positivo.'),
  age: z.coerce.number().min(0, 'La antigüedad no puede ser negativa.'),
  price: z.coerce.number().positive('El precio debe ser un número positivo.'),
});

export async function addProperty(data: unknown) {
  const validationResult = addPropertySchema.safeParse(data);

  if (!validationResult.success) {
    return { success: false, error: validationResult.error.flatten() };
  }

  const newProperty: Omit<Property, 'id'> = validationResult.data;
  
  const addedProperty = dbAddProperty(newProperty);

  return { success: true, property: addedProperty };
}
