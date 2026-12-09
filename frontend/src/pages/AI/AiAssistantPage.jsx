import { Bot, Send, Trash2, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import PageHeader from '../../components/common/PageHeader'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import { featureService } from '../../services/featureService'

const SUGGESTED = [
  'What are the best career options after B.Tech?',
  'Which are the best engineering colleges in Telangana for CSE?',
  'Compare CBIT and Vasavi College',
  'What should I study after 10th?',
]

/**
 * Screen 8 — Full AI Career Assistant page with conversation history.
 */
function AiAssistantPage() {
  const { user } = useSelector((state) => state.auth)
  const [sessions, setSessions] = useState([])
  const [activeSessionId, setActiveSessionId] = useState(null)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hello! I am your AI Career Assistant. Ask anything about courses, Telangana colleges, entrance exams, or career roadmaps!',
      sources: [],
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    featureService
      .getAiHistory()
      .then((res) => setSessions(res.sessions || []))
      .catch(() => {})
  }, [])

  const handleSend = async (text) => {
    const query = (text || input).trim()
    if (!query || loading) return
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: query, sources: [] }])
    setLoading(true)

    try {
      const data = await featureService.sendAiChat(query, activeSessionId)
      if (data.sessionId) setActiveSessionId(data.sessionId)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply, sources: data.sources || [] },
      ])
      featureService.getAiHistory().then((res) => setSessions(res.sessions || [])).catch(() => {})
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: err.response?.data?.message || 'Unable to connect to AI service.',
          sources: [],
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSelectSession = (s) => {
    setActiveSessionId(s._id)
    setMessages(s.messages || [])
  }

  const handleDeleteSession = async (id) => {
    await featureService.deleteAiSession(id).catch(() => {})
    setSessions((prev) => prev.filter((s) => s._id !== id))
    if (activeSessionId === id) {
      setActiveSessionId(null)
      setMessages([
        {
          role: 'assistant',
          content: 'Started a fresh conversation. How can I help you today?',
          sources: [],
        },
      ])
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <PageHeader
          title="AI Career Assistant"
          subtitle="Ask anything about courses, careers, entrance exams, and Telangana colleges!"
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* History Sidebar */}
          <aside className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
            <h2 className="font-display text-sm font-bold text-[#0F1F40] dark:text-white">
              Recent Conversations
            </h2>
            <div className="mt-3 space-y-2">
              {sessions.length === 0 ? (
                <p className="text-xs text-slate-500">No saved conversations yet.</p>
              ) : (
                sessions.map((s) => (
                  <div
                    key={s._id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                      activeSessionId === s._id
                        ? 'border-[#1D63ED] bg-blue-50 text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-300'
                        : 'border-slate-100 bg-slate-50/70 text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectSession(s)}
                      className="flex-1 cursor-pointer truncate text-left font-medium"
                    >
                      {s.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSession(s._id)}
                      aria-label="Delete session"
                      className="text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </aside>

          {/* Chat Window */}
          <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((msg, idx) => {
                const isUser = msg.role === 'user'
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isUser
                          ? 'bg-[#1D63ED] text-white'
                          : 'border border-blue-200 bg-blue-50 text-[#1D63ED] dark:border-slate-700 dark:bg-slate-800'
                      }`}
                    >
                      {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </span>
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        isUser
                          ? 'bg-[#DCEAFE] text-[#0F1F40] dark:bg-blue-900/60 dark:text-white'
                          : 'border border-slate-200 bg-slate-50/60 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                )
              })}
              {loading && (
                <p className="text-xs font-medium text-slate-500">Generating grounded response...</p>
              )}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-slate-100 px-4 py-2.5 dark:border-slate-800">
              {SUGGESTED.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="cursor-pointer rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-[#1D63ED] hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="flex items-center gap-2.5 border-t border-slate-200 p-3.5 dark:border-slate-800"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask anything${user ? `, ${user.fullName.split(' ')[0]}` : ''}...`}
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:border-[#1D63ED] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#1D63ED] text-white transition hover:bg-[#1552CC] disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AiAssistantPage
