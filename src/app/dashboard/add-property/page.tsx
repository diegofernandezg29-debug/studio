"use client";

import { useFormState, useFormStatus } from "react-dom";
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
import { addProperty } from "../actions";

const formSchema = z.object({
  type: z.enum(["House", "Apartment", "Lot"]),
  area: z.coerce.number().positive(),
  age: z.coerce.number().min(0),
  price: z.coerce.number().positive(),
  lat: z.coerce.number(),
  lng: z.coerce.number(),
});

type AddPropertyForm = z.infer<typeof formSchema>;


function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <Button type="submit" disabled={pending}>
        {pending ? "Agregando..." : "Agregar Propiedad"}
      </Button>
    );
}


export default function AddPropertyPage() {
    const [state, formAction] = useFormState(addProperty, { success: false, error: null });
    const { control, formState: { errors } } = useForm<AddPropertyForm>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            area: 0,
            age: 0,
            price: 0,
            lat: -31.5375, // Default to San Juan center
            lng: -68.5244
        }
    });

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
          <form action={formAction}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
              <div className="col-span-1 md:col-span-2">
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <>
                    <Label htmlFor="type">Tipo de Propiedad</Label>
                    <Select onValueChange={field.onChange} name={field.name} defaultValue="">
                      <SelectTrigger id="type">
                        <SelectValue placeholder="Selecciona un tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="House">Casa</SelectItem>
                        <SelectItem value="Apartment">Departamento</SelectItem>
                        <SelectItem value="Lot">Lote</SelectItem>
                      </SelectContent>
                    </Select>
                    </>
                  )}
                />
                {(state?.error as any)?.type && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.type[0]}</p>}
              </div>
              <div>
                <Label htmlFor="area">Superficie (m²)</Label>
                <Input id="area" name="area" type="number" />
                {(state?.error as any)?.area && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.area[0]}</p>}
              </div>
              <div>
                <Label htmlFor="age">Antigüedad (años)</Label>
                <Input id="age" name="age" type="number" />
                {(state?.error as any)?.age && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.age[0]}</p>}
              </div>
              <div>
                <Label htmlFor="price">Precio (USD)</Label>
                <Input id="price" name="price" type="number" />
                {(state?.error as any)?.price && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.price[0]}</p>}
              </div>
              <div>
                <Label htmlFor="lat">Latitud</Label>
                <Input id="lat" name="lat" type="number" step="any" defaultValue={-31.5375} />
                {(state?.error as any)?.['location.lat'] && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.['location.lat'][0]}</p>}
              </div>
              <div>
                <Label htmlFor="lng">Longitud</Label>
                <Input id="lng" name="lng" type="number" step="any" defaultValue={-68.5244} />
                 {(state?.error as any)?.['location.lng'] && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.['location.lng'][0]}</p>}
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}