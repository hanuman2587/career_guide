import { motion } from 'framer-motion'
import Navbar from './Navbar'

/**
 * Shared two-column soft-blue wave layout replicating Screens 1 & 2 of the reference design.
 */
function AuthLayout({ illustration, heading, subheading, children }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#F2F7FF] dark:bg-[#081023]">
      <Navbar />

      {/* Soft pastel blue wave & ambient shapes matching Screens 1 & 2 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-24 h-[420px] w-[420px] rounded-full bg-[#DBEAFE]/70 blur-3xl dark:bg-blue-950/50" />
        <div className="absolute bottom-0 left-0 h-[340px] w-[55%] rounded-tr-[180px] bg-[#E2EEFE]/80 dark:bg-slate-900/60" />
        <div className="absolute right-0 bottom-12 h-72 w-72 rounded-full bg-[#E0ECFF]/60 blur-3xl dark:bg-indigo-950/40" />
      </div>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Illustration + Headline */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center text-center lg:col-span-6"
          >
            <div className="mb-6 flex w-full justify-center">{illustration}</div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0F1F40] dark:text-white sm:text-4xl">
              {heading}
            </h1>
            <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {subheading}
            </p>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
            className="flex justify-center lg:col-span-6"
          >
            <div className="w-full max-w-[430px] rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_14px_40px_rgba(30,58,138,0.08)] dark:border-slate-800 dark:bg-slate-900 sm:p-9">
              {children}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default AuthLayout
