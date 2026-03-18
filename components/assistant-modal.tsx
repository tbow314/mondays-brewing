'use client'

import { useState, useRef, useEffect } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { X, Send, Beer, Clock, BookOpen, CalendarDays } from 'lucide-react'

interface AssistantModalProps {
  isOpen: boolean
  onClose: () => void
}

const quickActions = [
  { icon: Clock, label: 'Taproom Hours' },
  { icon: Beer, label: 'Beer List' },
  { icon: CalendarDays, label: 'Events' },
  { icon: BookOpen, label: 'Our Story' },
]

export function AssistantModal({ isOpen, onClose }: AssistantModalProps) {
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  })

  const isLoading = status === 'streaming' || status === 'submitted'

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const handleSend = () => {
    if (!inputValue.trim() || isLoading) return
    sendMessage({ text: inputValue.trim() })
    setInputValue('')
  }

  const handleQuickAction = (label: string) => {
    sendMessage({ text: label })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12">
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={onClose} />

      <main className="relative w-full max-w-2xl h-[85vh] max-h-[870px] flex flex-col glass-panel bg-surface-variant/40 rounded-xl overflow-hidden shadow-[0px_20px_40px_rgba(0,0,0,0.5)] border border-outline-variant/20">

        {/* Header */}
        <header className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-outline-variant/10 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-primary rounded-full">
              <Beer size={18} className="text-on-primary" />
            </div>
            <div>
              <h2 className="font-headline text-xl text-primary italic leading-none">Mondays Assistant</h2>
              <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                {isLoading ? 'Typing...' : 'Active Now'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-container-high rounded-full transition-colors"
          >
            <X size={20} className="text-on-surface-variant" />
          </button>
        </header>

        {/* Chat area */}
        <section className="flex-1 overflow-y-auto px-6 md:px-8 py-8 custom-scrollbar flex flex-col gap-6 min-h-0">

          {/* Welcome message */}
          <div className="flex flex-col items-start max-w-[85%]">
            <div className="bg-surface-container-high p-5 rounded-xl rounded-tl-none border border-outline-variant/5">
              <p className="font-body text-on-surface leading-relaxed text-sm">
                Welcome to Mondays Brewing Co. I&apos;m your concierge for the evening.
                How may I assist you in navigating our world of craft and heritage?
              </p>
            </div>
          </div>

          {/* Quick actions — only show if no messages yet */}
          {messages.length === 0 && (
            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => handleQuickAction(action.label)}
                  className="flex items-center gap-3 px-4 py-3 bg-surface-container-low border border-outline-variant/15 hover:border-primary/50 hover:bg-surface-container-high transition-all rounded-lg"
                >
                  <action.icon size={16} className="text-primary flex-shrink-0" />
                  <span className="font-label text-xs uppercase tracking-wider text-on-surface">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Messages */}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex flex-col ${message.role === 'user' ? 'items-end self-end' : 'items-start'} max-w-[85%]`}
            >
              <div
                className={`p-4 md:p-5 rounded-xl text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'bg-primary-container/80 text-on-primary-container rounded-tr-none'
                    : 'bg-surface-container-high text-on-surface rounded-tl-none border border-outline-variant/5'
                }`}
              >
                {message.parts?.map((part, i) =>
                  part.type === 'text' ? (
                    <p key={i} className="font-body whitespace-pre-wrap">{part.text}</p>
                  ) : null
                )}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex items-center gap-2 px-1">
              <div className="flex gap-1">
                <div className="typing-dot w-1.5 h-1.5 bg-primary/40 rounded-full" />
                <div className="typing-dot w-1.5 h-1.5 bg-primary/60 rounded-full" />
                <div className="typing-dot w-1.5 h-1.5 bg-primary rounded-full" />
              </div>
              <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest ml-2">
                Assistant is typing
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </section>

        {/* Input area */}
        <footer className="p-5 md:p-6 bg-surface-container-low/50 backdrop-blur-md flex-shrink-0 border-t border-outline-variant/10">
          <div className="relative flex items-center gap-3 bg-surface-container-highest/30 rounded-lg border border-outline-variant/10 px-5 py-3.5 focus-within:border-primary/40 transition-colors">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-on-surface placeholder:text-on-surface-variant/40 font-body text-sm"
              placeholder="Speak your mind..."
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className="text-primary hover:scale-110 transition-transform disabled:opacity-40 disabled:scale-100"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="mt-3 text-center font-label text-[9px] uppercase tracking-[0.3em] text-on-surface-variant/30">
            Crafted for the discerning palate · © {new Date().getFullYear()} Mondays Brewing Co.
          </p>
        </footer>
      </main>
    </div>
  )
}
