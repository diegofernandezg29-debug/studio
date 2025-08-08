'use server'

import { z } from 'zod';
import { explainAveragePriceAlgorithm as explainAlgorithm } from '@/ai/flows/explain-average-price';
import type { Property } from '@/types';
import { addProperty as dbAddProperty } from './data';

const addPropertySchema = z.object({
  location: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  type: z.enum(['Apartment', 'House', 'Lot']),
  area: z.coerce.number().positive('Area must be positive'),
  age: z.coerce.number().min(0, 'Age cannot be negative'),
  price: z.coerce.number().positive('Price must be positive'),
});

export async function addProperty(data: unknown) {
  const validationResult = addPropertySchema.safeParse(data);

  if (!validationResult.success) {
    return { success: false, error: validationResult.error.flatten() };
  }

  const newProperty: Omit<Property, 'id'> = validationResult.data;
  
  // In a real app, you would save this to Firebase Firestore
  // For this demo, we'll add it to our in-memory data
  const addedProperty = dbAddProperty(newProperty);

  return { success: true, property: addedProperty };
}

export async function explainAveragePriceAlgorithm(filterRadius: number, propertyType: string) {
  try {
    const result = await explainAlgorithm({ filterRadius, propertyType });
    return { success: true, explanation: result.explanation };
  } catch (error) {
    console.error('Error getting AI explanation:', error);
    return { success: false, error: 'Failed to get explanation from AI.' };
  }
}
