"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/icons";

const formSchema = z.object({
  type: z.enum(["House", "Apartment", "Lot"], { required_error: "Debe seleccionar un tipo." }),
  area: z.coerce.number().positive("La superficie debe ser positiva."),
  age: z.coerce.number().min(0, "La antigüedad no puede ser negativa."),
  price: z.coerce.number().positive("El precio debe ser positivo."),
  lat: z.coerce.number(),
  lng: z.coerce.number(),
});

type AddPropertyForm = z.infer<typeof formSchema>;

export default function AddPropertyPage() {
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<AddPropertyForm>({
    resolver: zodResolver(formSchema),
  });

  const handleFormSubmit = async (data: AddPropertyForm) => {
    // TODO: Implement property creation logic
    console.log("Form data:", data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Property added (simulated).");
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40 p-4">
        <div className="absolute left-4 top-4">
            <Link href="/dashboard" passHref>
                <Button variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al mapa
                </Button>
            </Link>
        </div>
      <Card className="w-full max-w-lg">
        <CardHeader>
            <div className="flex justify-center items-center mb-4">
                <Logo className="h-10 w-10 text-primary" />
            </div>
          <CardTitle>Agregar Nueva Propiedad</CardTitle>
          <CardDescription>
            Completa los detalles de la propiedad que deseas valuar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
              <div className="col-span-1 md:col-span-2">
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
              <div>
                <Label htmlFor="lat">Latitud</Label>
                <Input id="lat" type="number" step="any" {...register("lat")} />
                {errors.lat && <p className="text-destructive text-xs mt-1">{errors.lat.message}</p>}
              </div>
              <div>
                <Label htmlFor="lng">Longitud</Label>
                <Input id="lng" type="number" step="any" {...register("lng")} />
                {errors.lng && <p className="text-destructive text-xs mt-1">{errors.lng.message}</p>}
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Agregando..." : "Agregar Propiedad"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
