import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const { studentData, skillsData } = await request.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
    }

    const prompt = `
    As an AI educational advisor, analyze this student's performance data and provide personalized advice:
    
    Student: ${studentData.name}
    Current Scores: ${JSON.stringify(skillsData)}
    Learning Persona: ${studentData.persona}
    
    Provide 3-4 specific, actionable recommendations to improve their weakest areas.
    Format as JSON with skill, level (low/medium/high), and recommendation fields.
    `

    const { text } = await generateText({
      model: openai("gpt-4"),
      prompt,
      temperature: 0.7,
    })

    return NextResponse.json({ advice: text })
  } catch (error) {
    console.error("AI Advice API Error:", error)
    return NextResponse.json({ error: "Failed to generate advice" }, { status: 500 })
  }
}
