import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { text, speed } = await request.json()

    if (!text) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      )
    }

    const zai = await ZAI.create()

    // Use the TTS API - returns a Response object
    const response = await zai.audio.tts.create({
      input: text,
      voice: 'tongtong',
      speed: speed || 1.0,
      response_format: 'wav',
      stream: false,
    })

    // Get the audio data as array buffer
    const arrayBuffer = await response.arrayBuffer()
    const buffer = Buffer.from(new Uint8Array(arrayBuffer))
    
    // Convert to base64
    const audioBase64 = buffer.toString('base64')

    if (!audioBase64) {
      return NextResponse.json(
        { error: 'Failed to generate speech' },
        { status: 500 }
      )
    }

    return NextResponse.json({ audio: audioBase64 })
  } catch (error) {
    console.error('TTS API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate speech' },
      { status: 500 }
    )
  }
}
