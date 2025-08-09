'use server'

import { z } from 'zod';
import type { Property } from '@/types';
import { addProperty as dbAddProperty } from './data';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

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

export async function addProperty(prevState: any, formData: FormData) {
    
  const data = {
    location: {
        lat: parseFloat(formData.get('lat') as string),
        lng: parseFloat(formData.get('lng') as string)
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

  const newProperty: Omit<Property, 'id'> = validationResult.data;
  
  dbAddProperty(newProperty);
  
  revalidatePath('/dashboard');
  redirect('/dashboard');
}