"use client";

import * as React from "react";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import type { PropertyFilters } from "@/types";
import { explainAveragePriceAlgorithm } from "./actions";

export function AIExplanationDialog({ filters }: { filters: PropertyFilters }) {
  const [explanation, setExplanation] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);

  const fetchExplanation = async () => {
    setIsLoading(true);
    setError("");
    setExplanation("");
    const result = await explainAveragePriceAlgorithm(filters.radius, filters.type);
    if (result.success && result.explanation) {
      setExplanation(result.explanation);
    } else {
      setError(result.error || "An unknown error occurred.");
    }
    setIsLoading(false);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if(open) {
        fetchExplanation();
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full">
          <Wand2 className="mr-2 h-4 w-4" />
          Explain Calculation
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Algorithm Explanation</DialogTitle>
          <DialogDescription>
            Powered by AI, here's a detailed breakdown of how the average price is calculated based on your current filters.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-96 w-full rounded-md border p-4">
          {isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/6" />
              <Skeleton className="h-4 w-full" />
            </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {explanation && <div className="prose prose-sm dark:prose-invert" dangerouslySetInnerHTML={{ __html: explanation.replace(/\n/g, '<br />') }} />}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
