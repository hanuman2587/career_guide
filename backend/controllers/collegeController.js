import College from '../models/College.js'

export async function getColleges(req, res, next) {
  try {
    const { search = '', state = '', city = '', type = '', course = '' } = req.query
    const filter = {}

    if (state) filter.state = new RegExp(`^${state.trim()}$`, 'i')
    if (city) filter.city = new RegExp(city.trim(), 'i')
    if (type) filter.type = type
    if (course) filter.branches = new RegExp(course.trim(), 'i')
    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i')
      filter.$or = [{ name: regex }, { city: regex }, { state: regex }, { branches: regex }]
    }

    const colleges = await College.find(filter).sort({ name: 1 })
    res.status(200).json({ count: colleges.length, colleges })
  } catch (error) {
    next(error)
  }
}

export async function getCollegeById(req, res, next) {
  try {
    const college = await College.findById(req.params.id)
    if (!college) {
      return res.status(404).json({ message: 'College not found.' })
    }
    res.status(200).json({ college })
  } catch (error) {
    next(error)
  }
}

export async function createCollege(req, res, next) {
  try {
    const college = await College.create(req.body)
    res.status(201).json({ message: 'College created.', college })
  } catch (error) {
    next(error)
  }
}

export async function updateCollege(req, res, next) {
  try {
    const college = await College.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!college) {
      return res.status(404).json({ message: 'College not found.' })
    }
    res.status(200).json({ message: 'College updated.', college })
  } catch (error) {
    next(error)
  }
}

export async function deleteCollege(req, res, next) {
  try {
    const college = await College.findByIdAndDelete(req.params.id)
    if (!college) {
      return res.status(404).json({ message: 'College not found.' })
    }
    res.status(200).json({ message: 'College deleted.' })
  } catch (error) {
    next(error)
  }
}
