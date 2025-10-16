# AI Coding Assistant

A modern, professional AI coding assistant chat interface built with React, TypeScript, and Tailwind CSS.

## Features

### Core Functionality
- **Real-time Chat Interface** - Connect to local AI models via Ollama API
- **Streaming Responses** - Live token streaming with smooth animations
- **Conversation History** - Persistent chat history with React state management
- **Multiline Input** - Auto-growing textarea with keyboard shortcuts

### Code-Specific Features
- **Syntax Highlighting** - Automatic code block detection and highlighting
- **Copy to Clipboard** - One-click code copying with visual feedback
- **Language Detection** - Support for multiple programming languages
- **Markdown Rendering** - Full markdown support for rich text

### Advanced Features
- **Quick Actions** - Pre-made prompt buttons for common tasks
- **Export Conversations** - Download chats as markdown files
- **Settings Panel** - Customizable model, temperature, and system prompts
- **Error Handling** - User-friendly error messages and connection status

##Quick Start

### Prerequisites
- Node.js 18+ and npm
- Ollama installed and running locally

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd ai-coding-assistant
   npm install
   ```

2. **Start Ollama (if not already running):**
   ```bash
   ollama serve
   ```

3. **Pull a coding model:**
   ```bash
   ollama pull qwen2.5-coder:14b
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

##Customization

### Settings Panel
- **Model Selection** - Choose from available Ollama models
- **API Endpoint** - Configure custom API endpoints
- **Temperature** - Adjust creativity (0-2, default 0.7)
- **System Prompt** - Customize AI behavior

### Quick Actions
Pre-configured prompts for common coding tasks:
-  Explain this code
-  Debug this
- Optimize performance
-  Add comments
-  Convert to Python
-  Convert to JavaScript
-  Convert to TypeScript
-  Write tests
-  Refactor code
-  Security review

##  Technical Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons
- **React Markdown** - Markdown rendering
- **React Syntax Highlighter** - Code highlighting
- **Fetch API** - HTTP requests with streaming

##  Responsive Design

- **Mobile First** - Optimized for mobile devices
- **Sidebar Toggle** - Collapsible sidebar on mobile
- **Touch Friendly** - Large touch targets and gestures
- **Adaptive Layout** - Seamless desktop and mobile experience

##  Usage Tips

1. **Start a New Chat** - Click the "New Chat" button or use the sidebar
2. **Use Quick Actions** - Click preset buttons for common coding tasks
3. **Copy Code** - Click the copy button on any code block
4. **Export Conversations** - Download your chats as markdown files
5. **Adjust Settings** - Customize the AI model and behavior in settings

##  Development

### Project Structure
```
src/
├── components/          # React components
├── services/           # API services
├── types/             # TypeScript interfaces
├── utils/             # Utility functions
├── data/              # Static data
└── styles/            # Global styles
```

### Key Components
- `App.tsx` - Main application component
- `Sidebar.tsx` - Navigation and settings
- `ChatArea.tsx` - Message display
- `ChatInput.tsx` - Message input with quick actions
- `MessageBubble.tsx` - Individual message rendering
- `CodeBlock.tsx` - Syntax highlighted code blocks

##  Deployment

The app is ready for deployment to any static hosting service:

```bash
npm run build
```

Built files will be in the `dist/` directory.

##  License

MIT License - feel free to use this project for personal or commercial purposes.

---
