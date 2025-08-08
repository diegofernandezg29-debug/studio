"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  type: z.enum(["House", "Apartment", "Lot"], { required_error: "Debe seleccionar un tipo." }),
  area: z.coerce.number().positive("La superficie debe ser positiva."),
  age: z.coerce.number().min(0, "La antigüedad no puede ser negativa."),
  price: z.coerce.number().positive("El precio debe ser positivo."),
});

type AddPropertyForm = z.infer<typeof formSchema>;

export function AddPropertyDialog({
  isOpen,
  onOpenChange,
  location,
  onAddProperty,
  onClose,
}: {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  location: { lat: number; lng: number } | null;
  onAddProperty: (data: any) => Promise<boolean>;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const { register, handleSubmit, control, formState: { errors, isSubmitting }, reset } = useForm<AddPropertyForm>({
    resolver: zodResolver(formSchema),
  });

  const handleFormSubmit = async (data: AddPropertyForm) => {
    if (!location) return;
    const success = await onAddProperty({ ...data, location });
    if(success) {
      handleClose();
    } else {
        toast({
            variant: "destructive",
            title: "Error de Validación",
            description: "Por favor, corrige los errores en el formulario."
        })
    }
  };

  const handleDialogChange = (open: boolean) => {
    if(!open) {
      handleClose();
    }
    onOpenChange(open);
  }

  const handleClose = () => {
    reset({type: undefined, area: 0, age: 0, price: 0});
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogChange}>
      <DialogContent onInteractOutside={(e) => {
          e.preventDefault();
          handleClose();
        }} onEscapeKeyDown={handleClose} className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Agregar Nueva Propiedad</DialogTitle>
          <DialogDescription>
            Completa los detalles de la propiedad. La ubicación ya fue seleccionada en el mapa.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="grid gap-4 py-4">
            <div>
              <Label htmlFor="type">Tipo de Propiedad</Label>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value} defaultValue="">
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Selecciona un tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="House">Casa</SelectItem>
                      <SelectItem value="Apartment">Departamento</SelectItem>
                      <SelectItem value="Lot">Lote</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.type && <p className="text-destructive text-xs mt-1">{errors.type.message}</p>}
            </div>
            <div>
              <Label htmlFor="area">Superficie (m²)</Label>
              <Input id="area" type="number" {...register("area")} />
              {errors.area && <p className="text-destructive text-xs mt-1">{errors.area.message}</p>}
            </div>
            <div>
              <Label htmlFor="age">Antigüedad (años)</Label>
              <Input id="age" type="number" {...register("age")} />
              {errors.age && <p className="text-destructive text-xs mt-1">{errors.age.message}</p>}
            </div>
            <div>
              <Label htmlFor="price">Precio (USD)</Label>
              <Input id="price" type="number" {...register("price")} />
              {errors.price && <p className="text-destructive text-xs mt-1">{errors.price.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>Cancelar</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Agregando..." : "Agregar Propiedad"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
