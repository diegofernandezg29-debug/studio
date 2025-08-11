'use server'

import { z } from 'zod';
import type { Property, Inmobiliaria } from '@/types';
import { addProperty as dbAddProperty } from './data';
import { addInmobiliaria as dbAddInmobiliaria } from './inmobiliarias/data';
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
  inmobiliariaId: z.string().min(1, 'Debe seleccionar una inmobiliaria.'),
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
    price: formData.get('price'),
    inmobiliariaId: formData.get('inmobiliariaId'),
  };

  const validationResult = addPropertySchema.safeParse(data);

  if (!validationResult.success) {
    return { success: false, error: validationResult.error.flatten().fieldErrors };
  }

  // This is a simplified version. In a real app you would save all the form fields.
  const newProperty: Omit<Property, 'id' | 'createdAt'> = validationResult.data;
  
  await dbAddProperty(newProperty);
  
  revalidatePath('/dashboard');
  redirect('/dashboard');
}

const addInmobiliariaSchema = z.object({
    nombre: z.string().min(2, "El nombre de la inmobiliaria es requerido."),
    nombreRealtor: z.string().min(2, "El nombre del corredor es requerido."),
    direccion: z.string().min(5, "La dirección es requerida."),
    telefono: z.string().min(7, "El teléfono es requerido."),
});

export async function addInmobiliaria(data: Omit<Inmobiliaria, 'id'>) {
    const validationResult = addInmobiliariaSchema.safeParse(data);

    if (!validationResult.success) {
        return { success: false, error: validationResult.error.flatten().fieldErrors };
    }
    
    const newInmobiliaria = await dbAddInmobiliaria(validationResult.data);
    
    revalidatePath('/dashboard/add-property');

    return { success: true, data: newInmobiliaria };
}
