import College from '../models/College.js'
import Course from '../models/Course.js'

function buildDefaultRoadmap(title) {
  return [
    {
      stage: 'Stage 1',
      title: 'Fundamentals',
      topics: [`Introduction to ${title}`, 'Environment Setup', 'Core Syntax & Basics', 'Input / Output & Variables'],
      outcome: `Understand the core building blocks of ${title} and write your first programs.`,
    },
    {
      stage: 'Stage 2',
      title: 'Programming Logic & Control Flow',
      topics: ['Conditional Statements', 'Loops & Iteration', 'Functions & Modularity', 'Problem Solving Patterns'],
      outcome: `Build logical thinking and solve beginner-level coding exercises in ${title}.`,
    },
    {
      stage: 'Stage 3',
      title: 'Core Concepts & Data Handling',
      topics: ['Data Structures / Collections', 'Strings & File Handling', 'Error Handling', 'Debugging Techniques'],
      outcome: `Work confidently with real data structures and clean code practices in ${title}.`,
    },
    {
      stage: 'Stage 4',
      title: 'Intermediate & Applied Concepts',
      topics: ['Object-Oriented / Modular Architecture', 'APIs & Libraries', 'Performance Optimization', 'Testing Basics'],
      outcome: `Design structured, maintainable applications using ${title}.`,
    },
    {
      stage: 'Stage 5',
      title: 'Practical Development & Projects',
      topics: ['Mini Project 1', 'Capstone Project', 'Interview Questions', 'Portfolio Deployment'],
      outcome: `Complete portfolio-ready projects and prepare for technical interviews.`,
    },
  ]
}

function buildYoutubeLinks(title) {
  const qEn = encodeURIComponent(`${title} full course tutorial in English`)
  const qTe = encodeURIComponent(`${title} full course tutorial in Telugu`)
  return {
    youtubeEnglish: [
      {
        title: `${title} Full Course for Beginners (English)`,
        channel: 'freeCodeCamp / Programming with Mosh',
        url: `https://www.youtube.com/results?search_query=${qEn}`,
      },
      {
        title: `${title} Crash Course & Projects (English)`,
        channel: 'Traversy Media / Apna College',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} projects tutorial`)}`,
      },
    ],
    youtubeTelugu: [
      {
        title: `${title} Complete Tutorial in Telugu`,
        channel: 'Telugu Web Guru / Python Life / Vamsi Bhavani',
        url: `https://www.youtube.com/results?search_query=${qTe}`,
      },
      {
        title: `${title} Beginner to Advanced in Telugu`,
        channel: 'Tech Tips in Telugu / Coding Telugu',
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} in telugu`)}`,
      },
    ],
  }
}

const EXTRA_COURSES = [
  {
    title: 'C Programming',
    slug: 'c-programming',
    description: 'Master procedural programming, pointers, memory management, and problem solving from scratch.',
    category: 'Programming',
    duration: '8 Weeks',
    level: 'Beginner',
    educationLevels: ['10th Standard', 'Intermediate', 'B.Tech'],
    streams: ['MPC', 'CSE', 'General'],
    skillsCovered: ['C Syntax', 'Pointers', 'Arrays & Strings', 'Structures', 'File Handling'],
    prerequisites: ['Basic computer literacy', 'Logical thinking'],
    projects: ['Student Grade Calculator', 'Bank Account Management System (CLI)', 'Mini Quiz Game'],
    careerOpportunities: ['Embedded Systems Engineer', 'Systems Programmer', 'Software Developer'],
  },
  {
    title: 'SQL & Relational Databases',
    slug: 'sql',
    description: 'Learn database design, SQL queries, joins, aggregations, indexing, and normalization.',
    category: 'Database',
    duration: '6 Weeks',
    level: 'Beginner',
    educationLevels: ['Intermediate', 'B.Tech'],
    streams: ['MPC', 'CSE', 'General'],
    skillsCovered: ['SELECT & Joins', 'GROUP BY', 'Subqueries', 'Normalization', 'MySQL / PostgreSQL'],
    prerequisites: ['Basic computer knowledge'],
    projects: ['College Management Database', 'E-Commerce Inventory Queries', 'Library Tracking Schema'],
    careerOpportunities: ['Database Administrator', 'Data Analyst', 'Backend Developer'],
  },
  {
    title: 'MongoDB & NoSQL Databases',
    slug: 'mongodb',
    description: 'Build scalable document databases with MongoDB, Mongoose ODM, aggregation pipelines, and Atlas.',
    category: 'Database',
    duration: '5 Weeks',
    level: 'Intermediate',
    educationLevels: ['B.Tech'],
    streams: ['CSE', 'General'],
    skillsCovered: ['CRUD Operations', 'Aggregation Pipeline', 'Indexing', 'Mongoose', 'MongoDB Atlas'],
    prerequisites: ['Basic JavaScript or JSON'],
    projects: ['Student Portal Backend DB', 'Real-Time Chat Storage', 'Analytics Aggregation Dashboard'],
    careerOpportunities: ['MERN Stack Developer', 'Backend Engineer', 'Cloud Database Engineer'],
  },
  {
    title: 'Generative AI & Prompt Engineering',
    slug: 'generative-ai',
    description: 'Explore LLMs, prompt engineering, RAG architectures, LangChain, and AI application development.',
    category: 'AI & ML',
    duration: '8 Weeks',
    level: 'Intermediate',
    educationLevels: ['Intermediate', 'B.Tech'],
    streams: ['MPC', 'CSE', 'General'],
    skillsCovered: ['Prompt Engineering', 'LLMs', 'RAG', 'LangChain', 'Vector Databases'],
    prerequisites: ['Python basics'],
    projects: ['RAG Study Assistant', 'Resume Analyzer AI', 'PDF Q&A Chatbot'],
    careerOpportunities: ['AI Engineer', 'Prompt Engineer', 'LLM Application Developer'],
  },
  {
    title: 'Full Stack Web Development (MERN)',
    slug: 'full-stack-development',
    description: 'End-to-end web development with React, Node.js, Express, MongoDB, REST APIs, and deployment.',
    category: 'Web Development',
    duration: '16 Weeks',
    level: 'Intermediate',
    educationLevels: ['B.Tech'],
    streams: ['CSE', 'General'],
    skillsCovered: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Tailwind CSS'],
    prerequisites: ['HTML, CSS, and JavaScript basics'],
    projects: ['Job & Career Portal', 'E-Commerce Storefront', 'Task & Team Collaboration App'],
    careerOpportunities: ['Full Stack Developer', 'MERN Developer', 'Software Engineer'],
  },
]

