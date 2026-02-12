# 🔥 NEXUS AI CREATIVE SUITE PRO 🔥

**The Ultimate Multi-Modal AI Creative Workstation**

A stunning, production-ready AI application that harnesses the full power of multiple AI modalities working together in one beautiful interface.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-cyan?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

### 🏭 PRO Features

| Feature | Description |
|---------|-------------|
| **Content Pipeline** | One prompt → Research → Article → Hero Image → Voiceover |
| **Agent Orchestrator** | Watch 4 AI agents collaborate in real-time |
| **Story Video Generator** | Transform concepts into visual multi-scene stories |
| **Presentation Studio** | Auto-generate professional slide decks |
| **Multi-Modal Studio** | All AI capabilities working together |

### 🎨 Core Tools

- **AI Chat** - Intelligent conversations with 4 personality modes
- **Image Generation** - Text-to-image with 7 size options
- **Image Analysis** - Vision AI for understanding any image
- **Text-to-Speech** - Natural voice synthesis with speed control
- **Web Search** - Real-time internet search with beautiful results

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/StavoMidnite661/nexus-ai-studio.git

# Navigate to project
cd nexus-ai-studio

# Install dependencies
bun install
# or
npm install

# Start development server
bun run dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/StavoMidnite661/nexus-ai-studio)

### Manual Deploy

1. **Fork this repo** to your GitHub account

2. **Go to [Vercel](https://vercel.com)** and sign in with GitHub

3. **Click "Add New Project"**

4. **Import your forked repository**

5. **Configure:**
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `next build` (default)
   - Output Directory: `.next` (default)

6. **Add Environment Variables** (if needed):
   - Go to Settings → Environment Variables
   - Add any required API keys from `.env.example`

7. **Click "Deploy"** 🚀

### Vercel Configuration

The project includes a `vercel.json` with optimized settings:
- 60-second timeout for API routes
- CORS headers configured
- Bun as package manager

---

## 🛠 Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | Next.js 16, React 19, TypeScript |
| **Styling** | Tailwind CSS 4, Framer Motion |
| **UI Components** | shadcn/ui, Radix UI, Lucide Icons |
| **AI Integration** | z-ai-web-dev-sdk (Chat, Image, Vision, TTS, Search) |
| **Database** | Prisma (optional) |

---

## 📁 Project Structure

```
nexus-ai-studio/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main application (2,600+ lines)
│   │   ├── globals.css       # Cyberpunk styling (944 lines)
│   │   ├── layout.tsx        # Root layout
│   │   └── api/              # API routes
│   │       ├── chat/         # AI Chat endpoint
│   │       ├── image/        # Image generation & analysis
│   │       ├── tts/          # Text-to-speech
│   │       ├── search/       # Web search
│   │       ├── pipeline/     # Content pipeline
│   │       ├── agents/       # Agent orchestration
│   │       ├── story-video/  # Story video generation
│   │       └── presentation/ # Presentation generator
│   └── components/
│       └── ui/               # shadcn/ui components
├── public/                   # Static assets
├── next.config.ts           # Next.js config
├── vercel.json              # Vercel deployment config
└── package.json             # Dependencies
```

---

## 🎨 Design Features

- **Cyberpunk neon aesthetic** with purple/cyan gradients
- **Glassmorphism** cards with backdrop blur
- **Animated particles** floating background
- **944 lines of CSS** dedicated to animations
- **Cinematic transitions** with Framer Motion
- **Custom scrollbars** with gradient styling
- **Responsive design** for all devices

---

## 🔧 Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Required variables are typically pre-configured in z-ai environments.

---

## 📝 License

MIT License - Feel free to use this for your own projects!

---

## 🙏 Credits

Built with ❤️ using:
- [Next.js](https://nextjs.org)
- [shadcn/ui](https://ui.shadcn.com)
- [Framer Motion](https://framer.com/motion)
- [Tailwind CSS](https://tailwindcss.com)
- [z-ai-web-dev-sdk](https://github.com/z-ai)

---

**⭐ If you like this project, give it a star!**
