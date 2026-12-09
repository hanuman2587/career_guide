import { Compass, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react'
import Footer from '../../components/common/Footer'
import Navbar from '../../components/layout/Navbar'

const PILLARS = [
  {
    icon: Compass,
    title: 'Education-Level Personalization',
    description:
      'Every student from 10th Class to Postgraduate receives tailored course, subject, exam, and career guidance.',
  },
  {
    icon: GraduationCap,
    title: 'Verified Institutional Data',
    description:
      'Explore IITs, NITs, IIITs, Government colleges, Private institutions, and Universities without fabricated claims.',
  },
  {
    icon: Sparkles,
    title: 'Structured Skill Roadmaps',
    description:
      'Bridge academic qualifications with industry-relevant programming, AI, cloud, and cybersecurity courses.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Student Profiles',
    description:
      'Protected authentication with encrypted passwords, Google Sign-In, and MongoDB Atlas persistence.',
  },
]

function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F2F7FF] dark:bg-[#081023]">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-xs font-semibold text-[#1D63ED] dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
            About Study Career Guide
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#0F1F40] dark:text-white sm:text-4xl">
            Centralized Academic &amp; Career Guidance for Every Student
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Study Career Guide helps students navigate decisions after 10th, Intermediate, Diploma,
            Degree, and Postgraduation with clear eligibility rules, location-aware college
            discovery, and practical career roadmaps.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {PILLARS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-lg font-bold text-[#0F1F40] dark:text-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
            )
          })}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AboutPage
