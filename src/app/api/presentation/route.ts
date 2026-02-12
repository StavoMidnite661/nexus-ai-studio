import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

interface Slide {
  title: string
  content: string
  bulletPoints: string[]
  imagePrompt: string
  imageBase64?: string
  speakerNotes: string
}

export async function POST(request: NextRequest) {
  try {
    const { topic, numSlides = 6 } = await request.json()

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
    }

    const zai = await ZAI.create()

    // Step 1: Generate presentation outline
    const outlineCompletion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a presentation designer. Create professional presentation slides.
For each slide, provide:
- Title (catchy headline)
- Content (main paragraph)
- BulletPoints (3-4 key points as array)
- ImagePrompt (detailed English prompt for slide image)
- SpeakerNotes (what the presenter should say)

Format as JSON array with objects containing: title, content, bulletPoints, imagePrompt, speakerNotes`,
        },
        {
          role: 'user',
          content: `Create a ${numSlides}-slide presentation about: "${topic}"
          
Include:
1. Title slide
2. Introduction/Overview
3-5. Key content slides
6. Conclusion/Call to action

Return ONLY valid JSON array, no other text.`,
        },
      ],
    })

    let slides: Slide[] = []
    const slidesContent = outlineCompletion.choices[0]?.message?.content || ''

    // Parse JSON from response
    try {
      const jsonMatch = slidesContent.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        slides = JSON.parse(jsonMatch[0])
      }
    } catch {
      // Fallback slides
      slides = [
        {
          title: topic,
          content: `Welcome to this presentation about ${topic}`,
          bulletPoints: ['Overview', 'Key Points', 'Summary'],
          imagePrompt: 'Professional presentation title slide',
          speakerNotes: 'Welcome everyone to this presentation.',
        },
      ]
    }

    // Step 2: Generate images for select slides
    for (let i = 0; i < Math.min(slides.length, 3); i++) {
      const slide = slides[i]
      try {
        const imageResponse = await zai.images.generations.create({
          prompt: slide.imagePrompt,
          size: '1344x768',
        })
        slide.imageBase64 = imageResponse.data[0]?.base64
      } catch {
        slide.imageBase64 = undefined
      }
    }

    return NextResponse.json({
      success: true,
      topic,
      slides,
      totalSlides: slides.length,
    })
  } catch (error) {
    console.error('Presentation API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate presentation' },
      { status: 500 }
    )
  }
}
