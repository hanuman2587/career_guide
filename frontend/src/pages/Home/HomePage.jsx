import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LoginIllustration } from '../../components/common/AuthIllustrations'
import Footer from '../../components/common/Footer'
import Navbar from '../../components/layout/Navbar'
import { catalogService } from '../../services/catalogService'

const EDUCATION_PATHS = [
  { title: 'After 10th', summary: 'MPC, BiPC, MEC, CEC, Polytechnic Diploma & ITI trades.' },
  { title: 'After Intermediate / 12th', summary: 'B.Tech, MBBS, BDS, B.Sc, BCA, B.Com, BBA & CUET.' },
  { title: 'After Diploma', summary: 'ECET lateral-entry B.Tech, core engineering & NSTI skills.' },
  { title: 'After Graduation', summary: 'M.Tech, MBA, MCA, GATE, CAT, UPSC & campus placements.' },
  { title: 'After Postgraduation', summary: 'Ph.D. fellowships, UGC/CSIR-NET & leadership roles.' },
]

const POPULAR_COURSES = [
  {
    name: 'Full Stack Development',
    description: 'Build modern web apps with React, Node.js, Express, and MongoDB.',
    duration: '20 Weeks',
    eligibility: 'HTML, CSS & JavaScript basics',
    careers: 'Full-Stack Developer, MERN Engineer',
  },
  {
    name: 'Python Programming',
    description: 'Core Python for automation, backend APIs, data analysis, and AI.',
    duration: '8 Weeks',
    eligibility: 'Open to 10th, 12th & Degree beginners',
    careers: 'Python Developer, Data Analyst',
  },
  {
    name: 'Data Structures & Algorithms',
    description: 'Master trees, graphs, dynamic programming, and technical interviews.',
    duration: '16 Weeks',
    eligibility: 'Proficiency in C++, Java, or Python',
    careers: 'Software Development Engineer (SDE)',
  },
  {
    name: 'Generative AI',
    description: 'Build grounded LLM workflows with Gemini API, embeddings, and RAG.',
    duration: '10 Weeks',
    eligibility: 'Python or JavaScript + REST APIs',
    careers: 'GenAI Engineer, AI Product Developer',
  },
]

const POPULAR_CAREERS = [
  'Software Developer',
  'Data Scientist',
  'Doctor',
  'Engineer',
  'Business Analyst',
  'Government Officer',
  'Teacher',
  'Designer',
]

const ENTRANCE_EXAMS = [
  { name: 'JEE Main', scope: 'NITs, IIITs & Central Engineering Admissions' },
  { name: 'NEET', scope: 'MBBS, BDS, AYUSH & Medical Admissions' },
  { name: 'EAPCET', scope: 'Telangana & AP Engineering, Agriculture & Pharmacy' },
  { name: 'CUET', scope: 'Central & Participating University UG/PG Degrees' },
  { name: 'CAT', scope: 'IIMs & Top Management (MBA) Institutes' },
  { name: 'GATE', scope: 'M.Tech, PhD & PSU Engineering Recruitment' },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'Create Your Profile', desc: 'Share your current qualification, stream, state, city, and career interests.' },
  { step: '02', title: 'Explore Personalized Paths', desc: 'Get education-level courses, subjects, study resources, and local college options.' },
  { step: '03', title: 'Compare & Plan Confidently', desc: 'Shortlist verified institutions and track your career goals with AI guidance.' },
]

const SAMPLE_STORIES = [
  {
    name: 'Sample 10th Student Scenario',
    quote: 'Helped compare Intermediate MPC vs Polytechnic Diploma options near my district before counselling.',
  },
  {
    name: 'Sample B.Tech Student Scenario',
    quote: 'Organized DSA, core CS subjects, and GATE/placement resources in one personalized dashboard.',
  },
]

