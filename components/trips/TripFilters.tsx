"use client";

import { TripType, Region } from "@/types";
import { tripTypes } from "@/lib/data/constants";
import { regions } from "@/lib/data/regions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TripFiltersProps {
  selectedType: TripType | "all";
  selectedRegion: Region | "all";
  onTypeChange: (type: TripType | "all") => void;
  onRegionChange: (region: Region | "all") => void;
  showTypeFilter?: boolean;
}

export default function TripFilters({
  selectedType,
  selectedRegion,
  onTypeChange,
  onRegionChange,
  showTypeFilter = true,
}: TripFiltersProps) {
  return (
    <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
      {/* Type Filter - Only show if showTypeFilter is true */}
      {showTypeFilter && (
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">
            Type Reis
          </h3>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            <Button
              variant={selectedType === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => onTypeChange("all")}
            >
              Alle Reizen
            </Button>
            {tripTypes.map((type) => (
              <Button
                key={type.id}
                variant={selectedType === type.id ? "default" : "outline"}
                size="sm"
                onClick={() => onTypeChange(type.id as TripType)}
              >
                {type.name}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Region Filter */}
      <div>
        <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">Regio</h3>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          <Button
            variant={selectedRegion === "all" ? "default" : "ghost"}
            size="sm"
            onClick={() => onRegionChange("all")}
            className={selectedRegion === "all" ? "bg-primary text-white hover:bg-primary/90" : "bg-white border border-primary/20 hover:bg-primary/5"}
          >
            Alle Regio&apos;s
          </Button>
          {regions.map((region) => (
            <Button
              key={region.id}
              variant={selectedRegion === region.id ? "default" : "ghost"}
              size="sm"
              onClick={() => onRegionChange(region.id as Region)}
              className={selectedRegion === region.id ? "bg-primary text-white hover:bg-primary/90" : "bg-white border border-primary/20 hover:bg-primary/5"}
            >
              {region.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Active Filters Display */}
      {(selectedType !== "all" || selectedRegion !== "all") && (
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <span className="text-xs sm:text-sm text-muted-foreground">Actieve filters:</span>
          {selectedType !== "all" && (
            <Badge variant="secondary" className="cursor-pointer" onClick={() => onTypeChange("all")}>
              {tripTypes.find((t) => t.id === selectedType)?.name} ×
            </Badge>
          )}
          {selectedRegion !== "all" && (
            <Badge variant="secondary" className="cursor-pointer" onClick={() => onRegionChange("all")}>
              {regions.find((r) => r.id === selectedRegion)?.name} ×
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}

