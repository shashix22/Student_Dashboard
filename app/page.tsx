"use client"
import { DashboardHeader } from "@/components/dashboard-header"
import { OverviewStats } from "@/components/overview-stats"
import { SkillsChart } from "@/components/skills-chart"
import { PerformanceScatter } from "@/components/performance-scatter"
import { StudentRadar } from "@/components/student-radar"
import { StudentTable } from "@/components/student-table"
import { InsightsSection } from "@/components/insights-section"
import { AdviceDashboard } from "@/components/advice-dashboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, Users, Lightbulb, MessageCircle, Mic } from "lucide-react"
import { PerformanceAnalytics } from "@/components/performance-analytics"
import { AIChatAssistant } from "@/components/ai-chat-assistant"
import { VoiceAnalysis } from "@/components/voice-analysis"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-[700px]">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="students" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Students
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="advice" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              AI Advice
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              AI Chat
            </TabsTrigger>
            <TabsTrigger value="voice" className="flex items-center gap-2">
              <Mic className="h-4 w-4" />
              Voice AI
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Overview Statistics */}
            <OverviewStats />

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SkillsChart />
              <PerformanceScatter />
            </div>

            {/* Student Profile Radar */}
            <StudentRadar />

            {/* Insights Section */}
            <InsightsSection />
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            {/* Student Table */}
            <StudentTable />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center space-y-2 mb-6">
              <h2 className="text-2xl font-bold text-primary">Performance Analytics</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive analysis of class performance, skill distribution, and risk factors
              </p>
            </div>
            <PerformanceAnalytics />
          </TabsContent>

          <TabsContent value="advice" className="space-y-6">
            <div className="text-center space-y-2 mb-6">
              <h2 className="text-2xl font-bold text-primary">AI-Powered Personalized Advice</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Machine learning-driven recommendations tailored to each student's cognitive profile and learning
                persona
              </p>
            </div>
            <AdviceDashboard />
          </TabsContent>

          <TabsContent value="chat" className="space-y-6">
            <div className="text-center space-y-2 mb-6">
              <h2 className="text-2xl font-bold text-primary">AI Educational Assistant</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Chat with our AI assistant for personalized teaching strategies and student insights
              </p>
            </div>
            <AIChatAssistant />
          </TabsContent>

          <TabsContent value="voice" className="space-y-6">
            <div className="text-center space-y-2 mb-6">
              <h2 className="text-2xl font-bold text-primary">Voice Analysis</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Record your observations and get AI-powered insights and recommendations
              </p>
            </div>
            <VoiceAnalysis />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
