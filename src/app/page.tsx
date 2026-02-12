'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageSquare, Image, Eye, Mic, Search, Home, Sparkles,
  Send, Copy, Trash2, Download, Upload, X, Play, Pause,
  Volume2, ExternalLink, Check, Loader2,
  Bot, User, Zap, Globe, FileAudio, ImageIcon, Wand2,
  Factory, Users, Film, Presentation, Layers,
  ChevronRight, FileText, Music, Video, Palette,
  Settings, RefreshCw, Maximize2, Minimize2, Info
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

// ==================== TYPES ====================
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface GeneratedImage {
  id: string
  prompt: string
  base64: string
  size: string
  timestamp: Date
}

interface SearchResult {
  url: string
  name: string
  snippet: string
  host_name: string
  favicon: string
  rank: number
  date: string
}

interface PipelineStep {
  step: number
  name: string
  status: 'pending' | 'running' | 'completed' | 'error'
  output?: string
  data?: string
}

interface AgentMessage {
  agent: string
  role: string
  message: string
  timestamp: number
}

interface Scene {
  id: number
  description: string
  narration: string
  image?: string
  audio?: string
}

interface Slide {
  id: number
  title: string
  content: string
  bulletPoints: string[]
  speakerNotes: string
  image?: string
}

interface SessionStats {
  messagesCount: number
  imagesGenerated: number
  searchesPerformed: number
  ttsGenerated: number
  analysesPerformed: number
  pipelinesRun: number
  presentationsCreated: number
  videosCreated: number
}

// ==================== PARTICLES COMPONENT ====================
function Particles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: i % 3 === 0 ? 'large' : i % 2 === 0 ? 'medium' : 'small',
    left: Math.random() * 100,
    delay: Math.random() * 25,
    duration: 20 + Math.random() * 15,
    color: i % 4 === 0 ? 'rgba(168, 85, 247, 0.6)' :
           i % 4 === 1 ? 'rgba(34, 211, 238, 0.6)' :
           i % 4 === 2 ? 'rgba(244, 114, 182, 0.5)' : 'rgba(52, 211, 153, 0.5)'
  }))

  return (
    <div className="particles">
      {particles.map(p => (
        <div
          key={p.id}
          className={cn('particle', `particle-${p.size}`)}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            background: p.color
          }}
        />
      ))}
    </div>
  )
}

