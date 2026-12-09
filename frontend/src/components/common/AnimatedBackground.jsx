import { motion, useReducedMotion } from 'framer-motion'

/**
 * Ambient animated background with soft moving gradient orbs and a subtle grid pattern.
 * Automatically disables continuous motion when the user prefers reduced motion.
 */
function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-navy-950"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-60" />

      {/* Top-left Indigo / Electric Blue orb */}
      <motion.div
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-indigo-600/25 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 40, -10, 0], y: [0, 30, 10, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Center-right Violet orb */}
      <motion.div
        className="absolute top-1/4 -right-28 h-[28rem] w-[28rem] rounded-full bg-violet-600/20 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -35, 15, 0], y: [0, -25, 20, 0], scale: [1, 0.95, 1.07, 1] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom Electric Blue glow */}
      <motion.div
        className="absolute -bottom-36 left-1/3 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 25, -25, 0], y: [0, -20, 15, 0] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Soft top radial vignette for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/30 via-transparent to-navy-950/90" />
    </div>
  )
}

export default AnimatedBackground
