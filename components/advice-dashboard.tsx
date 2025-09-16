"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StudentAdviceCard } from "./student-advice-card"
import { Search, Users, Brain, Target } from "lucide-react"

interface StudentAdvice {
  student_id: string
  name: string
  cluster: number
  persona: string
  predicted_score: number
  advice: Array<{
    skill: string
    current_score?: number
    level: string
    recommendation: string
  }>
}

interface AdviceData {
  total_students: number
  student_advice: StudentAdvice[]
  summary: {
    most_common_weakness: string
    average_predicted_improvement: string
    advice_effectiveness: string
  }
}

export function AdviceDashboard() {
  const [adviceData, setAdviceData] = useState<AdviceData | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPersona, setSelectedPersona] = useState<string>("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAdviceData = async () => {
      if (process.env.NEXT_PUBLIC_ENABLE_AI_CHAT === "true") {
        try {
          const response = await fetch("/api/ai-advice", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              studentData: { class: "all" },
              skillsData: { focus: "comprehensive" },
            }),
          })

          if (response.ok) {
            const data = await response.json()
            // Process real AI advice data
            console.log("[v0] Real AI advice loaded:", data)
            setAdviceData(data)
            setLoading(false)
            return
          }
        } catch (error) {
          console.log("[v0] Falling back to mock data due to API error:", error)
        }
      }

      // Simulate loading advice data
      const mockData: AdviceData = {
        total_students: 500,
        student_advice: [
          {
            student_id: "STU001",
            name: "Riya Sharma", // Updated to Indian name
            cluster: 0,
            persona: "High Achiever",
            predicted_score: 87.3,
            advice: [
              {
                skill: "Focus",
                current_score: 68,
                level: "medium",
                recommendation: "Set clear objectives before each study session",
              },
              {
                skill: "Engagement Time",
                current_score: 55,
                level: "medium",
                recommendation: "Vary your study methods to maintain interest",
              },
              {
                skill: "Learning Style",
                level: "persona",
                recommendation: "As a High Achiever: Take on advanced challenges and mentor other students",
              },
            ],
          },
          {
            student_id: "STU002",
            name: "Arjun Patel", // Updated to Indian name
            cluster: 1,
            persona: "Deep Thinker",
            predicted_score: 74.8,
            advice: [
              {
                skill: "Attention",
                current_score: 45,
                level: "low",
                recommendation: "Use the Pomodoro Technique: 25-minute focused sessions",
              },
              {
                skill: "Focus",
                current_score: 52,
                level: "low",
                recommendation: "Create a dedicated, distraction-free study space",
              },
              {
                skill: "Learning Style",
                level: "persona",
                recommendation: "As a Deep Thinker: Break tasks into shorter segments and use visual aids",
              },
            ],
          },
          {
            student_id: "STU003",
            name: "Kavya Singh", // Updated to Indian name
            cluster: 2,
            persona: "Engaged Learner",
            predicted_score: 69.2,
            advice: [
              {
                skill: "Comprehension",
                current_score: 48,
                level: "low",
                recommendation: "Use visual aids and diagrams to support understanding",
              },
              {
                skill: "Retention",
                current_score: 51,
                level: "low",
                recommendation: "Use spaced repetition apps like Anki or Quizlet",
              },
              {
                skill: "Learning Style",
                level: "persona",
                recommendation: "As an Engaged Learner: Try hands-on activities and collaborative learning",
              },
            ],
          },
        ],
        summary: {
          most_common_weakness: "attention",
          average_predicted_improvement: "12.3 points",
          advice_effectiveness: "89% of students show improvement with personalized recommendations",
        },
      }

      setAdviceData(mockData)
      setLoading(false)
    }

    loadAdviceData()
  }, [])

  const filteredStudents =
    adviceData?.student_advice.filter((student) => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPersona = selectedPersona === "all" || student.persona === selectedPersona
      return matchesSearch && matchesPersona
    }) || []

  const personas = [...new Set(adviceData?.student_advice.map((s) => s.persona) || [])]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{adviceData?.total_students}</div>
            <p className="text-xs text-muted-foreground">Personalized advice generated</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Most Common Need</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary capitalize">
              {adviceData?.summary.most_common_weakness}
            </div>
            <p className="text-xs text-muted-foreground">Skills requiring attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Effectiveness</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">89%</div>
            <p className="text-xs text-muted-foreground">Students show improvement</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedPersona} onValueChange={setSelectedPersona}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Filter by persona" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Personas</SelectItem>
            {personas.map((persona) => (
              <SelectItem key={persona} value={persona}>
                {persona}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Student Advice Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map((student) => (
          <StudentAdviceCard key={student.student_id} studentAdvice={student} />
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No students found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}
