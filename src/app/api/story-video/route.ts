import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

interface Scene {
  title: string
  description: string
  narration: string
  imagePrompt: string
  imageBase64?: string
  audioBase64?: string
}

export async function POST(request: NextRequest) {
  try {
    const { concept, numScenes = 4 } = await request.json()

    if (!concept) {
      return NextResponse.json({ error: 'Concept is required' }, { status: 400 })
    }

    const zai = await ZAI.create()

    // Step 1: Generate story with scenes
    const storyCompletion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a creative storyteller. Create engaging short stories divided into scenes.
For each scene, provide:
- Title (short)
- Description (visual description of the scene)
- Narration (1-2 sentences to be spoken)
- ImagePrompt (detailed English prompt for image generation)

Format as JSON array with objects containing: title, description, narration, imagePrompt`,
        },
        {
          role: 'user',
          content: `Create a ${numScenes}-scene story based on this concept: "${concept}"
          
Return ONLY valid JSON array, no other text. Each scene should be visually distinct and narratively connected.`,
        },
      ],
    })

    let scenes: Scene[] = []
    const storyContent = storyCompletion.choices[0]?.message?.content || ''

    // Parse JSON from response
    try {
      const jsonMatch = storyContent.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        scenes = JSON.parse(jsonMatch[0])
      }
    } catch {
      // Fallback scenes
      scenes = [
        {
          title: 'The Beginning',
          description: 'The story begins',
          narration: 'Once upon a time...',
          imagePrompt: 'A magical beginning scene, fantasy art style',
        },
      ]
    }

    // Step 2: Generate images and audio for each scene
    for (let i = 0; i < scenes.length; i++) {
      const scene = scenes[i]

      // Generate image
      try {
        const imageResponse = await zai.images.generations.create({
          prompt: scene.imagePrompt,
          size: '1344x768',
        })
        scene.imageBase64 = imageResponse.data[0]?.base64
      } catch {
        scene.imageBase64 = undefined
      }

      // Generate audio
      try {
        const ttsResponse = await zai.audio.tts.create({
          input: scene.narration,
          voice: 'tongtong',
          speed: 1.0,
          response_format: 'wav',
          stream: false,
        })
        const audioBuffer = await ttsResponse.arrayBuffer()
        scene.audioBase64 = Buffer.from(new Uint8Array(audioBuffer)).toString('base64')
      } catch {
        scene.audioBase64 = undefined
      }
    }

    return NextResponse.json({
      success: true,
      concept,
      scenes,
      totalScenes: scenes.length,
    })
  } catch (error) {
    console.error('Story video API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate story video' },
      { status: 500 }
    )
  }
}
