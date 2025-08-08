"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const formSchema = z.object({
  type: z.enum(["House", "Apartment", "Lot"]),
  area: z.coerce.number().positive("Area must be positive"),
  age: z.coerce.number().min(0, "Age cannot be negative"),
  price: z.coerce.number().positive("Price must be positive"),
});

type AddPropertyForm = z.infer<typeof formSchema>;

export function AddPropertyDialog({
  isOpen,
  onOpenChange,
  location,
  onAddProperty,
  onClose,
}: {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  location: { lat: number; lng: number } | null;
  onAddProperty: (data: any) => Promise<boolean>;
  onClose: () => void;
}) {
  const { register, handleSubmit, control, formState: { errors, isSubmitting }, reset } = useForm<AddPropertyForm>({
    resolver: zodResolver(formSchema),
  });

  const handleFormSubmit = async (data: AddPropertyForm) => {
    if (!location) return;
    const success = await onAddProperty({ ...data, location });
    if(success) {
      handleClose();
    }
  };

  const handleClose = () => {
    reset();
    onOpenChange(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent onInteractOutside={(e) => e.preventDefault()} onEscapeKeyDown={handleClose} className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Property</DialogTitle>
          <DialogDescription>
            Fill in the details for the new property. The location is set from your map click.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="grid gap-4 py-4">
            <div>
              <Label htmlFor="type">Property Type</Label>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="House">House</SelectItem>
                      <SelectItem value="Apartment">Apartment</SelectItem>
                      <SelectItem value="Lot">Lot</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
            </div>
            <div>
              <Label htmlFor="area">Area (m²)</Label>
              <Input id="area" type="number" {...register("area")} />
              {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area.message}</p>}
            </div>
            <div>
              <Label htmlFor="age">Age (years)</Label>
              <Input id="age" type="number" {...register("age")} />
              {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
            </div>
            <div>
              <Label htmlFor="price">Price (USD)</Label>
              <Input id="price" type="number" {...register("price")} />
              {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting} className="bg-accent hover:bg-accent/90 text-accent-foreground">
              {isSubmitting ? "Adding..." : "Add Property"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
