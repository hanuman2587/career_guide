import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bot, Minimize2, Send, Sparkles, User, X } from 'lucide-react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { featureService } from '../../services/featureService'

const SUGGESTED_QUESTIONS = [
  'Which are the best engineering colleges in Telangana for CSE?',
  'Compare CBIT and Vasavi College',
  'What should I study after 10th?',
  'What are the best career options after B.Tech?',
]

/**
 * Floating AI Robot Career Assistant anchored at the bottom-right corner of every page.
 */
function FloatingAiRobot() {
  const shouldReduceMotion = useReducedMotion()
  const { user } = useSelector((state) => state.auth)

  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [showPromptBubble, setShowPromptBubble] = useState(true)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionId, setSessionId] = useState(null)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! I am your Study Career Guide AI Robot. Ask me anything about Telangana colleges, courses after 10th/12th, entrance exams, or career roadmaps!',
      sources: [],
    },
  ])

  const sendMessage = async (text) => {
    const query = (text || input).trim()
    if (!query || loading) return

    setInput('')
    setShowPromptBubble(false)
    setMessages((prev) => [...prev, { role: 'user', content: query, sources: [] }])
    setLoading(true)

    try {
      const data = await featureService.sendAiChat(query, sessionId)
      if (data.sessionId) setSessionId(data.sessionId)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply,
          sources: data.sources || [],
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            err.response?.data?.message ||
            'Unable to reach the AI assistant right now. Ensure the backend API is running.',
          sources: [],
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mb-3 flex h-[470px] w-[calc(100vw-2.5rem)] max-w-[370px] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#102042] to-[#1D63ED] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <Bot className="h-4 w-4 text-blue-200" />
              </span>
              <div>
                <p className="font-display text-sm font-bold leading-tight">AI Career Assistant</p>
                <p className="text-[11px] text-blue-100">
                  {user ? `Personalized for ${user.fullName.split(' ')[0]}` : 'Grounded Platform Guidance'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMinimized(true)}
                aria-label="Minimize AI chat"
                className="cursor-pointer rounded-lg p-1.5 text-blue-100 hover:bg-white/15"
              >
                <Minimize2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI chat"
                className="cursor-pointer rounded-lg p-1.5 text-blue-100 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F4F7FC] p-3.5 dark:bg-[#081023]">
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user'
              return (
                <div
                  key={idx}
                  className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : ''}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${
                      isUser
                        ? 'bg-[#1D63ED] text-white'
                        : 'border border-blue-200 bg-white text-[#1D63ED] dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400'
                    }`}
                  >
                    {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </span>

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-[#DCEAFE] text-[#0F1F40] dark:bg-blue-900/60 dark:text-white'
                        : 'border border-slate-200/80 bg-white text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {msg.content}
                    {msg.sources?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1 border-t border-slate-100 pt-1.5 dark:border-slate-800">
                        {msg.sources.slice(0, 3).map((src) => (
                          <span
                            key={src}
                            className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-300"
                          >
                            {src}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Bot className="h-4 w-4 animate-pulse text-[#1D63ED]" />
                <span>Thinking with verified platform data...</span>
              </div>
            )}
          </div>

          {/* Suggested Chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="shrink-0 cursor-pointer rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-[#1D63ED] hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage()
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about colleges, courses, exams..."
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-[#1D63ED] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#1D63ED] text-white transition hover:bg-[#1552CC] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Friendly Prompt Bubble */}
      {!open && showPromptBubble && (
        <div className="mb-2 flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F1F40] shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-white">
          <Sparkles className="h-3.5 w-3.5 text-[#1D63ED]" />
          <span>Hi! Need help finding your college?</span>
          <button
            type="button"
            onClick={() => setShowPromptBubble(false)}
            aria-label="Dismiss bubble"
            className="ml-1 text-slate-400 hover:text-slate-600"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Animated Floating Robot Trigger */}
      <motion.button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev)
          setMinimized(false)
          setShowPromptBubble(false)
        }}
        animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Open AI Career Assistant"
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#102042] via-[#1D4ED8] to-[#2563EB] text-white shadow-xl shadow-blue-900/30 transition hover:scale-105"
      >
        <Bot className="h-7 w-7" />
      </motion.button>
    </div>
  )
}

export default FloatingAiRobot
