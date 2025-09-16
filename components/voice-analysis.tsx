"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Mic, MicOff, Volume2, Brain } from "lucide-react"

export function VoiceAnalysis() {
  const [isRecording, setIsRecording] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<any>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/wav" })
        await analyzeVoice(audioBlob)
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error("Error starting recording:", error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setIsAnalyzing(true)
    }
  }

  const analyzeVoice = async (audioBlob: Blob) => {
    try {
      // In a real implementation, this would send audio to speech-to-text and sentiment analysis APIs

      // Simulate processing time
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock analysis results
      const mockResult = {
        transcript:
          "The student seems to be struggling with mathematics concepts, particularly in algebra and geometry.",
        sentiment: "concerned",
        confidence: 0.87,
        emotions: {
          concern: 0.6,
          frustration: 0.3,
          hope: 0.1,
        },
        recommendations: [
          "Consider providing additional visual aids for mathematical concepts",
          "Schedule one-on-one tutoring sessions for algebra",
          "Use real-world examples to make geometry more relatable",
        ],
      }

      setAnalysisResult(mockResult)
    } catch (error) {
      console.error("Voice analysis error:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Volume2 className="h-5 w-5 text-primary" />
          Voice Analysis
          <span className="text-sm font-normal text-muted-foreground ml-auto">AI-Powered Speech Insights</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Record your thoughts about a student's performance for AI analysis
          </p>

          <Button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isAnalyzing}
            size="lg"
            className={`w-32 h-32 rounded-full ${isRecording ? "bg-red-500 hover:bg-red-600" : ""}`}
          >
            {isRecording ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
          </Button>

          <p className="text-sm font-medium">
            {isRecording ? "Recording... Click to stop" : "Click to start recording"}
          </p>
        </div>

        {isAnalyzing && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-primary animate-pulse" />
              <span className="text-sm">Analyzing speech patterns...</span>
            </div>
            <Progress value={75} className="w-full" />
          </div>
        )}

        {analysisResult && (
          <div className="space-y-4 border-t pt-4">
            <div>
              <h4 className="font-medium mb-2">Transcript</h4>
              <p className="text-sm bg-muted p-3 rounded-lg">"{analysisResult.transcript}"</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Sentiment</h4>
                <div className="flex items-center gap-2">
                  <span className="text-sm capitalize bg-secondary px-2 py-1 rounded">{analysisResult.sentiment}</span>
                  <span className="text-xs text-muted-foreground">
                    {Math.round(analysisResult.confidence * 100)}% confidence
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Emotions</h4>
                <div className="space-y-1">
                  {Object.entries(analysisResult.emotions).map(([emotion, value]) => (
                    <div key={emotion} className="flex justify-between text-xs">
                      <span className="capitalize">{emotion}</span>
                      <span>{Math.round((value as number) * 100)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">AI Recommendations</h4>
              <ul className="space-y-1">
                {analysisResult.recommendations.map((rec: string, index: number) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">•</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
