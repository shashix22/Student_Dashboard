"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data - in real app this would come from analysis results
const skillsData = [
  { skill: "Comprehension", score: 70.1, students: 500 },
  { skill: "Attention", score: 65.2, students: 500 },
  { skill: "Focus", score: 68.3, students: 500 },
  { skill: "Retention", score: 71.8, students: 500 },
  { skill: "Assessment", score: 72.4, students: 500 },
]

export function SkillsChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Cognitive Skills Overview</CardTitle>
        <p className="text-sm text-muted-foreground">Average scores across all cognitive skills</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={skillsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="skill" stroke="var(--muted-foreground)" fontSize={12} />
            <YAxis stroke="var(--muted-foreground)" fontSize={12} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                color: "var(--popover-foreground)",
              }}
              formatter={(value: number) => [`${value.toFixed(1)}%`, "Average Score"]}
            />
            <Bar dataKey="score" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
