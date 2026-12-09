import Career from '../models/Career.js'
import ChatHistory from '../models/ChatHistory.js'
import College from '../models/College.js'
import Course from '../models/Course.js'
import Exam from '../models/Exam.js'
import StudentProfile from '../models/StudentProfile.js'

async function retrieveFromRagService(query) {
  const ragUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000'
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3500)
    const response = await fetch(`${ragUrl}/rag/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, top_k: 4 }),
      signal: controller.signal,
    })
    clearTimeout(timer)
    if (!response.ok) return []
    const data = await response.json()
    return Array.isArray(data.results) ? data.results : []
  } catch {
    return []
  }
}

async function retrieveDatabaseContext(query) {
  const terms = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2)
    .slice(0, 6)

  const regex = terms.length > 0 ? new RegExp(terms.join('|'), 'i') : null

  const [colleges, courses, careers, exams] = await Promise.all([
    regex
      ? College.find({
          $or: [{ name: regex }, { city: regex }, { state: regex }, { branches: regex }],
        }).limit(5)
      : College.find({ isTelanganaTop: true }).limit(4),
    regex
      ? Course.find({ $or: [{ title: regex }, { category: regex }, { skillsCovered: regex }] }).limit(4)
      : Course.find().limit(4),
    regex
      ? Career.find({ $or: [{ title: regex }, { category: regex }] }).limit(4)
      : Career.find().limit(4),
    regex ? Exam.find({ $or: [{ name: regex }, { syllabusSummary: regex }] }).limit(3) : Exam.find().limit(3),
  ])

  const sources = []
  const lines = []

  if (colleges.length) {
    lines.push('COLLEGES FROM PLATFORM DATABASE:')
    for (const c of colleges) {
      sources.push(`College: ${c.name}`)
      lines.push(
        `- ${c.name} (${c.city}, ${c.state} | Type: ${c.type} | Branches: ${c.branches.join(', ')} | Eligibility: ${c.eligibility} | Admission: ${c.admissionProcess} | Fees: ${c.approxFee} | Placements: ${c.placementSummary} | Website: ${c.officialWebsite})`,
      )
    }
  }

  if (courses.length) {
    lines.push('COURSES FROM PLATFORM DATABASE:')
    for (const c of courses) {
      sources.push(`Course: ${c.title}`)
      lines.push(
        `- ${c.title} (${c.category}, ${c.level}, ${c.duration}): ${c.description} Skills: ${c.skillsCovered.join(', ')}`,
      )
    }
  }

  if (careers.length) {
    lines.push('CAREERS FROM PLATFORM DATABASE:')
    for (const cr of careers) {
      sources.push(`Career: ${cr.title}`)
      lines.push(
        `- ${cr.title} (${cr.category}): Qualification: ${cr.requiredQualification}. Skills: ${cr.technicalSkills.join(', ')}. Roadmap: ${cr.learningRoadmap.join(' -> ')}`,
      )
    }
  }

  if (exams.length) {
    lines.push('EXAMS FROM PLATFORM DATABASE:')
    for (const ex of exams) {
      sources.push(`Exam: ${ex.name}`)
      lines.push(
        `- ${ex.name} (${ex.conductingBody}): Eligibility: ${ex.eligibility}. Pattern: ${ex.examPattern}. Dates: ${ex.importantDatesNote}. Official: ${ex.officialWebsite}`,
      )
    }
  }

  return { contextText: lines.join('\n'), sources }
}

async function callGemini({ prompt, studentContext, retrievedContext }) {
  const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim()
  if (!apiKey) return null

  const systemInstruction = `You are the Study Career Guide AI Career Assistant.
Rules:
1. Answer clearly, concisely, and helpfully for Indian students (10th, Intermediate, Diploma, B.Tech/UG, PG).
2. Use ONLY the verified platform context provided below for specific college facts, fees, branches, eligibility, and exams.
3. NEVER invent placement percentages, salary packages, fee amounts, or upcoming exam dates. If a detail is not in the context, tell the student to check the official college/exam website.
4. Format responses cleanly with short paragraphs or bullet points.`

  const fullPrompt = `${systemInstruction}

${studentContext ? `STUDENT PROFILE:\n${studentContext}\n` : ''}
PLATFORM CONTEXT:\n${retrievedContext || 'No matching records found in platform database.'}

STUDENT QUESTION:\n${prompt}`

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: fullPrompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 650 },
        }),
      },
    )
    if (!response.ok) return null
    const data = await response.json()
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || null
  } catch {
    return null
  }
}

export async function chatWithAssistant(req, res, next) {
  try {
    const message = (req.body.message || '').trim()
    if (!message) {
      return res.status(400).json({ message: 'Please enter a question for the AI Career Assistant.' })
    }

    let studentContext = ''
    if (req.user) {
      const profile = await StudentProfile.findOne({ user: req.user._id })
      if (profile) {
        studentContext = `Name: ${req.user.fullName}, Education Level: ${profile.education?.currentQualification || 'Not set'}, Stream: ${profile.education?.stream || 'Not set'}, Location: ${[profile.personal?.city, profile.personal?.state].filter(Boolean).join(', ')}, Interests: ${(profile.interests || []).join(', ')}, Goal: ${profile.preferences?.careerGoals || 'Not set'}`
      }
    }

    const [ragChunks, dbCtx] = await Promise.all([
      retrieveFromRagService(message),
      retrieveDatabaseContext(message),
    ])

    const ragText = ragChunks.length
      ? `RAG VECTOR RETRIEVAL:\n${ragChunks.map((c) => `- [${c.source || 'doc'}] ${c.content}`).join('\n')}`
      : ''

    const combinedContext = [ragText, dbCtx.contextText].filter(Boolean).join('\n\n')
    const allSources = Array.from(
      new Set([
        ...ragChunks.map((c) => c.source).filter(Boolean),
        ...dbCtx.sources,
      ]),
    )

function matchGreeting(text) {
  const q = text.trim().toLowerCase()
  if (/^(hi|hello|hey|hii|namaste)\b[!.?]*$/i.test(q)) {
    return 'Hello! Welcome to Study Career Guide. How can I help you today? You can ask me about courses after 10th/12th, B.Tech skills, Telangana colleges, placements, or career roadmaps.'
  }
  if (/^good morning\b/i.test(q)) {
    return 'Good morning! What would you like to learn or explore today?'
  }
  if (/^good afternoon\b/i.test(q)) {
    return 'Good afternoon! How can I assist you with your study or career plans today?'
  }
  if (/^good evening\b/i.test(q)) {
    return 'Good evening! Feel free to ask me about courses, colleges, exams, or career roadmaps.'
  }
  if (/^(thank you|thanks|thank u|tq)\b/i.test(q)) {
    return "You're welcome! Feel free to ask me anything about courses, colleges, or careers anytime."
  }
  return null
}

function buildSmartFallback(message, studentContext, dbCtx) {
  const q = message.toLowerCase()

  if (q.includes('after 10th') || q.includes('10th') || q.includes('ssc')) {
    return [
      'After **10th Standard**, you have three major pathways:',
      '1. **Intermediate (11th & 12th)**:',
      '   - **MPC (Maths, Physics, Chemistry)**: Best for Engineering (B.Tech), Architecture, NDA, and JEE / TS EAPCET.',
      '   - **BiPC (Biology, Physics, Chemistry)**: Best for MBBS, BDS, Pharmacy, Nursing, Biotechnology, and NEET.',
      '   - **CEC / MEC**: Best for Commerce, CA, BBA, Management, and Economics.',
      '2. **Polytechnic / Diploma (3 Years)**: Hands-on engineering diploma (CSE, ECE, Mechanical, Civil) via TS POLYCET, with lateral entry into B.Tech 2nd year.',
      '3. **Skill & Coding Foundations**: Start with C Programming, Python basics, HTML/CSS, and logical problem solving.',
      '',
      dbCtx.contextText ? `**From our platform database:**\n${dbCtx.contextText}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }

  if (q.includes('intermediate') || q.includes('mpc') || q.includes('bipc')) {
    return [
      'Here is your **Intermediate** guidance:',
      '- **MPC Students**: Prepare for **JEE Main / Advanced** and **TS EAPCET** to enter top B.Tech branches (CSE, AI & ML, Data Science, ECE, Mechanical, Civil).',
      '- **BiPC Students**: Prepare for **NEET UG** for MBBS, BDS, B.Pharm, Nursing, and Biotechnology.',
      '',
      dbCtx.contextText ? `**Relevant Colleges & Courses:**\n${dbCtx.contextText}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }

  if (q.includes('b.tech') || q.includes('btech') || q.includes('cse')) {
    return [
      'For **B.Tech CSE / Engineering** students, focus on this core roadmap:',
      '1. **Programming**: C, C++, Python, or Java',
      '2. **Core CS**: Data Structures & Algorithms (DSA), DBMS & SQL, Operating Systems, Computer Networks',
      '3. **Development**: HTML, CSS, JavaScript, React.js, Node.js, MongoDB (MERN Stack)',
      '4. **Specializations**: Artificial Intelligence, Machine Learning, Generative AI, Cloud Computing',
      '5. **Placements**: Build 2-3 real projects, practice DSA, and target internships.',
      '',
      dbCtx.contextText ? `**From our platform database:**\n${dbCtx.contextText}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }

  if (dbCtx.contextText) {
    return `Here is what I found in **Study Career Guide**:\n\n${dbCtx.contextText}\n\nNote: Sample fee and placement figures are clearly marked for guidance. Always verify final circulars on the official college or exam website.`
  }

  return `I'd be happy to help with "${message}"! You can ask me:\n- "What should I study after 10th?"\n- "What should I learn in B.Tech CSE?"\n- "Tell me about Anurag University placements and fees"\n- "How do I learn Python or React from scratch?"`
}

    const greetingReply = matchGreeting(message)
    if (greetingReply) {
      return res.status(200).json({
        reply: greetingReply,
        sources: [],
        sessionId: req.body.sessionId || null,
        mode: 'greeting',
      })
    }

    let reply = await callGemini({
      prompt: message,
      studentContext,
      retrievedContext: combinedContext,
    })

    const usedGemini = Boolean(reply)
    if (!reply) {
      reply = buildSmartFallback(message, studentContext, dbCtx)
    }

    let sessionId = req.body.sessionId || null
    if (req.user) {
      if (sessionId) {
        const updated = await ChatHistory.findOneAndUpdate(
          { _id: sessionId, user: req.user._id },
          {
            $push: {
              messages: [
                { role: 'user', content: message },
                { role: 'assistant', content: reply, sources: allSources },
              ],
            },
          },
          { new: true },
        )
        if (!updated) sessionId = null
      }

      if (!sessionId) {
        const created = await ChatHistory.create({
          user: req.user._id,
          title: message.slice(0, 60),
          messages: [
            { role: 'user', content: message },
            { role: 'assistant', content: reply, sources: allSources },
          ],
        })
        sessionId = created._id
      }
    }

    return res.status(200).json({
      reply,
      sources: allSources,
      sessionId,
      mode: usedGemini ? (ragChunks.length ? 'rag+gemini' : 'db+gemini') : 'db-grounded',
    })
  } catch (error) {
    next(error)
  }
}

export async function getChatHistory(req, res, next) {
  try {
    const sessions = await ChatHistory.find({ user: req.user._id }).sort({ updatedAt: -1 }).limit(20)
    res.status(200).json({ sessions })
  } catch (error) {
    next(error)
  }
}

export async function deleteChatHistory(req, res, next) {
  try {
    const deleted = await ChatHistory.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    })
    if (!deleted) return res.status(404).json({ message: 'Chat session not found.' })
    res.status(200).json({ message: 'Chat session deleted.' })
  } catch (error) {
    next(error)
  }
}
