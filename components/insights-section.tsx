import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Lightbulb, TrendingUp, Users, Brain, Target, AlertCircle } from "lucide-react"

// Mock insights data - in real app this would come from analysis results
const insights = {
  keyFindings: [
    {
      title: "Strong Correlation Between Retention and Performance",
      description: "Students with higher retention scores (>75%) show 23% better assessment performance on average.",
      impact: "high",
      icon: Brain,
    },
    {
      title: "Attention Skills Need Focus",
      description: "Attention is the lowest-scoring cognitive skill across all students (avg: 65.2%).",
      impact: "medium",
      icon: AlertCircle,
    },
    {
      title: "Engagement Time Varies Significantly",
      description: "High achievers spend 35% more time engaged compared to developing learners.",
      impact: "high",
      icon: TrendingUp,
    },
  ],
  mlInsights: {
    modelAccuracy: 87.3,
    keyPredictors: ["Comprehension", "Retention", "Focus"],
    predictionAccuracy: "±4.2 points",
  },
  learningPersonas: [
    { name: "High Achiever", count: 125, percentage: 25, color: "bg-green-500" },
    { name: "Deep Thinker", count: 150, percentage: 30, color: "bg-blue-500" },
    { name: "Engaged Learner", count: 135, percentage: 27, color: "bg-yellow-500" },
    { name: "Developing Learner", count: 90, percentage: 18, color: "bg-orange-500" },
  ],
  recommendations: [
    {
      title: "Implement Attention Training Programs",
      description: "Focus on mindfulness and concentration exercises to improve the lowest-scoring cognitive skill.",
      priority: "high",
    },
    {
      title: "Personalized Learning Paths",
      description: "Use learning personas to create tailored educational experiences for each student group.",
      priority: "high",
    },
    {
      title: "Increase Engagement Activities",
      description: "Develop interactive content to boost engagement time, especially for developing learners.",
      priority: "medium",
    },
    {
      title: "Retention Skill Reinforcement",
      description: "Leverage the strong retention-performance correlation with spaced repetition techniques.",
      priority: "medium",
    },
  ],
}

export function InsightsSection() {
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Key Findings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-secondary" />
            <CardTitle className="text-card-foreground">Key Insights & Findings</CardTitle>
          </div>
          <p className="text-sm text-muted-foreground">
            Data-driven insights from cognitive skills analysis and machine learning models
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {insights.keyFindings.map((finding, index) => (
              <div key={index} className="p-4 rounded-lg border border-border bg-muted/50">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <finding.icon className="h-4 w-4 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-sm text-card-foreground">{finding.title}</h4>
                      <Badge className={getImpactColor(finding.impact)}>{finding.impact} impact</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{finding.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ML Model Performance */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <CardTitle className="text-card-foreground">ML Model Performance</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">Random Forest model for assessment score prediction</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-card-foreground">Model Accuracy</span>
                <span className="text-sm font-bold text-primary">{insights.mlInsights.modelAccuracy}%</span>
              </div>
              <Progress value={insights.mlInsights.modelAccuracy} className="h-2" />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-card-foreground mb-2">Top Predictive Features</h4>
              <div className="space-y-2">
                {insights.mlInsights.keyPredictors.map((predictor, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-sm text-muted-foreground">{predictor}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold">Prediction Accuracy:</span> {insights.mlInsights.predictionAccuracy} on
                average
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Learning Personas Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-secondary" />
              <CardTitle className="text-card-foreground">Learning Personas Distribution</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">Student clustering results and persona breakdown</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {insights.learningPersonas.map((persona, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-card-foreground">{persona.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{persona.count} students</span>
                    <span className="text-sm font-bold text-card-foreground">{persona.percentage}%</span>
                  </div>
                </div>
                <Progress value={persona.percentage} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            <CardTitle className="text-card-foreground">Actionable Recommendations</CardTitle>
          </div>
          <p className="text-sm text-muted-foreground">
            Evidence-based suggestions to improve student cognitive skills and performance
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.recommendations.map((recommendation, index) => (
              <div key={index} className="p-4 rounded-lg border border-border bg-muted/50">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-sm text-card-foreground">{recommendation.title}</h4>
                  <Badge className={getPriorityColor(recommendation.priority)}>{recommendation.priority}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{recommendation.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
