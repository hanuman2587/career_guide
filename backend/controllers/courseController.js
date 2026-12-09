import Course from '../models/Course.js'

export async function getCourses(req, res, next) {
  try {
    const { search = '', category = '', level = '', educationLevel = '', stream = '' } = req.query
    const filter = {}

    if (category) filter.category = category
    if (level) filter.level = level
    if (educationLevel) {
      filter.educationLevels = { $in: [new RegExp(educationLevel.trim(), 'i')] }
    }
    if (stream) {
      filter.streams = { $in: [new RegExp(stream.trim(), 'i'), 'General'] }
    }
    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i')
      filter.$or = [{ title: regex }, { description: regex }, { skillsCovered: regex }]
    }

    const courses = await Course.find(filter).sort({ createdAt: 1, title: 1 })
    res.status(200).json({ count: courses.length, courses })
  } catch (error) {
    next(error)
  }
}

export async function getCourseById(req, res, next) {
  try {
    const key = req.params.id
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(key)
    const course = isObjectId ? await Course.findById(key) : await Course.findOne({ slug: key.toLowerCase() })
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' })
    }
    res.status(200).json({ course })
  } catch (error) {
    next(error)
  }
}

export async function createCourse(req, res, next) {
  try {
    const course = await Course.create(req.body)
    res.status(201).json({ message: 'Course created.', course })
  } catch (error) {
    next(error)
  }
}

export async function updateCourse(req, res, next) {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' })
    }
    res.status(200).json({ message: 'Course updated.', course })
  } catch (error) {
    next(error)
  }
}

export async function deleteCourse(req, res, next) {
  try {
    const course = await Course.findByIdAndDelete(req.params.id)
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' })
    }
    res.status(200).json({ message: 'Course deleted.' })
  } catch (error) {
    next(error)
  }
}
