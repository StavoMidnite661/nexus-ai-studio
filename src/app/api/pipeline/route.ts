import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { topic } = await request.json()

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
    }

    const zai = await ZAI.create()
    const results: {
      step: string
      status: string
      data?: string | unknown
    }[] = []

    // Step 1: Research
    results.push({ step: 'research', status: 'processing' })
    const searchResult = await zai.functions.invoke('web_search', {
      query: topic,
      num: 5,
    })
    const searchData = searchResult as Array<{
      url: string
      name: string
      snippet: string
    }>
    results[0].status = 'complete'
    results[0].data = searchData

    // Step 2: Write Article
    results.push({ step: 'article', status: 'processing' })
    const researchContext = searchData
      .map((r) => `${r.name}: ${r.snippet}`)
      .join('\n\n')

    const articleCompletion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content:
            'You are a professional writer. Write engaging, well-structured articles.',
        },
        {
          role: 'user',
          content: `Write a comprehensive article about "${topic}" based on this research:\n\n${researchContext}\n\nWrite a 500-800 word article with a compelling title, introduction, 3-4 body paragraphs, and conclusion.`,
        },
      ],
    })
    const article = articleCompletion.choices[0]?.message?.content || ''
    results[1].status = 'complete'
    results[1].data = article

    // Step 3: Generate Hero Image
    results.push({ step: 'image', status: 'processing' })
    const imagePrompt = `A stunning, professional illustration representing: ${topic}. High quality, detailed, modern style, vibrant colors`
    const imageResponse = await zai.images.generations.create({
      prompt: imagePrompt,
      size: '1344x768',
    })
    const imageBase64 = imageResponse.data[0]?.base64 || ''
    results[2].status = 'complete'
    results[2].data = imageBase64

    // Step 4: Generate Voiceover
    results.push({ step: 'voiceover', status: 'processing' })
    // Create a summary for TTS (first 500 chars of article)
    const summaryText = article.substring(0, 500) + '...'
    const ttsResponse = await zai.audio.tts.create({
      input: summaryText,
      voice: 'tongtong',
      speed: 1.0,
      response_format: 'wav',
      stream: false,
    })
    const audioBuffer = await ttsResponse.arrayBuffer()
    const audioBase64 = Buffer.from(new Uint8Array(audioBuffer)).toString('base64')
    results[3].status = 'complete'
    results[3].data = audioBase64

    // Step 5: Complete
    results.push({ step: 'complete', status: 'complete' })

    return NextResponse.json({
      success: true,
      results,
      article,
      imageBase64,
      audioBase64,
      searchResults: searchData,
    })
  } catch (error) {
    console.error('Pipeline API error:', error)
    return NextResponse.json(
      { error: 'Failed to execute pipeline' },
      { status: 500 }
    )
  }
}
