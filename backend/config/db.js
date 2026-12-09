import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import mongoose from 'mongoose'

let memoryServer = null
const backendDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/**
 * Connects Mongoose to MONGO_URI.
 * In development, an explicitly enabled fallback starts a local MongoDB process
 * backed by a stable on-disk directory when the configured URI is localhost.
 */
export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  const mongoUri =
    process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/study_career_guide'

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4,
      maxPoolSize: 10,
    })
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`)
    return conn
  } catch (error) {
    const allowLocalFallback =
      (process.env.ALLOW_LOCAL_MONGO_FALLBACK === 'true' ||
        process.env.ALLOW_IN_MEMORY_DB === 'true') &&
      process.env.NODE_ENV !== 'production' &&
      isLocalMongoUri(mongoUri)

    if (!allowLocalFallback) {
      console.error('MongoDB connection failed:', error.message)
      throw error
    }

    const dataDirectory = path.resolve(
      backendDirectory,
      process.env.MONGO_DATA_DIR || '.data/mongodb',
    )
    const databaseName = new URL(mongoUri).pathname.slice(1).split('/')[0] || 'study_career_guide'

    console.warn(`Local MongoDB unavailable (${error.message}). Starting persistent local MongoDB.`)
    await mkdir(dataDirectory, { recursive: true })
    const { MongoMemoryServer } = await import('mongodb-memory-server')
    memoryServer = await MongoMemoryServer.create({
      instance: { dbName: databaseName, dbPath: dataDirectory },
    })
    const localUri = memoryServer.getUri()
    const conn = await mongoose.connect(localUri)
    console.log(`Persistent local MongoDB connected: ${conn.connection.host} (${dataDirectory})`)
    return conn
  }
}

function isLocalMongoUri(uri) {
  try {
    const hostname = new URL(uri).hostname.toLowerCase()
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]'
  } catch {
    return false
  }
}

export async function disconnectDB() {
  await mongoose.disconnect()
  if (memoryServer) {
    await memoryServer.stop()
    memoryServer = null
  }
}
