import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

interface AgentMessage {
  agent: string
  role: string
  content: string
  timestamp: number
}

export async function POST(request: NextRequest) {
  try {
    const { task } = await request.json()

    if (!task) {
      return NextResponse.json({ error: 'Task is required' }, { status: 400 })
    }

    const zai = await ZAI.create()
    const conversation: AgentMessage[] = []
    let sharedContext = ''

    // Agent 1: Researcher
    conversation.push({
      agent: 'Researcher',
      role: 'Research Specialist',
      content: `Starting research on: "${task}"...`,
      timestamp: Date.now(),
    })

    const searchResult = await zai.functions.invoke('web_search', {
      query: task,
      num: 5,
    })
    const searchData = searchResult as Array<{
      name: string
      snippet: string
    }>
    const researchSummary = searchData.map((r) => r.snippet).join(' ')
    sharedContext = `Research findings: ${researchSummary}`

    conversation.push({
      agent: 'Researcher',
      role: 'Research Specialist',
      content: `Found ${searchData.length} relevant sources. Key findings extracted.`,
      timestamp: Date.now(),
    })

    // Agent 2: Writer
    conversation.push({
      agent: 'Writer',
      role: 'Content Creator',
      content: 'Receiving research from Researcher... Beginning content creation...',
      timestamp: Date.now(),
    })

    const writerCompletion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content:
            'You are a skilled content writer. Create engaging content based on research.',
        },
        {
          role: 'user',
          content: `Based on this research, write content about "${task}":\n\n${sharedContext}\n\nWrite a 300-word engaging piece.`,
        },
      ],
    })
    const draft = writerCompletion.choices[0]?.message?.content || ''
    sharedContext += `\n\nDraft content: ${draft}`

    conversation.push({
      agent: 'Writer',
      role: 'Content Creator',
      content: `Draft completed (${draft.split(' ').length} words). Sending to Editor...`,
      timestamp: Date.now(),
    })

    // Agent 3: Editor
    conversation.push({
      agent: 'Editor',
      role: 'Quality Controller',
      content: 'Receiving draft from Writer... Beginning review...',
      timestamp: Date.now(),
    })

    const editorCompletion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content:
            'You are an editor. Polish and improve content while maintaining its essence.',
        },
        {
          role: 'user',
          content: `Edit and improve this content:\n\n${draft}\n\nMake it more engaging and polished.`,
        },
      ],
    })
    const finalContent = editorCompletion.choices[0]?.message?.content || ''

    conversation.push({
      agent: 'Editor',
      role: 'Quality Controller',
      content: 'Content polished and finalized. Ready for delivery.',
      timestamp: Date.now(),
    })

    // Agent 4: Designer
    conversation.push({
      agent: 'Designer',
      role: 'Visual Specialist',
      content: 'Analyzing content for visual recommendations...',
      timestamp: Date.now(),
    })

    const designerCompletion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content:
            'You are a visual designer. Suggest image concepts for content.',
        },
        {
          role: 'user',
          content: `Suggest 3 visual concepts/images that would accompany this content:\n\n${finalContent.substring(0, 300)}...`,
        },
      ],
    })
    const visualSuggestions =
      designerCompletion.choices[0]?.message?.content || ''

    conversation.push({
      agent: 'Designer',
      role: 'Visual Specialist',
      content: 'Visual recommendations prepared.',
      timestamp: Date.now(),
    })

    return NextResponse.json({
      success: true,
      conversation,
      finalContent,
      visualSuggestions,
      searchResults: searchData,
    })
  } catch (error) {
    console.error('Agents API error:', error)
    return NextResponse.json(
      { error: 'Failed to orchestrate agents' },
      { status: 500 }
    )
  }
}
