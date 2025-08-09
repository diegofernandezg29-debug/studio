"use client";

import { useFormState, useFormStatus } from "react-dom";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/icons";
import { addProperty } from "../actions";

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Agregando..." : "Agregar Propiedad"}
      </Button>
    );
}

export default function AddPropertyPage() {
    const [state, formAction] = useFormState(addProperty, { success: false, error: null });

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
                <Label htmlFor="type">Tipo de Propiedad</Label>
                <Select name="type" required>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Selecciona un tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="House">Casa</SelectItem>
                    <SelectItem value="Apartment">Departamento</SelectItem>
                    <SelectItem value="Lot">Lote</SelectItem>
                  </SelectContent>
                </Select>
                {(state?.error as any)?.type && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.type[0]}</p>}
              </div>
              <div>
                <Label htmlFor="area">Superficie (m²)</Label>
                <Input id="area" name="area" type="number" required />
                {(state?.error as any)?.area && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.area[0]}</p>}
              </div>
              <div>
                <Label htmlFor="age">Antigüedad (años)</Label>
                <Input id="age" name="age" type="number" required />
                {(state?.error as any)?.age && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.age[0]}</p>}
              </div>
              <div>
                <Label htmlFor="price">Precio (USD)</Label>
                <Input id="price" name="price" type="number" required />
                {(state?.error as any)?.price && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.price[0]}</p>}
              </div>
              <div>
                <Label htmlFor="lat">Latitud</Label>
                <Input id="lat" name="lat" type="number" step="any" defaultValue={-31.5375} required />
                {(state?.error as any)?.['location.lat'] && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.['location.lat'][0]}</p>}
              </div>
              <div>
                <Label htmlFor="lng">Longitud</Label>
                <Input id="lng" name="lng" type="number" step="any" defaultValue={-68.5244} required />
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
