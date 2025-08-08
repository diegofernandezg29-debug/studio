"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Plus, LogOut } from "lucide-react";
import Link from 'next/link';

import type { Property } from "@/types";
import { logout } from "../login/actions";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/icons";

const MapComponent = dynamic(() => import("./map-component"), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />,
});

export function DashboardClient({ initialProperties }: { initialProperties: Property[] }) {
  const [properties, setProperties] = React.useState<Property[]>(initialProperties);
  const [selectedPropertyId, setSelectedPropertyId] = React.useState<string | null>(null);

  const handleSetNewPropertyLocation = () => {
    // This functionality is disabled as per user request.
    // The "Add property" button will navigate to a new page.
  };

  return (
    <div className="flex h-screen w-full bg-muted/40">
      <div className="flex flex-col w-full">
        <header className="flex h-16 items-center justify-between border-b bg-background px-6 shrink-0">
            <div className="flex items-center gap-3">
                <Logo className="h-8 w-8 text-primary" />
                <div className="flex flex-col">
                    <h1 className="text-lg font-semibold">Tasador Inmobiliario CPCISJ</h1>
                    <p className="text-sm text-muted-foreground">Plataforma de valuación para San Juan</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <Link href="/dashboard/add-property" passHref>
                  <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Agregar Propiedad
                  </Button>
                </Link>
                <form action={logout}>
                    <Button type="submit" variant="outline" size="sm">
                        <LogOut className="h-4 w-4 mr-2" />
                        Salir
                    </Button>
                </form>
            </div>
        </header>
        <main className="flex-1 p-6">
          <div className="h-full w-full rounded-lg shadow-lg">
            <MapComponent
              properties={properties}
              selectedPropertyId={selectedPropertyId}
              onSelectProperty={setSelectedPropertyId}
              onSetNewPropertyLocation={handleSetNewPropertyLocation}
            />
          </div>
        </main>
      </div>
    </div>
  );
}