function HomePage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchTarget, setSearchTarget] = useState('colleges')
  const [featuredColleges, setFeaturedColleges] = useState([])
  const [collegesLoading, setCollegesLoading] = useState(true)

  useEffect(() => {
    let active = true
    catalogService
      .getColleges()
      .then((data) => {
        if (active) setFeaturedColleges((data.colleges || []).slice(0, 3))
      })
      .catch(() => {
        if (active) setFeaturedColleges([])
      })
      .finally(() => {
        if (active) setCollegesLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const path = searchTarget === 'courses' ? '/courses' : '/colleges'
    const q = searchQuery.trim()
    navigate(q ? `${path}?search=${encodeURIComponent(q)}` : path)
  }

  return (
    <div className="min-h-screen bg-[#F2F7FF] dark:bg-[#081023]">
      <Navbar />

      {/* Hero Section */}
      <section className="border-b border-slate-200/70 bg-gradient-to-b from-[#EFF5FF] to-[#F2F7FF] dark:border-slate-800 dark:from-[#0B152C] dark:to-[#081023]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#1D63ED] dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              Your Complete Education &amp; Career Guidance Platform
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#0F1F40] dark:text-white sm:text-5xl">
              Discover Your Path. <span className="text-[#1D63ED] dark:text-blue-400">Design Your Future.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Explore courses after 10th, Intermediate, Diploma, or Degree, compare colleges across
              India, and plan your career with structured, verified guidance.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-7 flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:flex-row sm:items-center"
            >
              <div className="relative flex flex-1 items-center">
                <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search colleges, branches, or tech courses..."
                  className="w-full bg-transparent py-2 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-white"
                />
              </div>
              <select
                aria-label="Search category"
                value={searchTarget}
                onChange={(e) => setSearchTarget(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="colleges">Colleges</option>
                <option value="courses">Courses</option>
              </select>
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-[#1D63ED] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1552CC]"
              >
                Search
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1D63ED] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1552CC]"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/colleges"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Explore Colleges
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <LoginIllustration />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-10">
        {/* Platform Overview & Guidance Pillars */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[#0F1F40] dark:text-white">
              What is Study Career Guide?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Study Career Guide is a personalized education and career planning platform built for students across
              10th Standard, Intermediate (MPC, BiPC &amp; more), and B.Tech. Discover verified courses, compare
              colleges, track entrance exams, and get instant guidance from our AI Career Assistant.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'After 10th & Intermediate',
                desc: 'Compare MPC, BiPC, CEC, and Polytechnic Diploma pathways with entrance exam roadmaps (JEE, EAPCET, NEET).',
              },
              {
                title: 'Degree & B.Tech Courses',
                desc: 'Explore C, C++, Python, Java, React, Node.js, SQL, MongoDB, AI & ML with 5-stage roadmaps and English/Telugu tutorials.',
              },
              {
                title: 'College Discovery & Fees',
                desc: 'Filter colleges by location, branch, eligibility, admission process, sample fee structures, and branch-wise placements.',
              },
              {
                title: 'AI Career Assistant & Jobs',
                desc: 'Ask our RAG-powered AI chatbot about courses, colleges, and future job prospects tailored to your education level.',
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <h3 className="font-display text-sm font-bold text-[#0F1F40] dark:text-white">{pillar.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Explore Education */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F1F40] dark:text-white">
                Explore Education Paths
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Choose your current qualification to discover eligible academic tracks.
              </p>
            </div>
            <Link to="/register" className="text-sm font-semibold text-[#1D63ED] hover:underline dark:text-blue-400">
              Start Personalized Onboarding &rarr;
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {EDUCATION_PATHS.map((item) => (
              <Link
                key={item.title}
                to="/student/dashboard"
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <Compass className="h-6 w-6 text-[#1D63ED] dark:text-blue-400" />
                <h3 className="mt-3 font-display text-base font-bold text-[#0F1F40] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Courses */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F1F40] dark:text-white">
                Popular Courses
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                High-demand programming, full-stack, and AI skills.
              </p>
            </div>
            <Link to="/courses" className="text-sm font-semibold text-[#1D63ED] hover:underline dark:text-blue-400">
              View All 15 Courses &rarr;
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {POPULAR_COURSES.map((course) => (
              <div
                key={course.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-400">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-[#0F1F40] dark:text-white">
                    {course.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {course.description}
                  </p>
                </div>
                <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <p><strong className="text-slate-700 dark:text-slate-200">Duration:</strong> {course.duration}</p>
                  <p><strong className="text-slate-700 dark:text-slate-200">Eligibility:</strong> {course.eligibility}</p>
                  <p><strong className="text-slate-700 dark:text-slate-200">Careers:</strong> {course.careers}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Colleges (from MongoDB) */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F1F40] dark:text-white">
                Featured Colleges
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Explore IITs, NITs, IIITs, and public/private institutions across India.
              </p>
            </div>
            <Link to="/colleges" className="text-sm font-semibold text-[#1D63ED] hover:underline dark:text-blue-400">
              Browse All Colleges &rarr;
            </Link>
          </div>
          {collegesLoading ? (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-52 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {featuredColleges.map((college) => (
                <div
                  key={college._id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex h-24 items-end justify-between bg-gradient-to-r from-[#102042] to-[#1D63ED] p-4 text-white">
                      <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold">
                        {college.type}
                      </span>
                      <Building2 className="h-5 w-5 text-blue-200" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-base font-bold text-[#0F1F40] dark:text-white">
                        {college.name}
                      </h3>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-[#1D63ED]" />
                        {college.city}, {college.state}
                      </p>
                      <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
                        {(college.branches || []).slice(0, 3).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-slate-100 px-5 py-3 dark:border-slate-800">
                    <Link
                      to={`/colleges/${college._id}`}
                      className="text-sm font-semibold text-[#1D63ED] hover:underline dark:text-blue-400"
                    >
                      View Details &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Popular Careers & Entrance Exams */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-[#0F1F40] dark:text-white">
              Popular Career Paths
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Explore roles across engineering, data, healthcare, government, and design.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {POPULAR_CAREERS.map((career) => (
                <div
                  key={career}
                  className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs font-semibold text-[#0F1F40] dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#1D63ED] dark:text-blue-400" />
                  <span>{career}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-[#0F1F40] dark:text-white">
              Major Entrance Examinations
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Always confirm official dates on the conducting agency&apos;s website.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {ENTRANCE_EXAMS.map((exam) => (
                <div
                  key={exam.name}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/70"
                >
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#0F1F40] dark:text-white">
                    <Award className="h-3.5 w-3.5 text-amber-500" />
                    {exam.name}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">{exam.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works & Why Choose Us */}
        <section className="grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="font-display text-xs font-extrabold tracking-widest text-[#1D63ED] dark:text-blue-400">
                STEP {step.step}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#0F1F40] dark:text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {step.desc}
              </p>
            </div>
          ))}
        </section>

        {/* AI Career Assistant CTA */}
        <section className="rounded-2xl bg-gradient-to-r from-[#102042] via-[#1D4ED8] to-[#2563EB] p-8 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <Bot className="h-3.5 w-3.5" />
                AI Career Assistant
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                Need Help Choosing Courses or Colleges?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">
                Ask questions about eligibility, career roadmaps, and college comparisons tailored
                to your education level.
              </p>
            </div>
            <Link
              to="/student/ai-assistant"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#102042] shadow-sm transition hover:bg-blue-50"
            >
              Open AI Assistant
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Why Choose Us & Sample Scenarios */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#0F1F40] dark:text-white">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              Why Choose Study Career Guide
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>Personalized guidance for 10th, Intermediate, Diploma, UG, and PG students.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>Transparent college &amp; course information without fabricated placement claims.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>Secure authentication with email/password and Google Sign-In.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#0F1F40] dark:text-white">
              <Users className="h-5 w-5 text-[#1D63ED] dark:text-blue-400" />
              Sample Student Use Cases
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Illustrative sample scenarios showing how students use the platform:
            </p>
            <div className="mt-4 space-y-3">
              {SAMPLE_STORIES.map((story) => (
                <div
                  key={story.name}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/70"
                >
                  <p className="text-xs font-bold text-[#0F1F40] dark:text-white">{story.name}</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">&ldquo;{story.quote}&rdquo;</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default HomePage