export async function seedCourseAndCollegeDetails() {
  for (const item of EXTRA_COURSES) {
    await Course.updateOne(
      { slug: item.slug },
      { $setOnInsert: item },
      { upsert: true },
    )
  }

  const courses = await Course.find()
  for (const course of courses) {
    let changed = false
    if (!course.roadmap || course.roadmap.length === 0) {
      course.roadmap = buildDefaultRoadmap(course.title)
      changed = true
    }
    if (!course.syllabus || course.syllabus.length === 0) {
      course.syllabus = course.roadmap.map((r) => ({
        moduleTitle: `${r.stage}: ${r.title}`,
        topics: r.topics,
      }))
      changed = true
    }
    if (!course.youtubeEnglish || course.youtubeEnglish.length === 0) {
      const yt = buildYoutubeLinks(course.title)
      course.youtubeEnglish = yt.youtubeEnglish
      course.youtubeTelugu = yt.youtubeTelugu
      changed = true
    }
    if (!course.whyLearn) {
      course.whyLearn = `${course.title} is a high-demand skill that builds strong problem-solving foundations and opens opportunities in software engineering, analytics, and modern technology roles.`
      changed = true
    }
    if (!course.projects || course.projects.length === 0) {
      course.projects = [`${course.title} Starter App`, `${course.title} Portfolio Project`]
      changed = true
    }
    if (changed) {
      await course.save()
    }
  }

  const colleges = await College.find()
  for (const college of colleges) {
    let changed = false
    const branches = college.branches?.length ? college.branches : ['CSE', 'AI & ML', 'ECE', 'EEE']

    if (!college.branchPlacements || college.branchPlacements.length === 0) {
      college.branchPlacements = branches.slice(0, 6).map((b, idx) => ({
        branch: b,
        year: '2024-25 (SAMPLE/DEMO)',
        eligible: 120 - idx * 10,
        placed: 98 - idx * 10,
        percentage: `${Math.max(68, 88 - idx * 3)}%`,
        highestPackage: `${Math.max(10, 24 - idx * 2)} LPA`,
        averagePackage: `${(Math.max(4.5, 7.5 - idx * 0.5)).toFixed(1)} LPA`,
        recruiters: college.recruitingCompanies?.length
          ? college.recruitingCompanies.slice(0, 4)
          : ['TCS', 'Infosys', 'Accenture', 'Cognizant'],
        isSample: true,
      }))
      changed = true
    }

    if (!college.branchFees || college.branchFees.length === 0) {
      college.branchFees = branches.slice(0, 6).map((b) => ({
        branch: b,
        tuitionFee: college.type === 'Government' || college.type === 'IIT' || college.type === 'NIT'
          ? '₹45,000 - ₹1,25,000 / year (SAMPLE)'
          : '₹1,15,000 - ₹1,45,000 / year (SAMPLE)',
        otherFees: '₹15,000 / year (SAMPLE)',
        isSample: true,
      }))
      changed = true
    }

    if (!college.faqs || college.faqs.length === 0) {
      college.faqs = [
        {
          question: `How can I get admission into ${college.name}?`,
          answer: college.admissionProcess || 'Admissions are based on state/national entrance exam ranks and counselling.',
        },
        {
          question: `Does ${college.name} provide hostel and placement support?`,
          answer: `${college.hostelDetails} ${college.placementSummary}`,
        },
      ]
      changed = true
    }

    if (changed) {
      await college.save()
    }
  }
}
