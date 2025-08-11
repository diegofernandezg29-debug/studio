
"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Plus, Building, Home, LandPlot, Building2, Briefcase, Tractor, Warehouse, Tent, Mail, MapPin, Phone, MessageSquare, Facebook, Instagram, Award, History } from "lucide-react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';


import type { Property, Inmobiliaria } from "@/types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/icons";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";


const MapComponent = dynamic(() => import("./map-component"), {
  ssr: false,
  loading: () => <Skeleton className="h-[600px] w-full rounded-lg" />,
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

const propertyTypeTranslations: { [key in Property['type']]: string } = {
    House: 'Casa',
    Apartment: 'Departamento',
    Lot: 'Lote',
    Duplex: 'Dúplex',
    Office: 'Oficina',
    Finca: 'Finca',
    Galpon: 'Galpón',
    Tinglado: 'Tinglado',
};


export function DashboardClient({ 
    initialProperties, 
    initialInmobiliarias 
}: { 
    initialProperties: Property[], 
    initialInmobiliarias: Inmobiliaria[] 
}) {
  const [properties, setProperties] = React.useState<Property[]>(initialProperties);
  const [inmobiliarias, setInmobiliarias] = React.useState<Inmobiliaria[]>(initialInmobiliarias);
  const [selectedPropertyId, setSelectedPropertyId] = React.useState<string | null>(null);

  const inmobiliariaMap = React.useMemo(() => {
    return inmobiliarias.reduce((acc, item) => {
        acc[item.id] = item;
        return acc;
    }, {} as Record<string, Inmobiliaria>);
  }, [inmobiliarias]);

  const propertyCounts = React.useMemo(() => {
    return properties.reduce((acc, property) => {
      acc[property.type] = (acc[property.type] || 0) + 1;
      return acc;
    }, {} as Record<Property['type'], number>);
  }, [properties]);
  
  const sortedPropertyCounts = Object.entries(propertyCounts).sort((a, b) => b[1] - a[1]);

  const topContributors = React.useMemo(() => {
      const contributions = properties.reduce((acc, property) => {
          acc[property.inmobiliariaId] = (acc[property.inmobiliariaId] || 0) + 1;
          return acc;
      }, {} as Record<string, number>);

      return Object.entries(contributions)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 15)
        .map(([id, count]) => ({
            inmobiliaria: inmobiliariaMap[id],
            count
        }));
  }, [properties, inmobiliariaMap]);
  
  const recentActivity = React.useMemo(() => {
      return properties.slice(0, 5);
  }, [properties]);


  return (
    <div className="relative z-0 flex min-h-screen w-full flex-col bg-muted/40 text-foreground">
        <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-primary px-4 text-primary-foreground md:px-6 shrink-0">
            <div className="flex items-center gap-3">
                <div className="bg-white p-1 rounded-sm flex items-center justify-center">
                    <Logo className="h-8 w-8" />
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
            </div>
        </header>

        <main className="flex-1 p-4 md:p-8">
            <div className="mx-auto grid w-full max-w-7xl gap-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Alert className="border-primary/50 bg-primary/10 lg:col-span-2">
                        <AlertTitle className="font-semibold text-primary">¡Bienvenidos, colegas!</AlertTitle>
                        <AlertDescription className="text-foreground/80">
                            Esta plataforma es una herramienta colaborativa para todos. Su valor crece con cada propiedad que sumamos. Al aportar nuestros datos de cierre, creamos una base sólida y unificada que nos permitirá realizar tasaciones más precisas, defender nuestros honorarios y diferenciarnos con profesionalismo.
                        </AlertDescription>
                    </Alert>
                    
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle>Estadísticas Generales</CardTitle>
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
                
                <div className="h-[600px] w-full rounded-lg shadow-lg overflow-hidden border">
                    <MapComponent
                        properties={properties}
                        selectedPropertyId={selectedPropertyId}
                        onSelectProperty={setSelectedPropertyId}
                    />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-base font-medium">Actividad Reciente</CardTitle>
                            <History className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {recentActivity.map(prop => (
                                <div key={prop.id} className="flex items-center">
                                    <div className="p-2 bg-primary/10 rounded-full mr-3">
                                    {React.cloneElement(propertyTypeIcons[prop.type], { className: "h-5 w-5 text-primary"})}
                                    </div>
                                    <div className="text-sm">
                                        <p><span className="font-semibold">{inmobiliariaMap[prop.inmobiliariaId]?.nombre || 'Inmobiliaria'}</span> cargó un/a {propertyTypeTranslations[prop.type].toLowerCase()}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatDistanceToNow(new Date(prop.createdAt), { addSuffix: true, locale: es })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-base font-medium">Top 15 Colaboradores</CardTitle>
                            <Award className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[200px]">
                                <ol className="space-y-2 list-decimal list-inside">
                                    {topContributors.map(({ inmobiliaria, count }, index) => (
                                        <li key={inmobiliaria?.id || index} className="text-sm">
                                            <span className="font-medium">{inmobiliaria?.nombre || 'Inmobiliaria Desconocida'}</span>
                                            <span className="text-muted-foreground"> ({count} {count > 1 ? 'propiedades' : 'propiedad'})</span>
                                        </li>
                                    ))}
                                </ol>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </div>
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
