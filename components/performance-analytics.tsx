"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Target, Award, AlertTriangle, Users } from "lucide-react"

// Mock analytics data
const performanceAnalytics = {
  classPerformance: [
    { class: "Math A", avgScore: 84.2, trend: "up", students: 25 },
    { class: "Science B", avgScore: 78.5, trend: "up", students: 28 },
    { class: "English A", avgScore: 81.3, trend: "down", students: 22 },
    { class: "History B", avgScore: 73.8, trend: "up", students: 26 },
    { class: "Art A", avgScore: 88.1, trend: "up", students: 20 },
  ],
  skillDistribution: [
    { skill: "Comprehension", avg: 74.2, excellent: 35, good: 45, needsWork: 20 },
    { skill: "Attention", avg: 71.8, excellent: 28, good: 52, needsWork: 20 },
    { skill: "Focus", avg: 73.5, excellent: 32, good: 48, needsWork: 20 },
    { skill: "Retention", avg: 76.9, excellent: 38, good: 42, needsWork: 20 },
  ],
  riskFactors: [
    { factor: "Low Engagement", count: 12, severity: "high" },
    { factor: "Declining Scores", count: 8, severity: "medium" },
    { factor: "Attention Issues", count: 15, severity: "high" },
    { factor: "Poor Retention", count: 6, severity: "low" },
  ],
}

export function PerformanceAnalytics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {/* Class Performance Overview */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Target className="h-5 w-5 text-primary" />
            Class Performance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {performanceAnalytics.classPerformance.map((classData) => (
            <div key={classData.class} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {classData.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}
                  <span className="font-medium text-sm">{classData.class}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  <Users className="h-3 w-3 mr-1" />
                  {classData.students}
                </Badge>
              </div>
              <div className="text-right">
                <div className="font-semibold text-sm">{classData.avgScore.toFixed(1)}%</div>
                <div className="text-xs text-muted-foreground">avg score</div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Cognitive Skills Distribution */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Award className="h-5 w-5 text-primary" />
            Skills Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {performanceAnalytics.skillDistribution.map((skill) => (
            <div key={skill.skill} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">{skill.skill}</span>
                <span className="text-sm font-semibold">{skill.avg.toFixed(1)}%</span>
              </div>
              <Progress value={skill.avg} className="h-2" />
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Excellent: {skill.excellent}%
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  Good: {skill.good}%
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Needs Work: {skill.needsWork}%
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Risk Factors */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Risk Factors
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {performanceAnalytics.riskFactors.map((risk) => (
            <div key={risk.factor} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    risk.severity === "high"
                      ? "bg-red-500"
                      : risk.severity === "medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                  }`}
                ></div>
                <span className="text-sm font-medium">{risk.factor}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    risk.severity === "high" ? "destructive" : risk.severity === "medium" ? "secondary" : "outline"
                  }
                  className="text-xs"
                >
                  {risk.count} students
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
