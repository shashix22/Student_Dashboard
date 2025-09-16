"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Filter, X, Users, TrendingUp, TrendingDown } from "lucide-react"

export interface FilterState {
  classFilter: string
  scoreRange: [number, number]
  personaFilter: string
  showTopPerformers: boolean
  showNeedsImprovement: boolean
}

interface FilterControlsProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  availableClasses: string[]
  availablePersonas: string[]
}

export function FilterControls({ filters, onFiltersChange, availableClasses, availablePersonas }: FilterControlsProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      classFilter: "all",
      scoreRange: [0, 100],
      personaFilter: "all",
      showTopPerformers: false,
      showNeedsImprovement: false,
    })
  }

  const hasActiveFilters =
    filters.classFilter !== "all" ||
    filters.scoreRange[0] !== 0 ||
    filters.scoreRange[1] !== 100 ||
    filters.personaFilter !== "all" ||
    filters.showTopPerformers ||
    filters.showNeedsImprovement

  return (
    <Card className="bg-card border-border mb-6">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium text-card-foreground">Filters & Controls</span>
            {hasActiveFilters && (
              <Badge variant="secondary" className="text-xs">
                {
                  [
                    filters.classFilter !== "all" ? "Class" : null,
                    filters.scoreRange[0] !== 0 || filters.scoreRange[1] !== 100 ? "Score" : null,
                    filters.personaFilter !== "all" ? "Persona" : null,
                    filters.showTopPerformers ? "Top" : null,
                    filters.showNeedsImprovement ? "Needs Help" : null,
                  ].filter(Boolean).length
                }{" "}
                active
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4 mr-1" />
                Clear All
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? "Collapse" : "Expand"}
            </Button>
          </div>
        </div>

        {/* Quick Toggle Buttons */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="top-performers"
              checked={filters.showTopPerformers}
              onCheckedChange={(checked) => updateFilter("showTopPerformers", checked)}
            />
            <Label htmlFor="top-performers" className="flex items-center gap-1 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              Top Performers (80%+)
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="needs-improvement"
              checked={filters.showNeedsImprovement}
              onCheckedChange={(checked) => updateFilter("showNeedsImprovement", checked)}
            />
            <Label htmlFor="needs-improvement" className="flex items-center gap-1 text-sm">
              <TrendingDown className="h-4 w-4 text-orange-600" />
              Needs Improvement (60%-)
            </Label>
          </div>
        </div>

        {isExpanded && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
            {/* Class Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Filter by Class</Label>
              <Select value={filters.classFilter} onValueChange={(value) => updateFilter("classFilter", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  {availableClasses.map((className) => (
                    <SelectItem key={className} value={className}>
                      {className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Score Range Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Assessment Score Range: {filters.scoreRange[0]}% - {filters.scoreRange[1]}%
              </Label>
              <div className="px-2">
                <Slider
                  value={filters.scoreRange}
                  onValueChange={(value) => updateFilter("scoreRange", value as [number, number])}
                  max={100}
                  min={0}
                  step={5}
                  className="w-full"
                />
              </div>
            </div>

            {/* Persona Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Filter by Learning Persona</Label>
              <Select value={filters.personaFilter} onValueChange={(value) => updateFilter("personaFilter", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select persona" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Personas</SelectItem>
                  {availablePersonas.map((persona) => (
                    <SelectItem key={persona} value={persona}>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {persona}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
