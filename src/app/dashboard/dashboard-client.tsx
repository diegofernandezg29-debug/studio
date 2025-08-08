"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Plus, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import type { Property } from "@/types";
import { addProperty } from "./actions";
import { logout } from "../login/actions";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AddPropertyDialog } from "./add-property-dialog";
import { Logo } from "@/components/icons";

const MapComponent = dynamic(() => import("./map-component"), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />,
});

export function DashboardClient({ initialProperties }: { initialProperties: Property[] }) {
  const { toast } = useToast();
  const [properties, setProperties] = React.useState<Property[]>(initialProperties);
  const [selectedPropertyId, setSelectedPropertyId] = React.useState<string | null>(null);
  const [newPropertyLocation, setNewPropertyLocation] = React.useState<{ lat: number; lng: number } | null>(null);
  const [isAddPropertyDialogOpen, setIsAddPropertyDialogOpen] = React.useState(false);

  const handleAddPropertyClick = () => {
    toast({
        title: "Seleccionar ubicación",
        description: "Haz click en el mapa para ubicar la nueva propiedad.",
    });
  }
  
  const handleAddProperty = async (data: any) => {
    const result = await addProperty(data);
    if (result.success && result.property) {
      setProperties(prev => [...prev, result.property!]);
      toast({ title: "Propiedad Agregada", description: "La nueva propiedad ha sido agregada al mapa." });
      return true;
    } else {
      console.error("Failed to add property", result.error);
      toast({ variant: "destructive", title: "Error", description: "No se pudo agregar la propiedad. Revisa los datos." });
      return false;
    }
  };

  React.useEffect(() => {
    if (newPropertyLocation) {
      setIsAddPropertyDialogOpen(true);
    }
  }, [newPropertyLocation]);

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
                <Button onClick={handleAddPropertyClick}>
                    <Plus className="mr-2 h-4 w-4" />
                    Agregar Propiedad
                </Button>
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
              onSetNewPropertyLocation={setNewPropertyLocation}
            />
          </div>
        </main>
      </div>
       <AddPropertyDialog
        isOpen={isAddPropertyDialogOpen}
        onOpenChange={setIsAddPropertyDialogOpen}
        location={newPropertyLocation}
        onAddProperty={handleAddProperty}
        onClose={() => setNewPropertyLocation(null)}
      />
    </div>
  );
}