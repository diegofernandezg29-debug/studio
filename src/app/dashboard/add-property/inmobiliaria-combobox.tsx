"use client"

import * as React from "react"
import { Check, ChevronsUpDown, PlusCircle } from "lucide-react"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";


import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast";
import type { Inmobiliaria } from "@/types";
import { addInmobiliaria } from "../actions"


const formSchema = z.object({
    nombre: z.string().min(2, "El nombre de la inmobiliaria es requerido."),
    nombreRealtor: z.string().min(2, "El nombre del corredor es requerido."),
    direccion: z.string().min(5, "La dirección es requerida."),
    telefono: z.string().min(7, "El teléfono es requerido."),
});

function AddInmobiliariaDialog({ onInmobiliariaAdded }: { onInmobiliariaAdded: (newInmobiliaria: Inmobiliaria) => void }) {
    const { toast } = useToast();
    const [open, setOpen] = React.useState(false);
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
    });

    const handleFormSubmit = async (data: z.infer<typeof formSchema>) => {
        const result = await addInmobiliaria(data);
        if(result.success) {
            toast({ title: "Éxito", description: "Inmobiliaria agregada correctamente." });
            onInmobiliariaAdded(result.data!);
            reset();
            setOpen(false);
        } else {
            toast({ variant: "destructive", title: "Error", description: "No se pudo agregar la inmobiliaria." });
        }
    };
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                 <Button type="button" variant="ghost" className="w-full justify-start text-primary hover:text-primary mt-1">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Crear nueva inmobiliaria
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                <DialogTitle>Crear Nueva Inmobiliaria</DialogTitle>
                <DialogDescription>
                    Complete los datos para agregar una nueva inmobiliaria a la lista.
                </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(handleFormSubmit)}>
                    <div className="grid gap-4 py-4">
                        <div>
                            <Label htmlFor="nombre">Nombre de la Inmobiliaria</Label>
                            <Input id="nombre" {...register("nombre")} />
                             {errors.nombre && <p className="text-destructive text-xs mt-1">{errors.nombre.message}</p>}
                        </div>
                         <div>
                            <Label htmlFor="nombreRealtor">Nombre y Apellido del Corredor</Label>
                            <Input id="nombreRealtor" {...register("nombreRealtor")} />
                             {errors.nombreRealtor && <p className="text-destructive text-xs mt-1">{errors.nombreRealtor.message}</p>}
                        </div>
                         <div>
                            <Label htmlFor="direccion">Dirección</Label>
                            <Input id="direccion" {...register("direccion")} />
                            {errors.direccion && <p className="text-destructive text-xs mt-1">{errors.direccion.message}</p>}
                        </div>
                        <div>
                            <Label htmlFor="telefono">Teléfono</Label>
                            <Input id="telefono" {...register("telefono")} />
                            {errors.telefono && <p className="text-destructive text-xs mt-1">{errors.telefono.message}</p>}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Creando..." : "Crear Inmobiliaria"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}


export function InmobiliariaCombobox({ initialInmobiliarias, value, onChange }: { initialInmobiliarias: Inmobiliaria[], value: string, onChange: (value: string) => void}) {
  const [open, setOpen] = React.useState(false)
  const [inmobiliarias, setInmobiliarias] = React.useState(initialInmobiliarias);

  const handleInmobiliariaAdded = (newInmobiliaria: Inmobiliaria) => {
    setInmobiliarias(prev => [...prev, newInmobiliaria].sort((a,b) => a.nombre.localeCompare(b.nombre)));
    onChange(newInmobiliaria.id);
    setOpen(false);
  }

  const selectedInmobiliaria = inmobiliarias.find((item) => item.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {selectedInmobiliaria?.nombre || "Seleccionar inmobiliaria..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Buscar inmobiliaria..." />
           <CommandList>
            <CommandEmpty>
                No se encontró la inmobiliaria.
            </CommandEmpty>
            <CommandGroup>
              {inmobiliarias.map((item) => (
                <CommandItem
                  key={item.id}
                  value={item.nombre}
                  onSelect={() => {
                    onChange(item.id)
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === item.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {item.nombre}
                </CommandItem>
              ))}
            </CommandGroup>
             <CommandGroup>
                <AddInmobiliariaDialog onInmobiliariaAdded={handleInmobiliariaAdded} />
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
