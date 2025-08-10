
"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Plus, LogOut, Mail, MapPin, Phone, MessageSquare, Facebook, Instagram, Building, Home, LandPlot, Building2, Briefcase, Tractor, Warehouse, Tent } from "lucide-react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";

import type { Property } from "@/types";
import { logout } from "../login/actions";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";

const MapComponent = dynamic(() => import("./map-component"), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />,
});

const propertyTypeIcons: { [key in Property['type']]: React.ReactElement } = {
  House: <Home className="h-4 w-4" />,
  Apartment: <Building className="h-4 w-4" />,
  Lot: <LandPlot className="h-4 w-4" />,
  Duplex: <Building2 className="h-4 w-4" />,
  Office: <Briefcase className="h-4 w-4" />,
  Finca: <Tractor className="h-4 w-4" />,
  Galpon: <Warehouse className="h-4 w-4" />,
  Tinglado: <Tent className="h-4 w-4" />,
};

const propertyTypeTranslations: { [key in Property['type'] | 'All']: string } = {
    All: 'Todas las propiedades',
    House: 'Casa',
    Apartment: 'Departamento',
    Lot: 'Lote',
    Duplex: 'Dúplex',
    Office: 'Oficina',
    Finca: 'Finca',
    Galpon: 'Galpón',
    Tinglado: 'Tinglado',
};


export function DashboardClient({ initialProperties }: { initialProperties: Property[] }) {
  const [properties, setProperties] = React.useState<Property[]>(initialProperties);
  const [selectedPropertyId, setSelectedPropertyId] = React.useState<string | null>(null);
  const [filterType, setFilterType] = React.useState<Property['type'] | 'All'>('All');

  const filteredProperties = React.useMemo(() => {
    if (filterType === 'All') {
      return properties;
    }
    return properties.filter(p => p.type === filterType);
  }, [properties, filterType]);

  const propertyCounts = React.useMemo(() => {
    return properties.reduce((acc, property) => {
      acc[property.type] = (acc[property.type] || 0) + 1;
      return acc;
    }, {} as Record<Property['type'], number>);
  }, [properties]);
  
  const sortedPropertyCounts = Object.entries(propertyCounts).sort((a, b) => b[1] - a[1]);


  return (
    <div className="grid min-h-screen w-full grid-rows-[auto_1fr_auto] bg-background text-foreground">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-primary px-4 text-primary-foreground md:px-6 shrink-0">
            <div className="flex items-center gap-3">
                <div className="bg-white p-1 rounded-sm">
                    <Logo className="h-8 w-8 text-primary" />
                </div>
                <div className="flex flex-col">
                    <h1 className="text-lg font-semibold md:text-xl">Tasador CPCISJ</h1>
                    <p className="text-xs md:text-sm text-primary-foreground/80">Plataforma de valuación para San Juan</p>
                </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
                <Link href="/dashboard/add-property" passHref>
                  <Button size="sm" variant="secondary">
                      <Plus className="mr-2 h-4 w-4" />
                      <span className="hidden md:inline">Agregar Propiedad</span>
                      <span className="inline md:hidden">Agregar</span>
                  </Button>
                </Link>
                <form action={logout}>
                    <Button type="submit" variant="secondary" size="icon" className="h-9 w-9">
                        <LogOut className="h-4 w-4" />
                        <span className="sr-only">Salir</span>
                    </Button>
                </form>
            </div>
        </header>

        <main className="grid flex-1 grid-cols-1 md:grid-cols-[380px_1fr] lg:grid-cols-[420px_1fr] overflow-hidden">
            {/* --- Sidebar --- */}
            <div className="flex flex-col gap-4 border-r bg-muted/40 p-4 overflow-y-auto">
                 <Alert className="border-primary/50 bg-primary/10">
                    <AlertTitle className="font-semibold text-primary">¡Bienvenidos, colegas!</AlertTitle>
                    <AlertDescription className="text-foreground/80">
                         Esta plataforma es una herramienta colaborativa para todos. Su valor crece con cada propiedad que sumamos. Al aportar nuestros datos de cierre, creamos una base sólida y unificada que nos permitirá realizar tasaciones más precisas, defender nuestros honorarios y diferenciarnos con profesionalismo.
                    </AlertDescription>
                </Alert>
                
                <Card>
                    <CardHeader>
                         <CardTitle>Filtros de Búsqueda</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Label>Tipo de Propiedad</Label>
                        <Select value={filterType} onValueChange={(value) => setFilterType(value as any)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Filtrar por tipo..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">{propertyTypeTranslations['All']}</SelectItem>
                                <Separator />
                                {Object.keys(propertyTypeIcons).map(type => (
                                    <SelectItem key={type} value={type}>{propertyTypeTranslations[type as Property['type']]}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle>Estadísticas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{properties.length}</div>
                        <p className="text-xs text-muted-foreground">Propiedades cargadas en total</p>
                         <Separator className="my-4" />
                         <div className="grid gap-2 text-sm">
                            <AnimatePresence>
                             {sortedPropertyCounts.map(([type, count]) => (
                                <motion.div 
                                    key={type}
                                    layout
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        {React.cloneElement(propertyTypeIcons[type as Property['type']], { className: "h-4 w-4"})}
                                        <span>{propertyTypeTranslations[type as Property['type']]}</span>
                                    </div>
                                    <span className="font-semibold">{count}</span>
                                </motion.div>
                             ))}
                             </AnimatePresence>
                         </div>
                    </CardContent>
                </Card>
            </div>

            {/* --- Map --- */}
            <div className="relative h-full w-full bg-background overflow-hidden p-4">
                <MapComponent
                    properties={filteredProperties}
                    selectedPropertyId={selectedPropertyId}
                    onSelectProperty={setSelectedPropertyId}
                />
            </div>
        </main>
       
        <footer className="bg-muted/80 text-muted-foreground p-6 md:px-8 z-10 border-t">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0" />
                    <span>corredoresinmobiliariossj@yahoo.com.ar</span>
                </div>
                <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 shrink-0" />
                    <span>Santa Fe Oeste 462, San Juan</span>
                </div>
                <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0" />
                    <span>264-5070227</span>
                </div>
                <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 shrink-0" />
                    <span>+5492645070227</span>
                </div>
                <div className="flex items-center gap-3">
                    <Facebook className="h-5 w-5 shrink-0" />
                    <span>/corredoresinmobiliariossj</span>
                </div>
                 <div className="flex items-center gap-3">
                    <Instagram className="h-5 w-5 shrink-0" />
                    <span>cpcorredoresinmobiliarios.sj</span>
                </div>
            </div>
        </footer>
    </div>
  );
}
