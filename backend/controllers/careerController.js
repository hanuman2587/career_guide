import Career from '../models/Career.js'

export async function getCareers(req, res, next) {
  try {
    const { search = '', category = '', educationLevel = '' } = req.query
    const filter = {}
    if (category) filter.category = category
    if (educationLevel) filter.educationLevels = educationLevel
    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i')
      filter.$or = [{ title: regex }, { description: regex }, { technicalSkills: regex }, { category: regex }]
    }
    const careers = await Career.find(filter).sort({ title: 1 })
    res.status(200).json({ count: careers.length, careers })
  } catch (error) {
    next(error)
  }
}

export async function getCareerById(req, res, next) {
  try {
    const career = await Career.findById(req.params.id)
    if (!career) return res.status(404).json({ message: 'Career not found.' })
    res.status(200).json({ career })
  } catch (error) {
    next(error)
  }
}

export async function createCareer(req, res, next) {
  try {
    const career = await Career.create(req.body)
    res.status(201).json({ message: 'Career created.', career })
  } catch (error) {
    next(error)
  }
}

export async function updateCareer(req, res, next) {
  try {
    const career = await Career.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!career) return res.status(404).json({ message: 'Career not found.' })
    res.status(200).json({ message: 'Career updated.', career })
  } catch (error) {
    next(error)
  }
}

export async function deleteCareer(req, res, next) {
  try {
    const career = await Career.findByIdAndDelete(req.params.id)
    if (!career) return res.status(404).json({ message: 'Career not found.' })
    res.status(200).json({ message: 'Career deleted.' })
  } catch (error) {
    next(error)
  }
}