// ==================== DASHBOARD TAB ====================
function DashboardTab({ stats }: { stats: SessionStats }) {
  const proFeatures = [
    { icon: Factory, title: 'Content Pipeline', desc: 'One prompt, complete content', color: 'from-purple-500 to-pink-500', tab: 'pipeline' },
    { icon: Users, title: 'Agent Orchestrator', desc: 'AI agents collaborating', color: 'from-cyan-500 to-blue-500', tab: 'agents' },
    { icon: Film, title: 'Story Video', desc: 'Concept to video', color: 'from-green-500 to-emerald-500', tab: 'story-video' },
    { icon: Presentation, title: 'Presentation Studio', desc: 'Auto-generate slides', color: 'from-orange-500 to-yellow-500', tab: 'presentation' },
    { icon: Layers, title: 'Multi-Modal Studio', desc: 'All AI in one place', color: 'from-rose-500 to-red-500', tab: 'multimodal' },
  ]

  const basicFeatures = [
    { icon: MessageSquare, title: 'AI Chat', desc: 'Smart conversations', color: 'from-violet-500 to-purple-500', tab: 'chat' },
    { icon: ImageIcon, title: 'Image Generation', desc: 'Create stunning visuals', color: 'from-cyan-500 to-teal-500', tab: 'image-gen' },
    { icon: Eye, title: 'Image Analysis', desc: 'Understand any image', color: 'from-emerald-500 to-green-500', tab: 'image-analysis' },
    { icon: FileAudio, title: 'Text to Speech', desc: 'Natural voice synthesis', color: 'from-amber-500 to-orange-500', tab: 'tts' },
    { icon: Globe, title: 'Web Search', desc: 'Search the internet', color: 'from-pink-500 to-rose-500', tab: 'search' },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4"
      >
        <div className="relative inline-block">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-2">
            NEXUS AI
          </h1>
          <h2 className="text-3xl md:text-4xl font-light text-white/80">
            Creative Suite Pro
          </h2>
          <motion.div
            className="absolute -inset-4 bg-purple-500/20 blur-3xl rounded-full"
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </div>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          The ultimate AI-powered creative workstation. Generate content, orchestrate AI agents,
          create videos, build presentations, and harness all AI capabilities in one stunning interface.
        </p>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'Messages', value: stats.messagesCount, icon: MessageSquare },
          { label: 'Images', value: stats.imagesGenerated, icon: Image },
          { label: 'Searches', value: stats.searchesPerformed, icon: Search },
          { label: 'TTS', value: stats.ttsGenerated, icon: Mic },
          { label: 'Analyses', value: stats.analysesPerformed, icon: Eye },
          { label: 'Pipelines', value: stats.pipelinesRun, icon: Factory },
          { label: 'Slides', value: stats.presentationsCreated, icon: Presentation },
          { label: 'Videos', value: stats.videosCreated, icon: Film },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="glass-card border-0 card-hover">
              <CardContent className="p-3 text-center">
                <stat.icon className="w-5 h-5 mx-auto mb-1 text-purple-400" />
                <div className="text-xl font-bold glow-text-purple">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* PRO Features */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-yellow-400" />
          <h3 className="text-lg font-semibold gradient-text">PRO Features</h3>
        </div>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          {proFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <Card className="glass-card border-0 card-hover cursor-pointer h-full sleek-border">
                <CardContent className="p-5 text-center">
                  <div className={`w-14 h-14 mx-auto mb-3 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center glow-purple`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Basic Features */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg font-semibold">Core Tools</h3>
        </div>
        <div className="grid md:grid-cols-5 gap-4">
          {basicFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.05 }}
            >
              <Card className="glass-card border-0 card-hover cursor-pointer h-full">
                <CardContent className="p-4 text-center">
                  <div className={`w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-medium text-sm">{feature.title}</h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Badge */}
      <div className="flex justify-center">
        <motion.div
          className="glass-card rounded-full px-8 py-4 flex items-center gap-4 pulse-glow"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles className="w-6 h-6 text-cyan-400" />
          <span className="font-medium">Powered by Advanced Multi-Modal AI</span>
          <Zap className="w-6 h-6 text-yellow-400" />
        </motion.div>
      </div>
    </div>
  )
}

// ==================== CONTENT PIPELINE TAB ====================
function PipelineTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [topic, setTopic] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [steps, setSteps] = useState<PipelineStep[]>([])
  const [article, setArticle] = useState('')
  const [image, setImage] = useState('')
  const [audio, setAudio] = useState('')
  const [activeView, setActiveView] = useState<'article' | 'image' | 'audio'>('article')

  const topicSuggestions = [
    'The Future of Space Travel',
    'How AI is Transforming Healthcare',
    'The Rise of Sustainable Energy',
    'Quantum Computing Explained',
    'The History of Ancient Civilizations',
  ]

  const runPipeline = async () => {
    if (!topic.trim() || isRunning) return

    setIsRunning(true)
    setSteps([])
    setArticle('')
    setImage('')
    setAudio('')

    try {
      const response = await fetch('/api/pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      })

      const data = await response.json()

      if (data.steps) {
        setSteps(data.steps)
        setArticle(data.article || '')
        setImage(data.image || '')
        setAudio(data.audio || '')
        setStats(s => ({ ...s, pipelinesRun: s.pipelinesRun + 1 }))
      }
    } catch (error) {
      console.error('Pipeline error:', error)
    } finally {
      setIsRunning(false)
    }
  }

  const downloadContent = (type: 'article' | 'image' | 'audio') => {
    const timestamp = Date.now()
    if (type === 'article' && article) {
      const blob = new Blob([article], { type: 'text/markdown' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `article-${timestamp}.md`
      a.click()
    } else if (type === 'image' && image) {
      const a = document.createElement('a')
      a.href = `data:image/png;base64,${image}`
      a.download = `hero-${timestamp}.png`
      a.click()
    } else if (type === 'audio' && audio) {
      const a = document.createElement('a')
      a.href = `data:audio/wav;base64,${audio}`
      a.download = `narration-${timestamp}.wav`
      a.click()
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center glow-purple">
          <Factory className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold gradient-text">AI Content Pipeline</h2>
          <p className="text-muted-foreground">One prompt creates complete multi-media content</p>
        </div>
      </div>

      {/* Input Section */}
      <Card className="glass-card border-0 sleek-border">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Topic / Subject</label>
              <Textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter a topic to generate content about..."
                className="glass-card border-0 resize-none text-lg"
                rows={2}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {topicSuggestions.slice(0, 3).map(s => (
                <Button
                  key={s}
                  variant="outline"
                  size="sm"
                  onClick={() => setTopic(s)}
                  className="glass-card border-0"
                >
                  {s}
                </Button>
              ))}
            </div>

            <Button
              onClick={runPipeline}
              disabled={!topic.trim() || isRunning}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 btn-glow h-12 text-lg"
            >
              {isRunning ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Pipeline Running...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 mr-2" />
                  Generate Content Pipeline
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Steps Visualization */}
      {steps.length > 0 && (
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-purple-400" />
              Pipeline Progress
            </h3>
            <div className="flex items-center justify-between">
              {steps.map((step, i) => (
                <div key={step.step} className="flex items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className={cn(
                      'w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500',
                      step.status === 'completed' && 'step-completed',
                      step.status === 'running' && 'step-active animate-pulse',
                      step.status === 'pending' && 'step-pending',
                      step.status === 'error' && 'bg-red-500/20 border-2 border-red-500'
                    )}
                  >
                    {step.status === 'completed' ? <Check className="w-5 h-5" /> :
                     step.status === 'running' ? <Loader2 className="w-5 h-5 animate-spin" /> :
                     step.status === 'error' ? <X className="w-5 h-5 text-red-400" /> :
                     step.step}
                  </motion.div>
                  {i < steps.length - 1 && (
                    <div className={cn(
                      'w-12 h-0.5 mx-1 transition-all duration-500',
                      steps[i + 1]?.status !== 'pending' ? 'bg-gradient-to-r from-purple-500 to-cyan-500' : 'bg-white/10'
                    )} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3 text-xs text-muted-foreground">
              {steps.map(step => (
                <div key={step.step} className="text-center w-16">
                  <div className="font-medium">{step.name}</div>
                  {step.output && <div className="truncate opacity-60">{step.output}</div>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Output Section */}
      {(article || image || audio) && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Preview Panel */}
          <Card className="glass-card border-0">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                {[
                  { id: 'article', icon: FileText, label: 'Article' },
                  { id: 'image', icon: Image, label: 'Image' },
                  { id: 'audio', icon: Volume2, label: 'Audio' },
                ].map(tab => (
                  <Button
                    key={tab.id}
                    variant={activeView === tab.id ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setActiveView(tab.id as typeof activeView)}
                    className={cn(activeView === tab.id && 'bg-gradient-to-r from-purple-500 to-pink-500')}
                  >
                    <tab.icon className="w-4 h-4 mr-1" />
                    {tab.label}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                {activeView === 'article' && (
                  <div className="prose prose-invert prose-sm max-w-none">
                    {article ? (
                      <div className="whitespace-pre-wrap">{article}</div>
                    ) : (
                      <div className="text-center text-muted-foreground py-12">
                        <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
                        <p>Article will appear here</p>
                      </div>
                    )}
                  </div>
                )}
                {activeView === 'image' && (
                  <div className="aspect-video rounded-lg overflow-hidden bg-black/20">
                    {image ? (
                      <img
                        src={`data:image/png;base64,${image}`}
                        alt="Generated hero"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <div className="text-center">
                          <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
                          <p>Hero image will appear here</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {activeView === 'audio' && (
                  <div className="flex flex-col items-center justify-center h-full py-12">
                    {audio ? (
                      <>
                        <div className="w-full max-w-md">
                          <div className="audio-waveform mb-4 justify-center">
                            {Array.from({ length: 20 }, (_, i) => (
                              <div
                                key={i}
                                className="audio-waveform-bar"
                                style={{ animationDelay: `${i * 0.05}s` }}
                              />
                            ))}
                          </div>
                          <audio
                            controls
                            className="w-full"
                            src={`data:audio/wav;base64,${audio}`}
                          />
                        </div>
                      </>
                    ) : (
                      <div className="text-center text-muted-foreground">
                        <Volume2 className="w-12 h-12 mx-auto mb-3 opacity-30" />
                        <p>Audio narration will appear here</p>
                      </div>
                    )}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Download Panel */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Download className="w-5 h-5 text-cyan-400" />
                Download Outputs
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={() => downloadContent('article')}
                disabled={!article}
                variant="outline"
                className="w-full glass-card border-0 h-14 justify-start"
              >
                <FileText className="w-5 h-5 mr-3 text-purple-400" />
                <div className="text-left">
                  <div className="font-medium">Download Article</div>
                  <div className="text-xs text-muted-foreground">Markdown format</div>
                </div>
                <Download className="w-4 h-4 ml-auto" />
              </Button>

              <Button
                onClick={() => downloadContent('image')}
                disabled={!image}
                variant="outline"
                className="w-full glass-card border-0 h-14 justify-start"
              >
                <ImageIcon className="w-5 h-5 mr-3 text-cyan-400" />
                <div className="text-left">
                  <div className="font-medium">Download Hero Image</div>
                  <div className="text-xs text-muted-foreground">PNG format</div>
                </div>
                <Download className="w-4 h-4 ml-auto" />
              </Button>

              <Button
                onClick={() => downloadContent('audio')}
                disabled={!audio}
                variant="outline"
                className="w-full glass-card border-0 h-14 justify-start"
              >
                <Volume2 className="w-5 h-5 mr-3 text-pink-400" />
                <div className="text-left">
                  <div className="font-medium">Download Narration</div>
                  <div className="text-xs text-muted-foreground">WAV format</div>
                </div>
                <Download className="w-4 h-4 ml-auto" />
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

// ==================== AGENT ORCHESTRATOR TAB ====================
function AgentsTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [task, setTask] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [messages, setMessages] = useState<AgentMessage[]>([])
  const [finalOutput, setFinalOutput] = useState('')

  const agents = [
    { name: 'Researcher', role: 'Gathers information', color: 'from-blue-500 to-cyan-500', avatar: '🔍' },
    { name: 'Writer', role: 'Creates content', color: 'from-purple-500 to-pink-500', avatar: '✍️' },
    { name: 'Editor', role: 'Refines output', color: 'from-green-500 to-emerald-500', avatar: '📝' },
    { name: 'Designer', role: 'Visual concepts', color: 'from-orange-500 to-yellow-500', avatar: '🎨' },
  ]

  const runAgents = async () => {
    if (!task.trim() || isRunning) return

    setIsRunning(true)
    setMessages([])
    setFinalOutput('')

    try {
      const response = await fetch('/api/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task }),
      })

      const data = await response.json()

      if (data.messages) {
        // Animate messages appearing
        for (let i = 0; i < data.messages.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 300))
          setMessages(prev => [...prev, data.messages[i]])
        }
        setFinalOutput(data.finalOutput || '')
        setStats(s => ({ ...s, pipelinesRun: s.pipelinesRun + 1 }))
      }
    } catch (error) {
      console.error('Agents error:', error)
    } finally {
      setIsRunning(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center glow-cyan">
          <Users className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold gradient-text-alt">AI Agent Orchestrator</h2>
          <p className="text-muted-foreground">Watch AI agents collaborate on your task</p>
        </div>
      </div>

      {/* Agent Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        {agents.map((agent, i) => (
          <motion.div
            key={agent.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass-card border-0 card-hover">
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2">{agent.avatar}</div>
                <div className={`w-10 h-10 mx-auto rounded-full bg-gradient-to-br ${agent.color} flex items-center justify-center mb-2`}>
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold">{agent.name}</h3>
                <p className="text-xs text-muted-foreground">{agent.role}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Task Input */}
      <Card className="glass-card border-0 sleek-border">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Task for Agents</label>
              <Textarea
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter a task for the AI agents to collaborate on..."
                className="glass-card border-0 resize-none"
                rows={3}
              />
            </div>

            <Button
              onClick={runAgents}
              disabled={!task.trim() || isRunning}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 btn-glow h-12"
            >
              {isRunning ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Agents Working...
                </>
              ) : (
                <>
                  <Users className="w-5 h-5 mr-2" />
                  Start Collaboration
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Conversation Log */}
      {messages.length > 0 && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-cyan-400" />
                Agent Conversation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-4">
                  <AnimatePresence>
                    {messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={cn(
                          'p-3 rounded-xl',
                          msg.agent === 'Researcher' && 'bg-blue-500/10 border border-blue-500/20',
                          msg.agent === 'Writer' && 'bg-purple-500/10 border border-purple-500/20',
                          msg.agent === 'Editor' && 'bg-green-500/10 border border-green-500/20',
                          msg.agent === 'Designer' && 'bg-orange-500/10 border border-orange-500/20'
                        )}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm">{msg.agent}</span>
                          <Badge variant="outline" className="text-xs">{msg.role}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{msg.message}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Final Output
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                {finalOutput ? (
                  <div className="prose prose-invert prose-sm max-w-none">
                    <div className="whitespace-pre-wrap">{finalOutput}</div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <Bot className="w-12 h-12 mx-auto mb-3 opacity-30" />
                      <p>Final output will appear here</p>
                    </div>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

// ==================== STORY VIDEO TAB ====================
function StoryVideoTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [concept, setConcept] = useState('')
  const [sceneCount, setSceneCount] = useState(4)
  const [isRunning, setIsRunning] = useState(false)
  const [scenes, setScenes] = useState<Scene[]>([])
  const [video, setVideo] = useState('')
  const [progress, setProgress] = useState(0)

  const conceptSuggestions = [
    'A robot discovers emotions',
    'The last dragon on Earth',
    'A journey through a magical forest',
    'An AI learns to paint',
    'Time travelers meet in ancient Egypt',
  ]

  const generateStory = async () => {
    if (!concept.trim() || isRunning) return

    setIsRunning(true)
    setScenes([])
    setVideo('')
    setProgress(0)

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + 5, 90))
    }, 500)

    try {
      const response = await fetch('/api/story-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concept, sceneCount }),
      })

      const data = await response.json()

      if (data.scenes) {
        setScenes(data.scenes)
        setVideo(data.video || '')
        setProgress(100)
        setStats(s => ({ ...s, videosCreated: s.videosCreated + 1 }))
      }
    } catch (error) {
      console.error('Story video error:', error)
    } finally {
      clearInterval(progressInterval)
      setIsRunning(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center glow-green">
          <Film className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold gradient-text-cool">Story Video Generator</h2>
          <p className="text-muted-foreground">Transform concepts into visual stories</p>
        </div>
      </div>

      {/* Input Section */}
      <Card className="glass-card border-0 sleek-border">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Story Concept</label>
                <Textarea
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  placeholder="Enter a story concept..."
                  className="glass-card border-0 resize-none"
                  rows={3}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {conceptSuggestions.slice(0, 3).map(s => (
                  <Button
                    key={s}
                    variant="outline"
                    size="sm"
                    onClick={() => setConcept(s)}
                    className="glass-card border-0"
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Number of Scenes: {sceneCount}</label>
                <Slider
                  value={[sceneCount]}
                  onValueChange={(v) => setSceneCount(v[0])}
                  min={2}
                  max={6}
                  step={1}
                  className="w-full"
                />
              </div>

              <Button
                onClick={generateStory}
                disabled={!concept.trim() || isRunning}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 btn-glow h-12"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creating Story... {progress}%
                  </>
                ) : (
                  <>
                    <Film className="w-5 h-5 mr-2" />
                    Generate Story Video
                  </>
                )}
              </Button>

              {isRunning && (
                <Progress value={progress} className="h-2" />
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scenes Grid */}
      {scenes.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Layers className="w-5 h-5 text-green-400" />
            Story Scenes
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {scenes.map((scene, i) => (
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="glass-card border-0 card-hover overflow-hidden">
                  <div className="aspect-video bg-black/30 relative">
                    {scene.image ? (
                      <img
                        src={`data:image/png;base64,${scene.image}`}
                        alt={`Scene ${scene.id}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-muted-foreground opacity-30" />
                      </div>
                    )}
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-black/50">Scene {scene.id}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <p className="text-xs text-muted-foreground line-clamp-2">{scene.narration}</p>
                    {scene.audio && (
                      <audio
                        controls
                        className="w-full mt-2 h-8"
                        src={`data:audio/wav;base64,${scene.audio}`}
                      />
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Video Preview */}
      {video && (
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Video className="w-5 h-5 text-green-400" />
              Generated Video
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="video-container aspect-video rounded-lg overflow-hidden">
              <video
                controls
                className="w-full h-full"
                src={`data:video/mp4;base64,${video}`}
              />
            </div>
            <Button
              onClick={() => {
                const a = document.createElement('a')
                a.href = `data:video/mp4;base64,${video}`
                a.download = `story-${Date.now()}.mp4`
                a.click()
              }}
              variant="outline"
              className="w-full mt-4 glass-card border-0"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Video
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// ==================== PRESENTATION STUDIO TAB ====================
function PresentationTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [topic, setTopic] = useState('')
  const [slideCount, setSlideCount] = useState(6)
  const [theme, setTheme] = useState('gradient')
  const [isRunning, setIsRunning] = useState(false)
  const [slides, setSlides] = useState<Slide[]>([])
  const [currentSlide, setCurrentSlide] = useState(0)

  const topicSuggestions = [
    'Introduction to Machine Learning',
    'The Future of Remote Work',
    'Sustainable Business Practices',
    'Digital Marketing Strategies',
    'Leadership in the Modern Era',
  ]

  const generatePresentation = async () => {
    if (!topic.trim() || isRunning) return

    setIsRunning(true)
    setSlides([])
    setCurrentSlide(0)

    try {
      const response = await fetch('/api/presentation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, slideCount, theme }),
      })

      const data = await response.json()

      if (data.slides) {
        setSlides(data.slides)
        setStats(s => ({ ...s, presentationsCreated: s.presentationsCreated + data.slides.length }))
      }
    } catch (error) {
      console.error('Presentation error:', error)
    } finally {
      setIsRunning(false)
    }
  }

  const downloadPresentation = () => {
    const content = slides.map(s => `
## ${s.title}

${s.content}

${s.bulletPoints.map((bp: string) => `• ${bp}`).join('\n')}

---
Speaker Notes: ${s.speakerNotes}
    `).join('\n\n')

    const blob = new Blob([`# ${topic}\n\n${content}`], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `presentation-${Date.now()}.md`
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center glow-orange">
          <Presentation className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold gradient-text-warm">AI Presentation Studio</h2>
          <p className="text-muted-foreground">Auto-generate professional presentations</p>
        </div>
      </div>

      {/* Input Section */}
      <Card className="glass-card border-0 sleek-border">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Presentation Topic</label>
                <Textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter a topic for your presentation..."
                  className="glass-card border-0 resize-none"
                  rows={2}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {topicSuggestions.slice(0, 3).map(s => (
                  <Button
                    key={s}
                    variant="outline"
                    size="sm"
                    onClick={() => setTopic(s)}
                    className="glass-card border-0"
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Slides: {slideCount}</label>
                <Slider
                  value={[slideCount]}
                  onValueChange={(v) => setSlideCount(v[0])}
                  min={4}
                  max={10}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Theme</label>
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger className="glass-card border-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-0">
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="gradient">Gradient</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generatePresentation}
                disabled={!topic.trim() || isRunning}
                className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 btn-glow h-12"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5 mr-2" />
                    Generate Presentation
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Slides Preview */}
      {slides.length > 0 && (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Slide Thumbnails */}
          <Card className="glass-card border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Slides ({slides.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="grid grid-cols-2 gap-2">
                  {slides.map((slide, i) => (
                    <div
                      key={slide.id}
                      onClick={() => setCurrentSlide(i)}
                      className={cn(
                        'aspect-video rounded-lg overflow-hidden cursor-pointer transition-all',
                        currentSlide === i ? 'ring-2 ring-orange-500' : 'opacity-60 hover:opacity-100'
                      )}
                    >
                      <div className="slide-container w-full h-full p-2">
                        {slide.image ? (
                          <img
                            src={`data:image/png;base64,${slide.image}`}
                            alt={slide.title}
                            className="w-full h-full object-cover rounded"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-center p-1">
                            {slide.title}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Current Slide Preview */}
          <Card className="glass-card border-0 lg:col-span-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">
                  Slide {currentSlide + 1} of {slides.length}
                </CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={currentSlide === 0}
                    onClick={() => setCurrentSlide(p => p - 1)}
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={currentSlide === slides.length - 1}
                    onClick={() => setCurrentSlide(p => p + 1)}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="slide-container aspect-video rounded-xl overflow-hidden p-8 relative">
                {slides[currentSlide]?.image && (
                  <img
                    src={`data:image/png;base64,${slides[currentSlide].image}`}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                )}
                <div className="relative z-10 h-full flex flex-col justify-center">
                  <h2 className="text-2xl font-bold mb-4 gradient-text">
                    {slides[currentSlide]?.title}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    {slides[currentSlide]?.content}
                  </p>
                  <ul className="space-y-2">
                    {slides[currentSlide]?.bulletPoints.map((bp, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        {bp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Speaker Notes */}
              <div className="mt-4 p-4 bg-black/20 rounded-lg">
                <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  Speaker Notes
                </div>
                <p className="text-sm">{slides[currentSlide]?.speakerNotes}</p>
              </div>

              <Button
                onClick={downloadPresentation}
                variant="outline"
                className="w-full mt-4 glass-card border-0"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Presentation
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

// ==================== MULTI-MODAL STUDIO TAB ====================
function MultiModalTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  // Chat state
  const [messages, setMessages] = useState<Message[]>([])
  const [chatInput, setChatInput] = useState('')
  const [isChatLoading, setIsChatLoading] = useState(false)

  // Image generation state
  const [imagePrompt, setImagePrompt] = useState('')
  const [generatedImage, setGeneratedImage] = useState('')
  const [isImageLoading, setIsImageLoading] = useState(false)

  // TTS state
  const [ttsText, setTtsText] = useState('')
  const [ttsAudio, setTtsAudio] = useState('')
  const [isTTSLoading, setIsTTSLoading] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Shared context
  const [sharedContext, setSharedContext] = useState('')

  const chatScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async () => {
    if (!chatInput.trim() || isChatLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: chatInput,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setChatInput('')
    setIsChatLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content })),
          systemPrompt: 'You are a creative AI assistant. You can help with various tasks including discussing images, generating content, and more.',
        }),
      })

      const data = await response.json()

      if (data.content) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.content,
          timestamp: new Date(),
        }
        setMessages(prev => [...prev, assistantMessage])
        setStats(s => ({ ...s, messagesCount: s.messagesCount + 2 }))
      }
    } catch (error) {
      console.error('Chat error:', error)
    } finally {
      setIsChatLoading(false)
    }
  }

  const generateImage = async () => {
    if (!imagePrompt.trim() || isImageLoading) return

    setIsImageLoading(true)
    try {
      const response = await fetch('/api/image/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: imagePrompt, size: '1024x1024' }),
      })

      const data = await response.json()

      if (data.base64) {
        setGeneratedImage(data.base64)
        setSharedContext(`Generated image: ${imagePrompt}`)
        setStats(s => ({ ...s, imagesGenerated: s.imagesGenerated + 1 }))
      }
    } catch (error) {
      console.error('Image generation error:', error)
    } finally {
      setIsImageLoading(false)
    }
  }

  const generateTTS = async () => {
    if (!ttsText.trim() || isTTSLoading) return

    setIsTTSLoading(true)
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: ttsText, speed: 1.0 }),
      })

      const data = await response.json()

      if (data.audio) {
        setTtsAudio(data.audio)
        setStats(s => ({ ...s, ttsGenerated: s.ttsGenerated + 1 }))
      }
    } catch (error) {
      console.error('TTS error:', error)
    } finally {
      setIsTTSLoading(false)
    }
  }

  const narrateImage = async () => {
    if (!generatedImage) return

    const narrationText = `This image shows: ${sharedContext || 'a generated image'}`
    setTtsText(narrationText)
    setIsTTSLoading(true)

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: narrationText, speed: 1.0 }),
      })

      const data = await response.json()

      if (data.audio) {
        setTtsAudio(data.audio)
        setStats(s => ({ ...s, ttsGenerated: s.ttsGenerated + 1 }))
      }
    } catch (error) {
      console.error('TTS error:', error)
    } finally {
      setIsTTSLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-red-500 flex items-center justify-center glow-pink">
          <Layers className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold gradient-text">Multi-Modal Studio</h2>
          <p className="text-muted-foreground">All AI capabilities working together</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat Panel */}
        <Card className="glass-card border-0 flex flex-col">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-sm">AI Chat</CardTitle>
                <CardDescription className="text-xs">Conversational AI</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 h-[350px]" ref={chatScrollRef}>
              <div className="space-y-3 pr-2">
                {messages.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    <Bot className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p>Start a conversation</p>
                  </div>
                )}
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'flex gap-2',
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    <div
                      className={cn(
                        'max-w-[85%] rounded-xl px-3 py-2 text-sm',
                        message.role === 'user'
                          ? 'bg-purple-500/20 border border-purple-500/30'
                          : 'glass-card'
                      )}
                    >
                      {message.content}
                    </div>
                  </motion.div>
                ))}
                {isChatLoading && (
                  <div className="flex gap-2">
                    <div className="glass-card rounded-xl px-3 py-2">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            <div className="flex gap-2 mt-3">
              <Input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type message..."
                className="glass-card border-0 flex-1"
              />
              <Button
                onClick={sendMessage}
                disabled={!chatInput.trim() || isChatLoading}
                size="icon"
                className="bg-gradient-to-r from-violet-500 to-purple-500"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Image Panel */}
        <Card className="glass-card border-0 flex flex-col">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                <ImageIcon className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-sm">Image Generation</CardTitle>
                <CardDescription className="text-xs">Create visuals</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="aspect-square rounded-xl bg-black/20 overflow-hidden mb-3">
              {generatedImage ? (
                <motion.img
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={`data:image/png;base64,${generatedImage}`}
                  alt="Generated"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <ImageIcon className="w-10 h-10 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">Image will appear here</p>
                  </div>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input
                  value={imagePrompt}
                  onChange={(e) => setImagePrompt(e.target.value)}
                  placeholder="Describe image..."
                  className="glass-card border-0 flex-1"
                />
                <Button
                  onClick={generateImage}
                  disabled={!imagePrompt.trim() || isImageLoading}
                  size="icon"
                  className="bg-gradient-to-r from-cyan-500 to-teal-500"
                >
                  {isImageLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                </Button>
              </div>
              {generatedImage && (
                <Button
                  onClick={narrateImage}
                  variant="outline"
                  size="sm"
                  className="w-full glass-card border-0"
                >
                  <Volume2 className="w-3 h-3 mr-1" />
                  Narrate Image
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* TTS Panel */}
        <Card className="glass-card border-0 flex flex-col">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                <Volume2 className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-sm">Text to Speech</CardTitle>
                <CardDescription className="text-xs">Voice synthesis</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="flex-1 flex items-center justify-center mb-3">
              {ttsAudio ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full text-center"
                >
                  <div className="audio-waveform justify-center mb-4">
                    {Array.from({ length: 15 }, (_, i) => (
                      <div
                        key={i}
                        className="audio-waveform-bar"
                        style={{ animationDelay: `${i * 0.05}s` }}
                      />
                    ))}
                  </div>
                  <audio
                    ref={audioRef}
                    controls
                    className="w-full"
                    src={`data:audio/wav;base64,${ttsAudio}`}
                  />
                </motion.div>
              ) : (
                <div className="text-center text-muted-foreground">
                  <Volume2 className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Audio will appear here</p>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Textarea
                value={ttsText}
                onChange={(e) => setTtsText(e.target.value)}
                placeholder="Text to speak..."
                className="glass-card border-0 resize-none"
                rows={2}
              />
              <Button
                onClick={generateTTS}
                disabled={!ttsText.trim() || isTTSLoading}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500"
              >
                {isTTSLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 mr-2" />
                    Generate Speech
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shared Context */}
      {sharedContext && (
        <Card className="glass-card border-0">
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1">Shared Context</div>
            <p className="text-sm">{sharedContext}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// ==================== CHAT TAB ====================
function ChatTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [systemPrompt, setSystemPrompt] = useState('helpful')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const systemPrompts: Record<string, string> = {
    helpful: 'You are a helpful, friendly, and knowledgeable assistant.',
    creative: 'You are a creative writing assistant who helps with stories, poetry, and artistic content.',
    coder: 'You are an expert programmer who helps with coding, debugging, and technical questions.',
    professional: 'You are a professional business assistant who helps with formal communication and analysis.',
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content })),
          systemPrompt: systemPrompts[systemPrompt],
        }),
      })

      const data = await response.json()

      if (data.content) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.content,
          timestamp: new Date(),
        }
        setMessages(prev => [...prev, assistantMessage])
        setStats(s => ({ ...s, messagesCount: s.messagesCount + 2 }))
      }
    } catch (error) {
      console.error('Chat error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const copyMessage = async (content: string, id: string) => {
    await navigator.clipboard.writeText(content)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="h-[600px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold">AI Assistant</h2>
            <p className="text-xs text-muted-foreground">Always ready to help</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select value={systemPrompt} onValueChange={setSystemPrompt}>
            <SelectTrigger className="w-32 glass-card border-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass-card border-0">
              <SelectItem value="helpful">Helpful</SelectItem>
              <SelectItem value="creative">Creative</SelectItem>
              <SelectItem value="coder">Coder</SelectItem>
              <SelectItem value="professional">Professional</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon" onClick={() => setMessages([])} className="glass-card">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-purple-400 opacity-50" />
              <p className="text-muted-foreground">Start a conversation with the AI</p>
            </div>
          )}

          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                'flex gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              <div
                className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-3 message-bubble',
                  message.role === 'user'
                    ? 'bg-purple-500/20 border border-purple-500/30'
                    : 'glass-card'
                )}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-muted-foreground">
                    {message.timestamp.toLocaleTimeString()}
                  </span>
                  {message.role === 'assistant' && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => copyMessage(message.content, message.id)}
                    >
                      {copiedId === message.id ? (
                        <Check className="w-3 h-3 text-green-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </Button>
                  )}
                </div>
              </div>
              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </motion.div>
          ))}

          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="glass-card rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      <div className="mt-4 flex gap-2">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              sendMessage()
            }
          }}
          placeholder="Type your message..."
          className="glass-card border-0 resize-none"
          rows={1}
        />
        <Button
          onClick={sendMessage}
          disabled={!input.trim() || isLoading}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 btn-glow"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}

