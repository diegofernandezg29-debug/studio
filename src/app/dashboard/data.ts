import { collection, addDoc, getDocs, query, orderBy, limit } from "firebase/firestore"; 
import { db } from '@/lib/firebase';
import type { Property } from '@/types';

export async function getProperties(): Promise<Property[]> {
  const propertiesCol = collection(db, 'properties');
  const q = query(propertiesCol, orderBy("createdAt", "desc"));
  const propertySnapshot = await getDocs(q);
  const propertyList = propertySnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      // Convert Firestore Timestamp to Date
      createdAt: data.createdAt.toDate(),
    } as Property;
  });
  return propertyList;
}

export async function addProperty(propertyData: Omit<Property, 'id' | 'createdAt'>): Promise<Property> {
  const docRef = await addDoc(collection(db, "properties"), {
      ...propertyData,
      createdAt: new Date(),
  });
  return {
    id: docRef.id,
    createdAt: new Date(),
    ...propertyData,
  };
}
