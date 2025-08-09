'use server'

import { z } from 'zod';
import type { Property } from '@/types';
import { addProperty as dbAddProperty } from './data';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const addPropertySchema = z.object({
  location: z.object({
    lat: z.coerce.number(),
    lng: z.coerce.number(),
  }),
  type: z.enum(['Apartment', 'House', 'Lot', 'Duplex', 'Office', 'Finca', 'Galpon', 'Tinglado']),
  area: z.coerce.number().positive('La superficie debe ser un número positivo.'),
  age: z.coerce.number().min(0, 'La antigüedad no puede ser negativa.'),
  price: z.coerce.number().positive('El precio debe ser un número positivo.'),
});

export async function addProperty(prevState: any, formData: FormData) {
    
  const data = {
    location: {
        lat: formData.get('lat'),
        lng: formData.get('lng')
    },
    type: formData.get('type'),
    area: formData.get('area'),
    age: formData.get('age'),
    price: formData.get('price')
  };

  const validationResult = addPropertySchema.safeParse(data);

  if (!validationResult.success) {
    return { success: false, error: validationResult.error.flatten().fieldErrors };
  }

  // This is a simplified version. In a real app you would save all the form fields.
  const newProperty: Omit<Property, 'id'> = validationResult.data;
  
  dbAddProperty(newProperty);
  
  revalidatePath('/dashboard');
  redirect('/dashboard');
}