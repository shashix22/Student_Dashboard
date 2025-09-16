import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
    }

    const systemPrompt = `You are an AI educational assistant specializing in student performance analytics and teaching strategies. You help educators understand learning data, suggest interventions, and provide insights about student progress. 

Context: ${context}

Guidelines:
- Provide practical, actionable advice
- Use educational terminology appropriately
- Be supportive and encouraging
- Include specific examples when possible
- Occasionally use Hindi greetings or phrases to connect with Indian educators
- Focus on evidence-based teaching strategies`

    const { text } = await generateText({
      model: openai("gpt-4"),
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
      temperature: 0.7,
      maxTokens: 500,
    })

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("AI Chat API Error:", error)
    return NextResponse.json({ error: "Failed to process chat message" }, { status: 500 })
  }
}
