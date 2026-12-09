import ContactMessage from '../models/ContactMessage.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function submitContactMessage(req, res, next) {
  try {
    const fullName = (req.body.fullName || '').trim()
    const email = (req.body.email || '').trim().toLowerCase()
    const subject = (req.body.subject || '').trim()
    const message = (req.body.message || '').trim()

    if (fullName.length < 2) {
      return res.status(400).json({ message: 'Full name must be at least 2 characters.' })
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' })
    }
    if (subject.length < 3) {
      return res.status(400).json({ message: 'Subject must be at least 3 characters.' })
    }
    if (message.length < 10) {
      return res.status(400).json({ message: 'Message must be at least 10 characters.' })
    }

    const saved = await ContactMessage.create({ fullName, email, subject, message })

    return res.status(201).json({
      message: 'Your message has been sent successfully. Our team will review it soon.',
      contact: {
        id: saved._id,
        fullName: saved.fullName,
        email: saved.email,
        subject: saved.subject,
        createdAt: saved.createdAt,
      },
    })
  } catch (error) {
    next(error)
  }
}

export async function getContactMessages(req, res, next) {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 })
    res.status(200).json({ count: messages.length, messages })
  } catch (error) {
    next(error)
  }
}
