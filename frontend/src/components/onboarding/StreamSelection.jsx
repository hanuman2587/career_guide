import { getCatalogForLevel } from '../../utils/educationCatalog'
import Dropdown from '../common/Dropdown'

/**
 * Stream / Specialization selection synced to the selected Education Level.
 */
function StreamSelection({ educationLevel, value, onChange, error }) {
  const catalog = getCatalogForLevel(educationLevel)
  const options = catalog.streamOptions || []

  return (
    <Dropdown
      id="onboarding-stream"
      name="stream"
      label="Stream or Specialization"
      value={value}
      onChange={onChange}
      options={options}
      placeholder={
        educationLevel ? 'Select your stream or specialization' : 'Select education level first'
      }
      error={error}
      required
    />
  )
}

export default StreamSelection
