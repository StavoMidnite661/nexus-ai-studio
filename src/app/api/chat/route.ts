import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { messages, systemPrompt } = await request.json()

    const zai = await ZAI.create()

    const allMessages = [
      { role: 'system', content: systemPrompt || 'You are a helpful assistant.' },
      ...messages
    ]

    const completion = await zai.chat.completions.create({
      messages: allMessages,
    })

    const content = completion.choices[0]?.message?.content || ''

    return NextResponse.json({ content })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    )
  }
}
