import type { Inmobiliaria } from '@/types';

function generateRandomInmobiliarias(count: number): Inmobiliaria[] {
    const names = ["Aconcagua", "Zonda", "Tulum", "Caucete", "Albardon", "Pocito", "Rawson", "Rivadavia", "Chimbas", "Santa Lucía", "9 de Julio", "Sarmiento", "Ullum", "Jáchal", "Iglesia"];
    const inmobiliarias: Inmobiliaria[] = [];
    for (let i = 0; i < count; i++) {
        const name = names[i % names.length];
        inmobiliarias.push({
            id: (i + 1).toString(),
            nombre: `${name} Propiedades`,
            nombreRealtor: `Agente ${i + 1}`,
            direccion: `Calle Falsa 123, San Juan`,
            telefono: `264-456-789${i}`,
        });
    }
    return inmobiliarias.sort((a, b) => a.nombre.localeCompare(b.nombre));
}


let inmobiliarias: Inmobiliaria[] = generateRandomInmobiliarias(15);

export function getInmobiliarias(): Inmobiliaria[] {
  return inmobiliarias;
}

export function addInmobiliaria(inmobiliariaData: Omit<Inmobiliaria, 'id'>): Inmobiliaria {
  const newInmobiliaria: Inmobiliaria = {
    id: (inmobiliarias.length + 1).toString(),
    ...inmobiliariaData
  };
  inmobiliarias.push(newInmobiliaria);
  inmobiliarias.sort((a, b) => a.nombre.localeCompare(b.nombre));
  return newInmobiliaria;
}
