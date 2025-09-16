"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, ArrowUpDown, ArrowUp, ArrowDown, SortAsc } from "lucide-react"
import { FilterControls, type FilterState } from "./filter-controls"

const mockStudents = [
  {
    student_id: "STU0001",
    name: "Aarav Sharma",
    class: "Math A",
    comprehension: 85.2,
    attention: 78.5,
    focus: 82.1,
    retention: 88.3,
    assessment_score: 84.7,
    engagement_time: 67.2,
    cluster: 0,
    persona: "High Achiever",
  },
  {
    student_id: "STU0002",
    name: "Priya Patel",
    class: "Science B",
    comprehension: 72.8,
    attention: 65.4,
    focus: 69.7,
    retention: 75.1,
    assessment_score: 71.2,
    engagement_time: 54.8,
    cluster: 1,
    persona: "Deep Thinker",
  },
  {
    student_id: "STU0003",
    name: "Arjun Singh",
    class: "English A",
    comprehension: 68.9,
    attention: 82.3,
    focus: 79.6,
    retention: 71.4,
    assessment_score: 75.8,
    engagement_time: 72.1,
    cluster: 2,
    persona: "Engaged Learner",
  },
  {
    student_id: "STU0004",
    name: "Kavya Gupta",
    class: "History B",
    comprehension: 58.7,
    attention: 52.1,
    focus: 55.8,
    retention: 61.2,
    assessment_score: 57.4,
    engagement_time: 41.3,
    cluster: 3,
    persona: "Developing Learner",
  },
  {
    student_id: "STU0005",
    name: "Vihaan Kumar",
    class: "Art A",
    comprehension: 91.3,
    attention: 87.9,
    focus: 89.2,
    retention: 92.1,
    assessment_score: 90.6,
    engagement_time: 78.4,
    cluster: 0,
    persona: "High Achiever",
  },
  {
    student_id: "STU0006",
    name: "Ananya Verma",
    class: "Math B",
    comprehension: 76.4,
    attention: 58.7,
    focus: 62.3,
    retention: 79.8,
    assessment_score: 69.3,
    engagement_time: 48.9,
    cluster: 1,
    persona: "Deep Thinker",
  },
  {
    student_id: "STU0007",
    name: "Ishaan Jain",
    class: "Science A",
    comprehension: 64.2,
    attention: 79.5,
    focus: 76.8,
    retention: 68.1,
    assessment_score: 72.1,
    engagement_time: 69.7,
    cluster: 2,
    persona: "Engaged Learner",
  },
  {
    student_id: "STU0008",
    name: "Diya Agarwal",
    class: "English B",
    comprehension: 51.8,
    attention: 48.3,
    focus: 52.7,
    retention: 55.9,
    assessment_score: 52.2,
    engagement_time: 38.6,
    cluster: 3,
    persona: "Developing Learner",
  },
]

type SortField = keyof (typeof mockStudents)[0]
type SortDirection = "asc" | "desc" | null

interface SortConfig {
  field: SortField
  direction: "asc" | "desc"
}

