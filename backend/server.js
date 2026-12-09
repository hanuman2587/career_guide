import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { connectDB } from './config/db.js'
import { errorHandler, notFound } from './middleware/errorMiddleware.js'
import aiRoutes from './routes/aiRoutes.js'
import applicationRoutes from './routes/applicationRoutes.js'
import authRoutes from './routes/authRoutes.js'
import careerRoutes from './routes/careerRoutes.js'
import collegeRoutes from './routes/collegeRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import courseRoutes from './routes/courseRoutes.js'
import examRoutes from './routes/examRoutes.js'
import savedRoutes from './routes/savedRoutes.js'
import studentRoutes from './routes/studentRoutes.js'
import { seedCatalogIfEmpty } from './utils/seedCatalog.js'
import { seedCourseAndCollegeDetails } from './utils/seedCourseAndCollegeDetails.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'https://career-guide-weld.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
]

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error(`CORS blocked origin: ${origin}`))
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
)

app.use(express.json({ limit: '1mb' }))

const uploadsPath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'uploads')
app.use('/uploads', express.static(uploadsPath))

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'study-career-guide-backend',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/colleges', collegeRoutes)
app.use('/api/careers', careerRoutes)
app.use('/api/exams', examRoutes)
app.use('/api/saved-items', savedRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/ai', aiRoutes)

app.use(notFound)
app.use(errorHandler)

async function startServer() {
  await connectDB()
  try {
    await seedCatalogIfEmpty()
    await seedCourseAndCollegeDetails()
  } catch (seedError) {
    console.warn('Catalog seed warning (continuing server startup):', seedError.message)
  }
  app.listen(PORT, () => {
    console.log(`Study Career Guide API server running on http://localhost:${PORT}`)
  })
}

startServer().catch((error) => {
  console.error('Failed to start backend server:', error)
  process.exit(1)
})
