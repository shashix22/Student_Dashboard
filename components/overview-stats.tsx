import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Target, Clock, TrendingUp } from "lucide-react"

// Mock data - in real app this would come from API
const mockStats = {
  avgAssessmentScore: 72.4,
  avgComprehension: 70.1,
  avgAttention: 65.2,
  avgFocus: 68.3,
  avgRetention: 71.8,
  avgEngagementTime: 58.7,
}

export function OverviewStats() {
  const stats = [
    {
      title: "Average Assessment Score",
      value: `${mockStats.avgAssessmentScore}%`,
      icon: Target,
      description: "Overall student performance",
      trend: "+2.3% from last month",
    },
    {
      title: "Comprehension Skills",
      value: `${mockStats.avgComprehension}%`,
      icon: Brain,
      description: "Understanding & interpretation",
      trend: "+1.8% from last month",
    },
    {
      title: "Attention & Focus",
      value: `${Math.round((mockStats.avgAttention + mockStats.avgFocus) / 2)}%`,
      icon: Target,
      description: "Concentration abilities",
      trend: "+0.9% from last month",
    },
    {
      title: "Engagement Time",
      value: `${Math.round(mockStats.avgEngagementTime)} min`,
      icon: Clock,
      description: "Average session duration",
      trend: "+5.2 min from last month",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-3 w-3 text-secondary mr-1" />
              <span className="text-xs text-secondary font-medium">{stat.trend}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
