import { MotionConfig } from 'framer-motion'
import FloatingAiRobot from './components/common/FloatingAiRobot'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppRoutes />
      <FloatingAiRobot />
    </MotionConfig>
  )
}

export default App
