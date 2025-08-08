"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
  Building,
  Home,
  LandPlot,
  Filter,
  MapPin,
  List,
  BarChart2,
  X,
  Plus,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import type { Property, PropertyFilters } from "@/types";
import { haversineDistance } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { useToast } from "@/hooks/use-toast";
import { logout } from "../login/actions";
import { addProperty } from "./actions";

import { SidebarProvider, Sidebar, SidebarTrigger, SidebarContent, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";

// import MapComponent from "./map-component"; // We will import this dynamically
import { AddPropertyDialog } from "./add-property-dialog";
import { AIExplanationDialog } from "./ai-explanation-dialog";
import { Logo } from "@/components/icons";

const propertyIcons = {
  House: Home,
  Apartment: Building,
  Lot: LandPlot,
};

export function DashboardClient({ initialProperties }: { initialProperties: Property[] }) {
  const isMobile = useIsMobile();
  const { toast } = useToast();
  const [properties, setProperties] = React.useState<Property[]>(initialProperties);
  const [filters, setFilters] = React.useState<PropertyFilters>({ type: "All", radius: 5000, center: null });
  const [selectedPropertyId, setSelectedPropertyId] = React.useState<string | null>(null);
  const [newPropertyLocation, setNewPropertyLocation] = React.useState<{ lat: number; lng: number } | null>(null);
  const [isAddPropertyDialogOpen, setIsAddPropertyDialogOpen] = React.useState(false);
  
  const MapComponent = React.useMemo(() => dynamic(() => import('./map-component'), {
    loading: () => <Skeleton className="h-full w-full" />,
    ssr: false
  }), []);

  const filteredProperties = React.useMemo(() => {
    return properties.filter((p) => {
      const typeMatch = filters.type === "All" || p.type === filters.type;
      const radiusMatch = filters.center ? haversineDistance(filters.center, p.location) <= filters.radius : true;
      return typeMatch && radiusMatch;
    });
  }, [properties, filters]);

  const stats = React.useMemo(() => {
    if (filteredProperties.length === 0) {
      return { avg: 0, min: 0, max: 0 };
    }
    const pricesPerSqm = filteredProperties
      .filter(p => p.area > 0)
      .map(p => p.price / p.area);
    
    if(pricesPerSqm.length === 0) {
      return { avg: 0, min: 0, max: 0 };
    }

    const avg = pricesPerSqm.reduce((a, b) => a + b, 0) / pricesPerSqm.length;
    const min = Math.min(...pricesPerSqm);
    const max = Math.max(...pricesPerSqm);
    return { avg, min, max };
  }, [filteredProperties]);

  const handleSetFilterCenter = (center: { lat: number; lng: number }) => {
    setFilters(prev => ({ ...prev, center }));
    toast({ title: "Filter center updated", description: "Radius filter is now active from the selected point." });
  };
  
  const handleAddProperty = async (data: any) => {
    const result = await addProperty(data);
    if(result.success && result.property){
      setProperties(prev => [...prev, result.property!]);
      toast({ title: "Property Added", description: "The new property has been added to the map." });
      return true;
    } else {
      console.error("Failed to add property", result.error);
      toast({ variant: "destructive", title: "Error", description: "Failed to add property. Please check the details." });
      return false;
    }
  };

  React.useEffect(() => {
    if (newPropertyLocation) {
      setIsAddPropertyDialogOpen(true);
    }
  }, [newPropertyLocation]);

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="icon" className="border-r">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="w-8 h-8 text-primary" />
            <span className="text-lg font-semibold group-data-[collapsible=icon]:hidden">Tasador</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem className="p-2">
                <div className="space-y-4 group-data-[collapsible=icon]:hidden">
                  <div>
                    <Label htmlFor="property-type" className="text-sm font-medium">Property Type</Label>
                    <Select value={filters.type} onValueChange={(value) => setFilters(f => ({ ...f, type: value as PropertyFilters['type'] }))}>
                      <SelectTrigger id="property-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="House">House</SelectItem>
                        <SelectItem value="Apartment">Apartment</SelectItem>
                        <SelectItem value="Lot">Lot</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                     <Label htmlFor="radius-filter" className="text-sm font-medium">Filter Radius: {filters.radius}m</Label>
                    <Slider
                      id="radius-filter"
                      min={100}
                      max={10000}
                      step={100}
                      value={[filters.radius]}
                      onValueChange={([value]) => setFilters(f => ({ ...f, radius: value }))}
                    />
                     <p className="text-xs text-muted-foreground mt-1">Set center by right-clicking on the map.</p>
                  </div>
                </div>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Filter className="w-5 h-5 mx-auto group-data-[collapsible=icon]:block hidden"/>
                    </TooltipTrigger>
                    <TooltipContent side="right">Filters</TooltipContent>
                </Tooltip>
            </SidebarMenuItem>
            
            <SidebarMenuItem className="p-2">
                <div className="space-y-2 group-data-[collapsible=icon]:hidden">
                    <Label className="text-sm font-medium">Stats (USD/m²)</Label>
                    <div className="flex justify-between text-sm"><span>Avg:</span> <span>${stats.avg.toFixed(2)}</span></div>
                    <div className="flex justify-between text-sm"><span>Min:</span> <span>${stats.min.toFixed(2)}</span></div>
                    <div className="flex justify-between text-sm"><span>Max:</span> <span>${stats.max.toFixed(2)}</span></div>
                    <AIExplanationDialog filters={filters} />
                </div>
                <Tooltip>
                    <TooltipTrigger asChild>
                       <BarChart2 className="w-5 h-5 mx-auto group-data-[collapsible=icon]:block hidden"/>
                    </TooltipTrigger>
                    <TooltipContent side="right">Statistics</TooltipContent>
                </Tooltip>
            </SidebarMenuItem>

            <Separator className="my-2" />
            
            <div className="px-2 pb-2 group-data-[collapsible=icon]:hidden">
                <Label className="text-sm font-medium">Properties ({filteredProperties.length})</Label>
            </div>
            <ScrollArea className="h-[calc(100vh-320px)] group-data-[collapsible=icon]:hidden">
              <div className="px-2 space-y-2">
                {filteredProperties.map(p => {
                    const Icon = propertyIcons[p.type];
                    return (
                        <Card key={p.id} className={cn("cursor-pointer hover:shadow-md transition-shadow", selectedPropertyId === p.id && "ring-2 ring-primary")} onClick={() => setSelectedPropertyId(p.id)}>
                            <CardContent className="p-3 flex items-center gap-3">
                                <Icon className="w-6 h-6 text-primary" />
                                <div>
                                    <p className="font-semibold">{p.type}</p>
                                    <p className="text-sm text-muted-foreground">${p.price.toLocaleString()} - {p.area}m²</p>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
                </div>
            </ScrollArea>
             <Tooltip>
                <TooltipTrigger asChild>
                    <List className="w-5 h-5 mx-auto group-data-[collapsible=icon]:block hidden"/>
                </TooltipTrigger>
                <TooltipContent side="right">Properties</TooltipContent>
            </Tooltip>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        <div className="relative h-full w-full">
            <div className="absolute top-4 left-4 z-10">
                <SidebarTrigger />
            </div>
            <div className="absolute top-4 right-4 z-10">
                <form action={logout}>
                    <Button type="submit" variant="destructive" size="sm">
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                    </Button>
                </form>
            </div>
          <MapComponent
            properties={filteredProperties}
            filters={filters}
            selectedPropertyId={selectedPropertyId}
            onSelectProperty={setSelectedPropertyId}
            onSetFilterCenter={handleSetFilterCenter}
            onSetNewPropertyLocation={setNewPropertyLocation}
          />
          <div className="absolute bottom-6 right-6 z-10">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                      size="lg"
                      className="rounded-full w-16 h-16 bg-accent hover:bg-accent/80 text-accent-foreground shadow-lg"
                      onClick={() => toast({title: "Add New Property", description: "Click a location on the map to place the pin."})}
                    >
                      <Plus className="h-8 w-8" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Add Property</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </SidebarInset>

      <AddPropertyDialog
        isOpen={isAddPropertyDialogOpen}
        onOpenChange={setIsAddPropertyDialogOpen}
        location={newPropertyLocation}
        onAddProperty={handleAddProperty}
        onClose={() => setNewPropertyLocation(null)}
      />
    </SidebarProvider>
  );
}
