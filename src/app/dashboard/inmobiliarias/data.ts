import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { db } from '@/lib/firebase';
import type { Inmobiliaria } from '@/types';

export async function getInmobiliarias(): Promise<Inmobiliaria[]> {
    const inmobiliariasCol = collection(db, 'inmobiliarias');
    const q = query(inmobiliariasCol, orderBy("nombre"));
    const inmobiliariaSnapshot = await getDocs(q);
    const inmobiliariaList = inmobiliariaSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Inmobiliaria));
    return inmobiliariaList;
}

export async function addInmobiliaria(inmobiliariaData: Omit<Inmobiliaria, 'id'>): Promise<Inmobiliaria> {
    const docRef = await addDoc(collection(db, "inmobiliarias"), inmobiliariaData);
    return {
        id: docRef.id,
        ...inmobiliariaData,
    };
}