// ==================== IMAGE GENERATION TAB ====================
function ImageGenTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [prompt, setPrompt] = useState('')
  const [size, setSize] = useState('1024x1024')
  const [isLoading, setIsLoading] = useState(false)
  const [images, setImages] = useState<GeneratedImage[]>([])
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null)

  const sizes = [
    { value: '1024x1024', label: 'Square (1024x1024)' },
    { value: '768x1344', label: 'Portrait (768x1344)' },
    { value: '864x1152', label: 'Portrait (864x1152)' },
    { value: '1344x768', label: 'Landscape (1344x768)' },
    { value: '1152x864', label: 'Landscape (1152x864)' },
    { value: '1440x720', label: 'Wide (1440x720)' },
    { value: '720x1440', label: 'Tall (720x1440)' },
  ]

  const suggestions = [
    'A mystical forest with glowing mushrooms',
    'Cyberpunk city at night with neon lights',
    'A serene Japanese garden in autumn',
    'Abstract fluid art with vibrant colors',
  ]

  const generateImage = async () => {
    if (!prompt.trim() || isLoading) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/image/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, size }),
      })

      const data = await response.json()

      if (data.base64) {
        const newImage: GeneratedImage = {
          id: Date.now().toString(),
          prompt,
          base64: data.base64,
          size,
          timestamp: new Date(),
        }
        setImages(prev => [newImage, ...prev])
        setSelectedImage(newImage)
        setStats(s => ({ ...s, imagesGenerated: s.imagesGenerated + 1 }))
        setPrompt('')
      }
    } catch (error) {
      console.error('Image generation error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const downloadImage = (image: GeneratedImage) => {
    const link = document.createElement('a')
    link.href = `data:image/png;base64,${image.base64}`
    link.download = `nexus-ai-${image.id}.png`
    link.click()
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <Card className="glass-card border-0 sleek-border">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                <Wand2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-semibold">Image Generation</h2>
                <p className="text-xs text-muted-foreground">Create stunning AI art</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Prompt</label>
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the image you want to create..."
                className="glass-card border-0 resize-none"
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Size</label>
              <Select value={size} onValueChange={setSize}>
                <SelectTrigger className="glass-card border-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-card border-0">
                  {sizes.map(s => (
                    <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-wrap gap-2">
              {suggestions.map(s => (
                <Button key={s} variant="outline" size="sm" onClick={() => setPrompt(s)} className="glass-card border-0 text-xs">
                  {s}
                </Button>
              ))}
            </div>

            <Button
              onClick={generateImage}
              disabled={!prompt.trim() || isLoading}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 btn-glow"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Image
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {images.length > 0 && (
          <Card className="glass-card border-0">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Gallery ({images.length})</h3>
              <ScrollArea className="h-48">
                <div className="grid grid-cols-3 gap-2">
                  {images.map(img => (
                    <div
                      key={img.id}
                      onClick={() => setSelectedImage(img)}
                      className={cn(
                        'aspect-square rounded-lg overflow-hidden cursor-pointer gallery-item',
                        selectedImage?.id === img.id && 'ring-2 ring-purple-500'
                      )}
                    >
                      <img src={`data:image/png;base64,${img.base64}`} alt={img.prompt} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        )}
      </div>

      <Card className="glass-card border-0">
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Preview</h3>
          <div className="aspect-square rounded-xl bg-muted/20 flex items-center justify-center overflow-hidden">
            {selectedImage ? (
              <img src={`data:image/png;base64,${selectedImage.base64}`} alt={selectedImage.prompt} className="w-full h-full object-contain" />
            ) : (
              <div className="text-center text-muted-foreground">
                <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p>Generated image will appear here</p>
              </div>
            )}
          </div>
          {selectedImage && (
            <div className="mt-4 space-y-2">
              <p className="text-sm text-muted-foreground">{selectedImage.prompt}</p>
              <div className="flex gap-2">
                <Badge variant="secondary">{selectedImage.size}</Badge>
                <Badge variant="outline">{selectedImage.timestamp.toLocaleTimeString()}</Badge>
              </div>
              <Button onClick={() => downloadImage(selectedImage)} variant="outline" className="w-full glass-card border-0">
                <Download className="w-4 h-4 mr-2" />
                Download Image
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// ==================== IMAGE ANALYSIS TAB ====================
function ImageAnalysisTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [image, setImage] = useState<string | null>(null)
  const [question, setQuestion] = useState('')
  const [analysis, setAnalysis] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      processFile(file)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      processFile(file)
    }
  }

  const processFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const base64 = e.target?.result as string
      setImage(base64.split(',')[1])
    }
    reader.readAsDataURL(file)
  }

  const analyzeImage = async () => {
    if (!image || isLoading) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/image/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, question: question || 'Describe this image in detail.' }),
      })

      const data = await response.json()

      if (data.analysis) {
        setAnalysis(data.analysis)
        setStats(s => ({ ...s, analysesPerformed: s.analysesPerformed + 1 }))
      }
    } catch (error) {
      console.error('Analysis error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const clearImage = () => {
    setImage(null)
    setAnalysis('')
    setQuestion('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <Card className="glass-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-semibold">Image Analysis</h2>
                <p className="text-xs text-muted-foreground">AI-powered vision</p>
              </div>
            </div>

            <div
              className={cn(
                'rounded-xl p-8 text-center transition-all cursor-pointer drop-zone',
                isDragging && 'drag-over'
              )}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

              {image ? (
                <div className="relative">
                  <img src={`data:image/png;base64,${image}`} alt="Uploaded" className="max-h-64 mx-auto rounded-lg" />
                  <Button variant="destructive" size="icon" className="absolute top-2 right-2" onClick={(e) => { e.stopPropagation(); clearImage() }}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <Upload className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                  <p className="font-medium mb-2">Drop an image here</p>
                  <p className="text-sm text-muted-foreground">or click to browse</p>
                </>
              )}
            </div>

            <div className="mt-4 space-y-3">
              <Textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a question about the image (optional)"
                className="glass-card border-0 resize-none"
                rows={2}
              />
              <Button
                onClick={analyzeImage}
                disabled={!image || isLoading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 btn-glow"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-2" />
                    Analyze Image
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-0">
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Analysis Result</h3>
          <ScrollArea className="h-[400px]">
            {analysis ? (
              <div className="prose prose-invert prose-sm">
                <p className="whitespace-pre-wrap">{analysis}</p>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Eye className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p>Upload an image and click analyze</p>
                </div>
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}

// ==================== TTS TAB ====================
function TTSTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [text, setText] = useState('')
  const [speed, setSpeed] = useState([1.0])
  const [audioBase64, setAudioBase64] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const generateSpeech = async () => {
    if (!text.trim() || isLoading) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, speed: speed[0] }),
      })

      const data = await response.json()

      if (data.audio) {
        setAudioBase64(data.audio)
        setStats(s => ({ ...s, ttsGenerated: s.ttsGenerated + 1 }))
      }
    } catch (error) {
      console.error('TTS error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const downloadAudio = () => {
    if (!audioBase64) return
    const link = document.createElement('a')
    link.href = `data:audio/wav;base64,${audioBase64}`
    link.download = `nexus-ai-tts-${Date.now()}.wav`
    link.click()
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card className="glass-card border-0 sleek-border">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
              <Mic className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold">Text to Speech</h2>
              <p className="text-xs text-muted-foreground">Natural voice synthesis</p>
            </div>
          </div>

          <div className="space-y-4">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter the text you want to convert to speech..."
              className="glass-card border-0 resize-none"
              rows={6}
            />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <label className="font-medium">Speed</label>
                <span className="text-muted-foreground">{speed[0].toFixed(1)}x</span>
              </div>
              <Slider value={speed} onValueChange={setSpeed} min={0.5} max={2.0} step={0.1} className="w-full" />
            </div>

            <Button
              onClick={generateSpeech}
              disabled={!text.trim() || isLoading}
              className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 btn-glow"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 mr-2" />
                  Generate Speech
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {audioBase64 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
          <h3 className="font-semibold mb-4">Generated Audio</h3>
          <div className="bg-muted/20 rounded-xl p-4">
            <audio ref={audioRef} controls className="w-full" src={`data:audio/wav;base64,${audioBase64}`} />
          </div>
          <Button onClick={downloadAudio} variant="outline" className="w-full mt-4 glass-card border-0">
            <Download className="w-4 h-4 mr-2" />
            Download Audio
          </Button>
        </motion.div>
      )}
    </div>
  )
}

// ==================== WEB SEARCH TAB ====================
function WebSearchTab({ stats, setStats }: { stats: SessionStats; setStats: React.Dispatch<React.SetStateAction<SessionStats>> }) {
  const [query, setQuery] = useState('')
  const [numResults, setNumResults] = useState('10')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const search = async () => {
    if (!query.trim() || isLoading) return

    setIsLoading(true)
    setHasSearched(true)
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, num: parseInt(numResults) }),
      })

      const data = await response.json()

      if (data.results) {
        setResults(data.results)
        setStats(s => ({ ...s, searchesPerformed: s.searchesPerformed + 1 }))
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const copyResult = async (result: SearchResult) => {
    const text = `${result.name}\n${result.snippet}\n${result.url}`
    await navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-6">
      <Card className="glass-card border-0 sleek-border">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-500 flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold">Web Search</h2>
              <p className="text-xs text-muted-foreground">Search the internet</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()}
              placeholder="Search the web..."
              className="glass-card border-0"
            />
            <Select value={numResults} onValueChange={setNumResults}>
              <SelectTrigger className="w-20 glass-card border-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass-card border-0">
                {[5, 10, 15, 20].map(n => (
                  <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={search} disabled={!query.trim() || isLoading} className="bg-gradient-to-r from-rose-500 to-red-500 btn-glow">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>

      {hasSearched && (
        <div className="space-y-4">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="glass-card rounded-xl p-4">
                  <div className="shimmer h-5 w-3/4 rounded mb-2" />
                  <div className="shimmer h-4 w-full rounded mb-1" />
                  <div className="shimmer h-4 w-2/3 rounded" />
                </div>
              ))}
            </div>
          ) : results.length > 0 ? (
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-4">
                {results.map((result, i) => (
                  <motion.div
                    key={result.url}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="glass-card card-hover border-0 cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          {result.favicon && (
                            <img src={result.favicon} alt="" className="w-5 h-5 rounded mt-1" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                          )}
                          <div className="flex-1 min-w-0">
                            <a href={result.url} target="_blank" rel="noopener noreferrer" className="font-medium text-purple-400 hover:text-purple-300 flex items-center gap-1">
                              {result.name}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{result.snippet}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-muted-foreground truncate">{result.host_name}</span>
                              {result.date && <Badge variant="outline" className="text-xs">{result.date}</Badge>}
                              <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto" onClick={() => copyResult(result)}>
                                <Copy className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No results found</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ==================== MAIN APP ====================
export default function NexusAICreativeSuitePro() {
  const [activeTab, setActiveTab] = useState('home')
  const [stats, setStats] = useState<SessionStats>({
    messagesCount: 0,
    imagesGenerated: 0,
    searchesPerformed: 0,
    ttsGenerated: 0,
    analysesPerformed: 0,
    pipelinesRun: 0,
    presentationsCreated: 0,
    videosCreated: 0,
  })

  const proTabs = [
    { id: 'pipeline', label: 'Pipeline', icon: Factory },
    { id: 'agents', label: 'Agents', icon: Users },
    { id: 'story-video', label: 'Story Video', icon: Film },
    { id: 'presentation', label: 'Slides', icon: Presentation },
    { id: 'multimodal', label: 'Multi-Modal', icon: Layers },
  ]

  const coreTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'image-gen', label: 'Image Gen', icon: Image },
    { id: 'image-analysis', label: 'Analysis', icon: Eye },
    { id: 'tts', label: 'TTS', icon: Mic },
    { id: 'search', label: 'Search', icon: Search },
  ]

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home': return <DashboardTab stats={stats} />
      case 'pipeline': return <PipelineTab stats={stats} setStats={setStats} />
      case 'agents': return <AgentsTab stats={stats} setStats={setStats} />
      case 'story-video': return <StoryVideoTab stats={stats} setStats={setStats} />
      case 'presentation': return <PresentationTab stats={stats} setStats={setStats} />
      case 'multimodal': return <MultiModalTab stats={stats} setStats={setStats} />
      case 'chat': return <ChatTab stats={stats} setStats={setStats} />
      case 'image-gen': return <ImageGenTab stats={stats} setStats={setStats} />
      case 'image-analysis': return <ImageAnalysisTab stats={stats} setStats={setStats} />
      case 'tts': return <TTSTab stats={stats} setStats={setStats} />
      case 'search': return <WebSearchTab stats={stats} setStats={setStats} />
      default: return <DashboardTab stats={stats} />
    }
  }

  return (
    <div className="min-h-screen animated-gradient cyber-grid">
      <Particles />

      <div className="relative z-10 p-4 md:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-8 h-8 text-purple-400" />
            </motion.div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold gradient-text">
                NEXUS AI
              </h1>
              <p className="text-xs text-muted-foreground tracking-[0.3em] uppercase">Creative Suite Pro</p>
            </div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-8 h-8 text-cyan-400" />
            </motion.div>
          </div>
        </motion.div>

        {/* PRO Tab Navigation */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">PRO Features</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {proTabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? 'default' : 'outline'}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 whitespace-nowrap',
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 btn-glow'
                    : 'glass-card border-0'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Core Tab Navigation */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Core Tools</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {coreTabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? 'default' : 'outline'}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 whitespace-nowrap',
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500'
                    : 'glass-card border-0'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Active Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderActiveTab()}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center text-xs text-muted-foreground"
        >
          <p>Powered by Advanced Multi-Modal AI Models</p>
        </motion.div>
      </div>
    </div>
  )
}
