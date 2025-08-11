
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
import { getInmobiliarias } from "../inmobiliarias/data";
import { InmobiliariaCombobox } from "./inmobiliaria-combobox";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import type { Inmobiliaria } from "@/types";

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
    const [initialInmobiliarias, setInitialInmobiliarias] = React.useState<Inmobiliaria[]>([]);
    const [location, setLocation] = React.useState({ lat: -31.5375, lng: -68.5244 });
    const [propertyType, setPropertyType] = React.useState('');
    const [inmobiliariaId, setInmobiliariaId] = React.useState('');

    React.useEffect(() => {
        async function loadInmobiliarias() {
            const data = await getInmobiliarias();
            setInitialInmobiliarias(data);
        }
        loadInmobiliarias();
    }, []);


    const [services, setServices] = React.useState({
        agua: false,
        electricidad: false,
        gas: false,
        cloacas: false,
        internet: false,
    });

    const [showOther, setShowOther] = React.useState<Record<string, boolean>>({});
    
    const [hasGarage, setHasGarage] = React.useState(false);

    const handleSelectChange = (name: string, value: string) => {
        setShowOther(prev => ({ ...prev, [name]: value === 'otro' }));
        if (name === 'type') {
            setPropertyType(value);
        }
    };
    
    const handleServiceChange = (service: keyof typeof services) => {
        setServices(prev => ({ ...prev, [service]: !prev[service] }));
    };

    const isLot = propertyType === 'Lot';
    const isApartment = propertyType === 'Apartment';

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

                {/* Inmobiliaria Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>Inmobiliaria Responsable *</CardTitle>
                        <CardDescription>Seleccione la inmobiliaria que carga la propiedad o cree una nueva si no está en la lista.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <InmobiliariaCombobox 
                            initialInmobiliarias={initialInmobiliarias} 
                            value={inmobiliariaId} 
                            onChange={setInmobiliariaId}
                        />
                        <input type="hidden" name="inmobiliariaId" value={inmobiliariaId} />
                         {(state?.error as any)?.inmobiliariaId && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.inmobiliariaId[0]}</p>}
                    </CardContent>
                </Card>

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
                        <CardContent className="space-y-6">
                            <div>
                                <Label htmlFor="type">Tipo de Propiedad *</Label>
                                <Select name="type" required onValueChange={(value) => handleSelectChange('type', value)}>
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
                            {!isLot && (
                            <>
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
                                </RadioGroup>
                            </div>
                            </>
                            )}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle>Servicios y Cochera</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <Label>Servicios Disponibles</Label>
                                <div className="grid grid-cols-2 gap-4 pt-2">
                                    {Object.entries({
                                        agua: "Agua",
                                        electricidad: "Electricidad",
                                        gas: "Gas",
                                        cloacas: "Cloacas",
                                        internet: "Internet",
                                    }).map(([key, label]) => (
                                        <div key={key} className="flex items-center space-x-2">
                                            <Checkbox id={key} name={`service_${key}`} checked={services[key as keyof typeof services]} onCheckedChange={() => handleServiceChange(key as keyof typeof services)} />
                                            <Label htmlFor={key} className="capitalize font-normal">{label}</Label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                             {!isLot && (
                                <div>
                                    <Label>Cochera</Label>
                                    <div className="flex items-center space-x-4 pt-2">
                                        <div className="flex items-center space-x-2">
                                            <Switch id="garage-switch" checked={hasGarage} onCheckedChange={setHasGarage} />
                                            <Label htmlFor="garage-switch">{hasGarage ? 'Sí, tiene' : 'No, tiene'}</Label>
                                        </div>
                                        {hasGarage && (
                                            <div className="flex-1">
                                                <Label htmlFor="garage-cars">Cantidad de Autos</Label>
                                                <Input id="garage-cars" name="garage_cars" type="number" defaultValue={1} min={1} className="mt-1"/>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
                
                {!isLot && (
                <Card>
                    <CardHeader><CardTitle>Características Constructivas</CardTitle></CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                        <div>
                            <Label htmlFor="flooring">Pisos</Label>
                            <Select name="flooring" onValueChange={(value) => handleSelectChange('flooring', value)}><SelectTrigger><SelectValue placeholder="Tipo de piso" /></SelectTrigger><SelectContent><SelectItem value="porcelanato">Porcelanato</SelectItem><SelectItem value="ceramico">Cerámico</SelectItem><SelectItem value="mosaico">Mosaico granítico</SelectItem><SelectItem value="calcareo">Calcáreo</SelectItem><SelectItem value="madera">Madera</SelectItem><SelectItem value="flotante">Piso flotante</SelectItem><SelectItem value="cemento">Cemento alisado</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                            {showOther.flooring && <Input name="other_flooring" placeholder="Especificar otro piso" className="mt-2" />}
                        </div>
                        <div>
                            <Label htmlFor="roof">Techos</Label>
                            <Select name="roof" onValueChange={(value) => handleSelectChange('roof', value)}><SelectTrigger><SelectValue placeholder="Tipo de techo" /></SelectTrigger><SelectContent><SelectItem value="losa">Losa</SelectItem><SelectItem value="machimbre">Machimbre</SelectItem><SelectItem value="caña">Caña y barro</SelectItem><SelectItem value="chapa">Chapa (con cielorraso)</SelectItem><SelectItem value="teja">Teja</SelectItem><SelectItem value="vigueta">Viguetas</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                             {showOther.roof && <Input name="other_roof" placeholder="Especificar otro techo" className="mt-2" />}
                        </div>
                        
                        {services.agua && (
                            <div>
                                <Label htmlFor="plumbing_water">Cañerías de Agua</Label>
                                <Select name="plumbing_water" onValueChange={(value) => handleSelectChange('plumbing_water', value)}><SelectTrigger><SelectValue placeholder="Tipo de cañería de agua" /></SelectTrigger><SelectContent><SelectItem value="termofusion">Polipropileno (Termofusión)</SelectItem><SelectItem value="pvc">PVC</SelectItem><SelectItem value="plomo">Plomo</SelectItem><SelectItem value="hierro">Hierro galvanizado</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                                {showOther.plumbing_water && <Input name="other_plumbing_water" placeholder="Especificar otra cañería" className="mt-2" />}
                            </div>
                        )}
                         {services.gas && (
                            <div>
                                <Label htmlFor="plumbing_gas">Cañerías de Gas</Label>
                                <Select name="plumbing_gas" onValueChange={(value) => handleSelectChange('plumbing_gas', value)}><SelectTrigger><SelectValue placeholder="Tipo de cañería de gas" /></SelectTrigger><SelectContent><SelectItem value="epoxi">Acero con revestimiento epoxi</SelectItem><SelectItem value="termofusion">Termofusión</SelectItem><SelectItem value="cobre">Cobre</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                                {showOther.plumbing_gas && <Input name="other_plumbing_gas" placeholder="Especificar otra cañería" className="mt-2" />}
                            </div>
                        )}
                         {services.cloacas && (
                             <div>
                                <Label htmlFor="plumbing_sewer">Cañerías de Cloaca</Label>
                                <Select name="plumbing_sewer" onValueChange={(value) => handleSelectChange('plumbing_sewer', value)}><SelectTrigger><SelectValue placeholder="Tipo de cañería cloacal" /></SelectTrigger><SelectContent><SelectItem value="pvc">PVC</SelectItem><SelectItem value="hierro">Hierro fundido</SelectItem><SelectItem value="concreto">Hormigón</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                                {showOther.plumbing_sewer && <Input name="other_plumbing_sewer" placeholder="Especificar otra cañería" className="mt-2" />}
                            </div>
                        )}
                         {services.electricidad && (
                            <div>
                                <Label htmlFor="plumbing_electrical">Cableado Eléctrico</Label>
                                <Select name="plumbing_electrical" onValueChange={(value) => handleSelectChange('plumbing_electrical', value)}><SelectTrigger><SelectValue placeholder="Tipo de cableado" /></SelectTrigger><SelectContent><SelectItem value="tela">Tela</SelectItem><SelectItem value="pvc">PVC</SelectItem><SelectItem value="libre_halogeno">Libre de halógeno</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                                {showOther.plumbing_electrical && <Input name="other_plumbing_electrical" placeholder="Especificar otro cableado" className="mt-2" />}
                            </div>
                        )}
                        <div>
                            <Label htmlFor="carpentry">Carpintería</Label>
                            <Select name="carpentry" onValueChange={(value) => handleSelectChange('carpentry', value)}><SelectTrigger><SelectValue placeholder="Tipo de carpintería" /></SelectTrigger><SelectContent><SelectItem value="aluminio">Aluminio</SelectItem><SelectItem value="madera">Madera</SelectItem><SelectItem value="chapa">Chapa</SelectItem><SelectItem value="pvc">PVC</SelectItem><SelectItem value="hierro">Hierro</SelectItem><SelectItem value="otro">Otro</SelectItem></SelectContent></Select>
                            {showOther.carpentry && <Input name="other_carpentry" placeholder="Especificar otra carpintería" className="mt-2" />}
                        </div>
                    </CardContent>
                </Card>
                )}
                
                 {/* Dimensions and Rooms Section */}
                <Card>
                    <CardHeader><CardTitle>Dimensiones y Ambientes</CardTitle></CardHeader>
                    <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {!isLot && (
                            <>
                            <div>
                                <Label htmlFor="area">M² Cubiertos *</Label>
                                <Input id="area" name="area" type="number" required placeholder="Ej: 150" />
                                {(state?.error as any)?.area && <p className="text-destructive text-xs mt-1">{(state?.error as any)?.area[0]}</p>}
                            </div>
                            <div>
                                <Label htmlFor="semi_covered_area">M² Semi-Cubiertos</Label>
                                <Input id="semi_covered_area" name="semi_covered_area" type="number" placeholder="Ej: 40" />
                            </div>
                            </>
                        )}
                         
                         { !isApartment && (
                            <div>
                                <Label htmlFor="land_area">M² Terreno</Label>
                                <Input id="land_area" name="land_area" type="number" placeholder="Ej: 450" />
                            </div>
                         )}

                         {!isLot && (
                            <>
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
                            </>
                         )}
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
