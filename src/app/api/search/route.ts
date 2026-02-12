import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

interface SearchResult {
  url: string
  name: string
  snippet: string
  host_name: string
  favicon: string
  rank: number
  date: string
}

export async function POST(request: NextRequest) {
  try {
    const { query, num } = await request.json()

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    const zai = await ZAI.create()

    // Use the web_search function from the SDK
    const searchResult = await zai.functions.invoke('web_search', {
      query,
      num: num || 10,
    })

    const results = searchResult as SearchResult[]

    return NextResponse.json({ results })
  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json(
      { error: 'Failed to perform search' },
      { status: 500 }
    )
  }
}
