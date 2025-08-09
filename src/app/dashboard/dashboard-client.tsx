"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Plus, LogOut, Mail, MapPin, Phone, MessageSquare, Facebook, Instagram } from "lucide-react";
import Link from 'next/link';

import type { Property } from "@/types";
import { logout } from "../login/actions";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/icons";

const MapComponent = dynamic(() => import("./map-component"), {
  ssr: false,
  loading: () => <Skeleton className="h-[70vh] w-full rounded-lg" />,
});

export function DashboardClient({ initialProperties }: { initialProperties: Property[] }) {
  const [properties, setProperties] = React.useState<Property[]>(initialProperties);
  const [selectedPropertyId, setSelectedPropertyId] = React.useState<string | null>(null);

  const handleSetNewPropertyLocation = () => {
    // This functionality is disabled as per user request.
    // The "Add property" button will navigate to a new page.
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-primary text-primary-foreground px-4 md:px-6 shrink-0">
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
        <main className="flex-1 p-4 md:p-6">
          <div className="h-[70vh] w-full rounded-lg shadow-lg overflow-hidden">
            <MapComponent
              properties={properties}
              selectedPropertyId={selectedPropertyId}
              onSelectProperty={setSelectedPropertyId}
              onSetNewPropertyLocation={handleSetNewPropertyLocation}
            />
          </div>
        </main>
        <footer className="mt-auto bg-muted/80 text-muted-foreground p-6 md:px-8">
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
