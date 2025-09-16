import { GraduationCap, BarChart3, Users, Brain, Sparkles } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
              <Brain className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">Student Performance Dashboard</h1>
                <div className="flex items-center gap-1 px-2 py-1 bg-primary rounded-full">
                  <Sparkles className="h-3 w-3 text-primary-foreground" />
                  <span className="text-xs font-medium text-primary-foreground">AI-Powered</span>
                </div>
              </div>
              <p className="text-muted-foreground">Cognitive Skills & Personalized Learning Analytics</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <GraduationCap className="h-4 w-4" />
              <span>Academic Year 2024-25</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>500 Students</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              <span>10 Classes</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
