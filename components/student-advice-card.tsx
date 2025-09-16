import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Target, Lightbulb, TrendingUp } from "lucide-react"

interface AdviceItem {
  skill: string
  current_score?: number
  level: string
  recommendation: string
}

interface StudentAdvice {
  student_id: string
  name: string
  cluster: number
  persona: string
  predicted_score: number
  advice: AdviceItem[]
}

interface StudentAdviceCardProps {
  studentAdvice: StudentAdvice
}

export function StudentAdviceCard({ studentAdvice }: StudentAdviceCardProps) {
  const getSkillIcon = (skill: string) => {
    switch (skill.toLowerCase()) {
      case "comprehension":
        return <Brain className="h-4 w-4" />
      case "attention":
      case "focus":
        return <Target className="h-4 w-4" />
      case "retention":
        return <TrendingUp className="h-4 w-4" />
      default:
        return <Lightbulb className="h-4 w-4" />
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "low":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "high":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400"
    }
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{studentAdvice.name}</CardTitle>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {studentAdvice.persona}
          </Badge>
        </div>
        <CardDescription>
          Predicted Score:{" "}
          <span className="font-semibold text-primary">{studentAdvice.predicted_score.toFixed(1)}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {studentAdvice.advice.map((advice, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center gap-2">
              {getSkillIcon(advice.skill)}
              <span className="font-medium text-sm">{advice.skill}</span>
              {advice.current_score && (
                <Badge variant="outline" className={`text-xs ${getLevelColor(advice.level)}`}>
                  {advice.current_score.toFixed(0)}/100
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed pl-6">{advice.recommendation}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
