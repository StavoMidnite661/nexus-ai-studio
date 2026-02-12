import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const { prompt, image } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const zai = await ZAI.create()
    
    // Ensure download directory exists
    const downloadDir = path.join(process.cwd(), 'download')
    await mkdir(downloadDir, { recursive: true })

    // Generate video
    const videoResponse = await zai.videos.generations.create({
      model: 'cogvideox-5b',
      prompt,
      image: image || undefined,
    })

    // Poll for completion
    let videoStatus = await videoResponse.status()
    let attempts = 0
    const maxAttempts = 120 // 10 minutes max
    
    const statusUpdates = []
    statusUpdates.push({
      status: videoStatus.status,
      progress: videoStatus.progress || 0,
      message: 'Video generation started...',
    })

    while (videoStatus.status !== 'completed' && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 5000))
      videoStatus = await videoResponse.status()
      attempts++
      
      statusUpdates.push({
        status: videoStatus.status,
        progress: videoStatus.progress || 0,
        message: `Processing... ${Math.round((videoStatus.progress || 0) * 100)}%`,
      })
      
      if (videoStatus.status === 'failed') {
        return NextResponse.json(
          { error: 'Video generation failed', statusUpdates },
          { status: 500 }
        )
      }
    }

    if (videoStatus.status !== 'completed') {
      return NextResponse.json(
        { error: 'Video generation timed out', statusUpdates },
        { status: 408 }
      )
    }

    // Get the video result
    const videoResult = await videoResponse.result()
    const videoData = videoResult.data || videoResult.video || ''
    
    // Handle different response formats
    let videoBase64 = ''
    if (typeof videoData === 'string' && videoData.startsWith('data:video')) {
      // Already base64 data URL
      videoBase64 = videoData.split(',')[1] || videoData
    } else if (typeof videoData === 'string') {
      // Plain base64
      videoBase64 = videoData
    } else if (Buffer.isBuffer(videoData)) {
      videoBase64 = videoData.toString('base64')
    }

    // Save video
    if (videoBase64) {
      const videoPath = path.join(downloadDir, `video-${Date.now()}.mp4`)
      const videoBuffer = Buffer.from(videoBase64, 'base64')
      await writeFile(videoPath, videoBuffer)
    }

    statusUpdates.push({
      status: 'completed',
      progress: 100,
      message: 'Video generation complete!',
    })

    return NextResponse.json({
      prompt,
      video: videoBase64,
      statusUpdates,
    })
  } catch (error) {
    console.error('Video generation API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate video' },
      { status: 500 }
    )
  }
}
