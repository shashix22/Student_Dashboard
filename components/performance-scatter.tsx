"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock data - in real app this would come from student dataset
const scatterData = [
  { attention: 45, performance: 55, name: "Student A" },
  { attention: 60, performance: 68, name: "Student B" },
  { attention: 75, performance: 82, name: "Student C" },
  { attention: 50, performance: 62, name: "Student D" },
  { attention: 85, performance: 88, name: "Student E" },
  { attention: 40, performance: 48, name: "Student F" },
  { attention: 70, performance: 76, name: "Student G" },
  { attention: 55, performance: 65, name: "Student H" },
  { attention: 80, performance: 85, name: "Student I" },
  { attention: 65, performance: 72, name: "Student J" },
  { attention: 90, performance: 92, name: "Student K" },
  { attention: 35, performance: 42, name: "Student L" },
  { attention: 72, performance: 78, name: "Student M" },
  { attention: 58, performance: 66, name: "Student N" },
  { attention: 82, performance: 86, name: "Student O" },
]

export function PerformanceScatter() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Attention vs Performance</CardTitle>
        <p className="text-sm text-muted-foreground">Correlation between attention skills and assessment scores</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              type="number"
              dataKey="attention"
              name="Attention"
              stroke="var(--muted-foreground)"
              fontSize={12}
              domain={[0, 100]}
            />
            <YAxis
              type="number"
              dataKey="performance"
              name="Performance"
              stroke="var(--muted-foreground)"
              fontSize={12}
              domain={[0, 100]}
            />
            <Tooltip
              cursor={{ strokeDasharray: "3 3" }}
              contentStyle={{
                backgroundColor: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                color: "var(--popover-foreground)",
              }}
              formatter={(value: number, name: string) => [
                `${value}%`,
                name === "attention" ? "Attention Score" : "Assessment Score",
              ]}
            />
            <Scatter name="Students" data={scatterData} fill="var(--chart-2)" />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