export function StudentTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfigs, setSortConfigs] = useState<SortConfig[]>([])

  const [filters, setFilters] = useState<FilterState>({
    classFilter: "all",
    scoreRange: [0, 100],
    personaFilter: "all",
    showTopPerformers: false,
    showNeedsImprovement: false,
  })

  const availableClasses = useMemo(() => {
    return Array.from(new Set(mockStudents.map((s) => s.class))).sort()
  }, [])

  const availablePersonas = useMemo(() => {
    return Array.from(new Set(mockStudents.map((s) => s.persona))).sort()
  }, [])

  const filteredAndSortedStudents = useMemo(() => {
    const filtered = mockStudents.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.student_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.persona.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesClass = filters.classFilter === "all" || student.class === filters.classFilter

      const matchesScoreRange =
        student.assessment_score >= filters.scoreRange[0] && student.assessment_score <= filters.scoreRange[1]

      const matchesPersona = filters.personaFilter === "all" || student.persona === filters.personaFilter

      const isTopPerformer = student.assessment_score >= 80
      const needsImprovement = student.assessment_score <= 60

      const matchesPerformanceFilter =
        (!filters.showTopPerformers && !filters.showNeedsImprovement) ||
        (filters.showTopPerformers && isTopPerformer) ||
        (filters.showNeedsImprovement && needsImprovement)

      return matchesSearch && matchesClass && matchesScoreRange && matchesPersona && matchesPerformanceFilter
    })

    if (sortConfigs.length > 0) {
      filtered.sort((a, b) => {
        for (const { field, direction } of sortConfigs) {
          const aValue = a[field]
          const bValue = b[field]

          let comparison = 0
          if (typeof aValue === "string" && typeof bValue === "string") {
            comparison = aValue.localeCompare(bValue)
          } else if (typeof aValue === "number" && typeof bValue === "number") {
            comparison = aValue - bValue
          }

          if (comparison !== 0) {
            return direction === "asc" ? comparison : -comparison
          }
        }
        return 0
      })
    }

    return filtered
  }, [searchTerm, filters, sortConfigs])

  const handleSort = (field: SortField, isMultiSort = false) => {
    setSortConfigs((prevConfigs) => {
      const existingIndex = prevConfigs.findIndex((config) => config.field === field)

      if (!isMultiSort) {
        if (existingIndex >= 0) {
          const currentDirection = prevConfigs[existingIndex].direction
          if (currentDirection === "asc") {
            return [{ field, direction: "desc" }]
          } else {
            return [] // Remove sort
          }
        } else {
          return [{ field, direction: "asc" }]
        }
      } else {
        if (existingIndex >= 0) {
          const newConfigs = [...prevConfigs]
          const currentDirection = newConfigs[existingIndex].direction
          if (currentDirection === "asc") {
            newConfigs[existingIndex].direction = "desc"
          } else {
            newConfigs.splice(existingIndex, 1) // Remove this sort
          }
          return newConfigs
        } else {
          return [...prevConfigs, { field, direction: "asc" }]
        }
      }
    })
  }

  const getSortIcon = (field: SortField) => {
    const sortConfig = sortConfigs.find((config) => config.field === field)
    if (!sortConfig) {
      return <ArrowUpDown className="h-4 w-4" />
    }

    const sortIndex = sortConfigs.findIndex((config) => config.field === field)
    const icon = sortConfig.direction === "asc" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />

    return (
      <div className="flex items-center gap-1">
        {icon}
        {sortConfigs.length > 1 && (
          <Badge variant="secondary" className="text-xs h-4 w-4 p-0 flex items-center justify-center">
            {sortIndex + 1}
          </Badge>
        )}
      </div>
    )
  }

  const getPersonaBadgeColor = (persona: string) => {
    switch (persona) {
      case "High Achiever":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Deep Thinker":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "Engaged Learner":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "Developing Learner":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <FilterControls
        filters={filters}
        onFiltersChange={setFilters}
        availableClasses={availableClasses}
        availablePersonas={availablePersonas}
      />

      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-card-foreground">Student Performance Table</CardTitle>
              <p className="text-sm text-muted-foreground">
                Detailed view with advanced filtering and multi-column sorting
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {sortConfigs.length > 0 && (
            <div className="mb-4 p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <SortAsc className="h-4 w-4" />
                <span>
                  Sorted by:{" "}
                  {sortConfigs.map((config, index) => (
                    <span key={config.field}>
                      {index > 0 && ", then "}
                      <span className="font-medium">{config.field}</span> ({config.direction})
                    </span>
                  ))}
                </span>
                <Button variant="ghost" size="sm" onClick={() => setSortConfigs([])} className="ml-2 h-6 px-2 text-xs">
                  Clear Sort
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Hold Ctrl/Cmd and click column headers for multi-column sorting
              </p>
            </div>
          )}

          <div className="rounded-md border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("name", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Student Name
                      {getSortIcon("name")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("class", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Class
                      {getSortIcon("class")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("comprehension", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Comprehension
                      {getSortIcon("comprehension")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("attention", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Attention
                      {getSortIcon("attention")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("focus", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Focus
                      {getSortIcon("focus")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("retention", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Retention
                      {getSortIcon("retention")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("assessment_score", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Assessment
                      {getSortIcon("assessment_score")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("engagement_time", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Engagement
                      {getSortIcon("engagement_time")}
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={(e) => handleSort("persona", e.ctrlKey || e.metaKey)}
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                    >
                      Learning Persona
                      {getSortIcon("persona")}
                    </Button>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedStudents.map((student) => (
                  <TableRow key={student.student_id}>
                    <TableCell className="font-medium">
                      <div>
                        <div className="font-semibold">{student.name}</div>
                        <div className="text-sm text-muted-foreground">{student.student_id}</div>
                      </div>
                    </TableCell>
                    <TableCell>{student.class}</TableCell>
                    <TableCell>{student.comprehension.toFixed(1)}%</TableCell>
                    <TableCell>{student.attention.toFixed(1)}%</TableCell>
                    <TableCell>{student.focus.toFixed(1)}%</TableCell>
                    <TableCell>{student.retention.toFixed(1)}%</TableCell>
                    <TableCell>
                      <span className="font-semibold">{student.assessment_score.toFixed(1)}%</span>
                    </TableCell>
                    <TableCell>{student.engagement_time.toFixed(1)} min</TableCell>
                    <TableCell>
                      <Badge className={getPersonaBadgeColor(student.persona)}>{student.persona}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredAndSortedStudents.length} of {mockStudents.length} students
            </p>
            {filteredAndSortedStudents.length !== mockStudents.length && (
              <p className="text-sm text-muted-foreground">
                ({mockStudents.length - filteredAndSortedStudents.length} filtered out)
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
