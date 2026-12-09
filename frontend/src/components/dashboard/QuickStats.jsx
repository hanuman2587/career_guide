import { BookOpen, Bot, Briefcase, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * 4 Quick Action cards matching Screen 3 of the reference blueprint,
 * labeled dynamically for the active education level.
 */
function QuickStats({ levelConfig }) {
  const actions = [
    {
      title: 'Explore Courses',
      countLabel: `${levelConfig?.courses?.length || 0} Options`,
      to: '/student/courses',
      icon: BookOpen,
      iconBg: 'bg-blue-50 text-[#1D63ED]',
    },
    {
      title: 'Find Colleges',
      countLabel: `${levelConfig?.colleges?.length || 0} Near You`,
      to: '/student/colleges',
      icon: Building2,
      iconBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Explore Careers',
      countLabel: `${levelConfig?.careers?.length || 0} Paths`,
      to: '/student/careers',
      icon: Briefcase,
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Ask AI Assistant',
      countLabel: 'Personalized Guidance',
      to: '/student/ai-assistant',
      icon: Bot,
      iconBg: 'bg-sky-50 text-sky-600',
    },
  ]

  return (
    <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <Link
            key={action.title}
            to={action.to}
            className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-5 py-6 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl transition group-hover:scale-105 ${action.iconBg}`}
            >
              <Icon className="h-6 w-6" />
            </span>
            <span className="mt-3.5 font-display text-sm font-bold text-[#0F1F40]">
              {action.title}
            </span>
            <span className="mt-1 text-xs font-medium text-slate-500">{action.countLabel}</span>
          </Link>
        )
      })}
    </section>
  )
}

export default QuickStats
