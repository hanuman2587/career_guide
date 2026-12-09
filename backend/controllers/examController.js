import Exam from '../models/Exam.js'

export async function getExams(req, res, next) {
  try {
    const { search = '', educationLevel = '' } = req.query
    const filter = {}
    if (educationLevel) filter.educationLevel = educationLevel
    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i')
      filter.$or = [{ name: regex }, { conductingBody: regex }, { syllabusSummary: regex }]
    }
    const exams = await Exam.find(filter).sort({ name: 1 })
    res.status(200).json({ count: exams.length, exams })
  } catch (error) {
    next(error)
  }
}

export async function getExamById(req, res, next) {
  try {
    const exam = await Exam.findById(req.params.id)
    if (!exam) return res.status(404).json({ message: 'Exam not found.' })
    res.status(200).json({ exam })
  } catch (error) {
    next(error)
  }
}

export async function createExam(req, res, next) {
  try {
    const exam = await Exam.create(req.body)
    res.status(201).json({ message: 'Exam created.', exam })
  } catch (error) {
    next(error)
  }
}

export async function updateExam(req, res, next) {
  try {
    const exam = await Exam.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!exam) return res.status(404).json({ message: 'Exam not found.' })
    res.status(200).json({ message: 'Exam updated.', exam })
  } catch (error) {
    next(error)
  }
}

export async function deleteExam(req, res, next) {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id)
    if (!exam) return res.status(404).json({ message: 'Exam not found.' })
    res.status(200).json({ message: 'Exam deleted.' })
  } catch (error) {
    next(error)
  }
}
