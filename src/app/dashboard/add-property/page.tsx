"use client";

import * as React from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import dynamic from 'next/dynamic';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { addProperty } from "../actions";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Agregando..." : "Agregar Propiedad"}
      </Button>
    );
}

const LocationPickerMap = dynamic(() => import('./location-picker-map'), {
  ssr: false,
  loading: () => <Skeleton className="h-[400px] w-full rounded-lg" />,
});

export default function AddPropertyPage() {
    const [state, formAction] = useActionState(addProperty, { success: false, error: null });
    const [location, setLocation] = React.useState({ lat: -31.5375, lng: -68.5244 });

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
       <header className="sticky top-0 z-30 flex h-16 items-center justify-start border-b bg-primary px-4 md:px-6">
            <Link href="/dashboard" passHref>
                <Button variant="secondary">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al mapa
                </Button>
            </Link>
        </header>
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
        <form action={formAction}>
            <div className="mx-auto grid max-w-5xl gap-8">
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Agregar Nueva Propiedad</CardTitle>
                            <CardDescription>
                                Complete los detalles de la propiedad que desea valuar. Los campos marcados con * son obligatorios.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </div>

                {/* Location Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>Ubicación</CardTitle>
                        <CardDescription>Haga clic en el mapa para seleccionar la ubicación exacta de la propiedad.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[400px] w-full rounded-lg shadow-lg overflow-hidden">
                           <LocationPickerMap value={location} onChange={setLocation} />
                        </div>
                        <input type="hidden" name="lat" value={location.lat} />
                        <input type="hidden" name="lng" value={location.lng} />
                        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>Latitud: {location.lat.toFixed(6)}, Longitud: {location.lng.toFixed(6)}</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Details Section */}
                <div className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <CardHeader><CardTitle>Detalles Generales</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="type">Tipo de Propiedad *</Label>
                                <Select name="type" required>
                                    <SelectTrigger><SelectValue placeholder="Seleccione un tipo" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="House">Casa</SelectItem>
                                        <SelectItem value="Apartment">Departamento</SelectItem>
                                        <SelectItem value="Duplex">Dúplex</SelectItem>
                                        <SelectItem value="Lot">Lote</SelectItem>
                                        <SelectItem value="Office">Oficina</SelectItem>
                                        <SelectItem value="Finca">Finca</SelectItem>
                                        <SelectItem value="Galpon">Galpón</SelectItem>
                                        <SelectItem value="Tinglado">Tinglado</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div>
                                <Label>Estado General (1 al 10)</Label>
                                <Slider name="state" defaultValue={[5]} min={1} max={10} step={1} />
                            </div>
                             <div>
                                <Label>Construcción</Label>
                                <RadioGroup name="construction_type" defaultValue="sismo" className="flex gap-4 pt-2">
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="sismo" id="sismo" /><Label htmlFor="sismo">Sismorresistente</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="adobe" id="adobe" /><Label htmlFor="adobe">Adobe</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="mixta" id="mixta" /><Label htmlFor="mixta">Mixta</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="otro" id="otro-construction" /><Label htmlFor="otro-construction">Otro</Label></div>
                                </RadioGroup>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle>Características Constructivas</CardTitle></Header>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="flooring">Pisos</Label>
                                <Select name="flooring"><SelectTrigger><SelectValue placeholder="Tipo de piso" /></SelectTrigger><SelectContent><SelectItem value="porcelanato">Porcelanato</SelectItem><SelectItem value="ceramico">Cerámico</SelectItem><SelectItem value="mosaico">Mosaico granítico</SelectItem><SelectItem value="calcareo">Calcáreo</SelectItem><SelectItem value="madera">Madera</SelectItem><SelectItem value="flotante">Piso flotante</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                            </div>
                            <div>
                                <Label htmlFor="roof">Techos</Label>
                                <Select name="roof"><SelectTrigger><SelectValue placeholder="Tipo de techo" /></SelectTrigger><SelectContent><SelectItem value="losa">Losa</SelectItem><SelectItem value="machimbre">Machimbre</SelectItem><SelectItem value="caña">Caña y barro</SelectItem><SelectItem value="chapa">Chapa</SelectItem><SelectItem value="teja">Teja</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                            </div>
                             <div>
                                <Label htmlFor="plumbing">Cañerías</Label>
                                 <Select name="plumbing"><SelectTrigger><SelectValue placeholder="Tipo de cañería" /></SelectTrigger><SelectContent><SelectItem value="pvc">PVC</SelectItem><SelectItem value="polipropileno">Polipropileno (termofusión)</SelectItem><SelectItem value="plomo">Plomo</SelectItem><SelectItem value="hierro">Hierro fundido</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                            </div>
                             <div>
                                <Label htmlFor="carpentry">Carpintería</Label>
                                <Select name="carpentry"><SelectTrigger><SelectValue placeholder="Tipo de carpintería" /></SelectTrigger><SelectContent><SelectItem value="aluminio">Aluminio</SelectItem><SelectItem value="madera">Madera</SelectItem><SelectItem value="chapa">Chapa</SelectItem><SelectItem value="pvc">PVC</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                
                 {/* Dimensions and Rooms Section */}
                <Card>
                    <CardHeader><CardTitle>Dimensiones y Ambientes</CardTitle></CardHeader>
                    <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                         <div>
                            <Label htmlFor="area">M² Cubiertos *</Label>
                            <Input id="area" name="area" type="number" required placeholder="Ej: 150" />
                            {(state?.error as any)?.area && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.area[0]}</p>}
                        </div>
                        <div>
                            <Label htmlFor="semi_covered_area">M² Semi-Cubiertos</Label>
                            <Input id="semi_covered_area" name="semi_covered_area" type="number" placeholder="Ej: 40" />
                        </div>
                         <div>
                            <Label htmlFor="land_area">M² Terreno</Label>
                            <Input id="land_area" name="land_area" type="number" placeholder="Ej: 450" />
                        </div>
                         <div>
                            <Label htmlFor="age">Antigüedad (años) *</Label>
                            <Input id="age" name="age" type="number" required defaultValue={0} />
                            {(state?.error as any)?.age && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.age[0]}</p>}
                        </div>
                        <div>
                            <Label htmlFor="bedrooms">Cantidad de Dormitorios</Label>
                            <Input id="bedrooms" name="bedrooms" type="number" defaultValue={0} />
                        </div>
                        <div>
                            <Label htmlFor="bathrooms">Cantidad de Baños</Label>
                            <Input id="bathrooms" name="bathrooms" type="number" defaultValue={1} />
                        </div>
                    </CardContent>
                </Card>

                 {/* Pricing and Final Details */}
                <Card>
                    <CardHeader><CardTitle>Precio y Detalles Finales</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                         <div>
                            <Label htmlFor="price">Precio de Cierre (USD) *</Label>
                            <Input id="price" name="price" type="number" required placeholder="Ej: 85000" />
                            {(state?.error as any)?.price && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.price[0]}</p>}
                        </div>
                        <div>
                            <Label htmlFor="notes">Notas Adicionales</Label>
                            <Textarea id="notes" name="notes" placeholder="Detalles adicionales sobre la propiedad, estado de conservación, etc." />
                        </div>
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <SubmitButton />
                    </CardFooter>
                </Card>

            </div>
        </form>
      </main>
    </div>
  );
}
