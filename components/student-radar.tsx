"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts"

// Mock data for a sample student profile
const studentProfile = [
  { skill: "Comprehension", score: 85, fullMark: 100 },
  { skill: "Attention", score: 72, fullMark: 100 },
  { skill: "Focus", score: 78, fullMark: 100 },
  { skill: "Retention", score: 88, fullMark: 100 },
  { skill: "Engagement", score: 65, fullMark: 100 },
]

export function StudentRadar() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Student Profile Example</CardTitle>
        <p className="text-sm text-muted-foreground">
          Radar chart showing cognitive skills profile for a high-performing student
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={studentProfile} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
            <PolarGrid stroke="var(--border)" />
            <PolarAngleAxis dataKey="skill" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
            <Radar
              name="Student Score"
              dataKey="score"
              stroke="var(--chart-3)"
              fill="var(--chart-3)"
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
