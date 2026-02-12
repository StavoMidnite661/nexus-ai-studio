'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageSquare, Image, Eye, Mic, Search, Home, Sparkles,
  Send, Copy, Trash2, Download, Upload, X, Play, Pause,
  Volume2, ChevronDown, ExternalLink, Check, Loader2, 
  Bot, User, Zap, Globe, FileAudio, ImageIcon, Wand2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

// Types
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

interface SessionStats {
  messagesCount: number
  imagesGenerated: number
  searchesPerformed: number
  ttsGenerated: number
  analysesPerformed: number
}

// Particle component for background
function Particles() {
  return (
    <div className="particles">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
            background: i % 2 === 0 
              ? 'rgba(139, 92, 246, 0.5)' 
              : 'rgba(34, 211, 238, 0.5)'
          }}
        />
      ))}
    </div>
  )
}

// Dashboard Tab Component
function DashboardTab({ stats }: { stats: SessionStats }) {
  const features = [
    { icon: MessageSquare, title: 'AI Chat', desc: 'Intelligent conversations', color: 'from-purple-500 to-pink-500', tab: 'chat' },
    { icon: ImageIcon, title: 'Image Generation', desc: 'Create stunning visuals', color: 'from-cyan-500 to-blue-500', tab: 'image-gen' },
    { icon: Eye, title: 'Image Analysis', desc: 'Understand any image', color: 'from-green-500 to-emerald-500', tab: 'image-analysis' },
    { icon: FileAudio, title: 'Text to Speech', desc: 'Natural voice synthesis', color: 'from-orange-500 to-yellow-500', tab: 'tts' },
    { icon: Globe, title: 'Web Search', desc: 'Search the internet', color: 'from-rose-500 to-red-500', tab: 'search' },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl font-bold gradient-text mb-4">
            Nexus AI Studio
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your creative AI powerhouse. Generate images, chat with AI, analyze visuals, 
            synthesize speech, and search the web - all in one beautiful interface.
          </p>
        </motion.div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Messages', value: stats.messagesCount, icon: MessageSquare },
          { label: 'Images', value: stats.imagesGenerated, icon: Image },
          { label: 'Searches', value: stats.searchesPerformed, icon: Search },
          { label: 'TTS', value: stats.ttsGenerated, icon: Mic },
          { label: 'Analyses', value: stats.analysesPerformed, icon: Eye },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="glass-card card-hover border-0">
              <CardContent className="p-4 text-center">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                <div className="text-2xl font-bold glow-text-purple">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <Card className="glass-card card-hover border-0 cursor-pointer h-full">
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center glow-purple`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* AI Power Badge */}
      <div className="flex justify-center">
        <div className="glass-card rounded-full px-6 py-3 flex items-center gap-3 pulse-glow">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <span className="text-sm">Powered by Advanced AI Models</span>
          <Zap className="w-5 h-5 text-yellow-400" />
        </div>
      </div>
    </div>
  )
}

// Chat Tab Component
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

  const clearChat = () => {
    setMessages([])
  }

  return (
    <div className="h-[600px] flex flex-col">
      {/* Header */}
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
            <SelectTrigger className="w-40 glass-card border-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass-card border-0">
              <SelectItem value="helpful">Helpful</SelectItem>
              <SelectItem value="creative">Creative</SelectItem>
              <SelectItem value="coder">Coder</SelectItem>
              <SelectItem value="professional">Professional</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon" onClick={clearChat} className="glass-card">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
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
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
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

      {/* Input */}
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

// Image Generation Tab Component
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
    'A futuristic spaceship interior',
    'Magical floating islands in the sky',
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
      {/* Left Panel - Controls */}
      <div className="space-y-6">
        <div className="glass-card rounded-2xl p-6 space-y-4">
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

          <div className="space-y-2">
            <label className="text-sm font-medium">Suggestions</label>
            <div className="flex flex-wrap gap-2">
              {suggestions.slice(0, 3).map(s => (
                <Button
                  key={s}
                  variant="outline"
                  size="sm"
                  onClick={() => setPrompt(s)}
                  className="glass-card border-0 text-xs"
                >
                  {s}
                </Button>
              ))}
            </div>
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
        </div>

        {/* Gallery */}
        {images.length > 0 && (
          <div className="glass-card rounded-2xl p-6">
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
                    <img
                      src={`data:image/png;base64,${img.base64}`}
                      alt={img.prompt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </div>

      {/* Right Panel - Preview */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="font-semibold mb-4">Preview</h3>
        <div className="aspect-square rounded-xl bg-muted/20 flex items-center justify-center overflow-hidden">
          {selectedImage ? (
            <img
              src={`data:image/png;base64,${selectedImage.base64}`}
              alt={selectedImage.prompt}
              className="w-full h-full object-contain"
            />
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
              <Badge variant="outline">
                {selectedImage.timestamp.toLocaleTimeString()}
              </Badge>
            </div>
            <Button
              onClick={() => downloadImage(selectedImage)}
              variant="outline"
              className="w-full glass-card border-0"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Image
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

// Image Analysis Tab Component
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
      setImage(base64.split(',')[1]) // Remove data:image/...;base64, prefix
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
        body: JSON.stringify({ 
          image, 
          question: question || 'Describe this image in detail.' 
        }),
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
      {/* Left Panel - Upload */}
      <div className="space-y-6">
        <div className="glass-card rounded-2xl p-6">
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
              'rounded-xl p-8 text-center transition-all cursor-pointer',
              isDragging ? 'bg-purple-500/20 border-purple-500' : 'bg-muted/20'
            )}
            style={{ border: '2px dashed', borderColor: isDragging ? '#8b5cf6' : 'rgba(139, 92, 246, 0.3)' }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            
            {image ? (
              <div className="relative">
                <img
                  src={`data:image/png;base64,${image}`}
                  alt="Uploaded"
                  className="max-h-64 mx-auto rounded-lg"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={(e) => { e.stopPropagation(); clearImage() }}
                >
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
        </div>
      </div>

      {/* Right Panel - Results */}
      <div className="glass-card rounded-2xl p-6">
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
      </div>
    </div>
  )
}

// Text-to-Speech Tab Component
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
      <div className="glass-card rounded-2xl p-6">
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
            <Slider
              value={speed}
              onValueChange={setSpeed}
              min={0.5}
              max={2.0}
              step={0.1}
              className="w-full"
            />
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
      </div>

      {/* Audio Player */}
      {audioBase64 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="font-semibold mb-4">Generated Audio</h3>
          <div className="bg-muted/20 rounded-xl p-4">
            <audio
              ref={audioRef}
              controls
              className="w-full"
              src={`data:audio/wav;base64,${audioBase64}`}
            />
          </div>
          <Button
            onClick={downloadAudio}
            variant="outline"
            className="w-full mt-4 glass-card border-0"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Audio
          </Button>
        </motion.div>
      )}
    </div>
  )
}

// Web Search Tab Component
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
      <div className="glass-card rounded-2xl p-6">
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
          <Button
            onClick={search}
            disabled={!query.trim() || isLoading}
            className="bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 btn-glow"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Results */}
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
                            <img
                              src={result.favicon}
                              alt=""
                              className="w-5 h-5 rounded mt-1"
                              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <a
                              href={result.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-purple-400 hover:text-purple-300 flex items-center gap-1"
                            >
                              {result.name}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                              {result.snippet}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-muted-foreground truncate">
                                {result.host_name}
                              </span>
                              {result.date && (
                                <Badge variant="outline" className="text-xs">
                                  {result.date}
                                </Badge>
                              )}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 ml-auto"
                                onClick={() => copyResult(result)}
                              >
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

// Main Page Component
export default function NexusAIStudio() {
  const [activeTab, setActiveTab] = useState('home')
  const [stats, setStats] = useState<SessionStats>({
    messagesCount: 0,
    imagesGenerated: 0,
    searchesPerformed: 0,
    ttsGenerated: 0,
    analysesPerformed: 0,
  })

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'image-gen', label: 'Image Gen', icon: Image },
    { id: 'image-analysis', label: 'Analysis', icon: Eye },
    { id: 'tts', label: 'TTS', icon: Mic },
    { id: 'search', label: 'Search', icon: Search },
  ]

  return (
    <div className="min-h-screen animated-gradient">
      <Particles />
      
      <div className="relative z-10 p-4 md:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-purple-400" />
            <h1 className="text-3xl md:text-4xl font-bold gradient-text">
              Nexus AI Studio
            </h1>
            <Sparkles className="w-8 h-8 text-cyan-400" />
          </div>
          <p className="text-muted-foreground">
            Multi-Modal AI Creative Studio
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="glass-card rounded-2xl p-2 mb-6 inline-flex w-full md:w-auto">
          <div className="flex flex-wrap gap-1 w-full justify-center md:justify-start">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant="ghost"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 transition-all',
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-white'
                    : 'text-muted-foreground hover:text-white'
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="glass-card rounded-2xl p-6"
          >
            {activeTab === 'home' && <DashboardTab stats={stats} />}
            {activeTab === 'chat' && <ChatTab stats={stats} setStats={setStats} />}
            {activeTab === 'image-gen' && <ImageGenTab stats={stats} setStats={setStats} />}
            {activeTab === 'image-analysis' && <ImageAnalysisTab stats={stats} setStats={setStats} />}
            {activeTab === 'tts' && <TTSTab stats={stats} setStats={setStats} />}
            {activeTab === 'search' && <WebSearchTab stats={stats} setStats={setStats} />}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-6 text-sm text-muted-foreground"
        >
          <p>Built with Next.js 15 • Powered by Advanced AI Models</p>
        </motion.div>
      </div>
    </div>
  )
}
