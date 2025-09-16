import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const { classData, timeframe } = await request.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
    }

    const prompt = `
    Analyze this class performance data and generate educational insights:
    
    Class Data: ${JSON.stringify(classData)}
    Timeframe: ${timeframe}
    
    Provide:
    1. Key trends and patterns
    2. Students at risk
    3. Recommended interventions
    4. Success stories to highlight
    
    Format as structured JSON with clear categories.
    `

    const { text } = await generateText({
      model: openai("gpt-4"),
      prompt,
      temperature: 0.6,
    })

    return NextResponse.json({ insights: text })
  } catch (error) {
    console.error("AI Insights API Error:", error)
    return NextResponse.json({ error: "Failed to generate insights" }, { status: 500 })
  }
}
