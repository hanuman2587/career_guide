import { getCatalogForLevel } from '../../utils/educationCatalog'
import Dropdown from '../common/Dropdown'

/**
 * Course / Class selection synced to the selected Education Level.
 */
function CourseSelection({ educationLevel, value, onChange, error }) {
  const catalog = getCatalogForLevel(educationLevel)
  const options = catalog.courseOptions || []

  return (
    <Dropdown
      id="onboarding-course"
      name="currentCourse"
      label="Current Class / Course / Degree"
      value={value}
      onChange={onChange}
      options={options}
      placeholder={educationLevel ? 'Select your class or course' : 'Select education level first'}
      error={error}
      required
    />
  )
}

export default CourseSelection
