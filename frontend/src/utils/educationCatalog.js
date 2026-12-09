export const EDUCATION_LEVELS = [
  {
    id: '10th Class',
    label: '10th Class',
    subtitle: 'SSC / CBSE / ICSE Board',
    description: 'Junior colleges, Intermediate streams (MPC/BiPC/MEC/CEC), Polytechnic & ITI paths.',
  },
  {
    id: 'Intermediate / 11th Class',
    label: 'Intermediate / 11th Class',
    subtitle: 'Junior College Year 1',
    description: 'Foundation syllabus, board prep, and early JEE / NEET / EAPCET / CUET readiness.',
  },
  {
    id: 'Intermediate / 12th Class',
    label: 'Intermediate / 12th Class',
    subtitle: 'Junior College / 10+2 Final Year',
    description: 'Degree admissions, B.Tech/MBBS/BCA/B.Com courses, entrance exams & scholarships.',
  },
  {
    id: 'Diploma',
    label: 'Diploma',
    subtitle: 'Polytechnic Engineering / Technical',
    description: 'Lateral entry B.Tech (ECET), core engineering jobs, and skill certifications.',
  },
  {
    id: 'ITI',
    label: 'ITI',
    subtitle: 'Industrial Training Institute',
    description: 'Apprenticeships, trade certifications, polytechnic bridge options, and PSU/railway roles.',
  },
  {
    id: 'Undergraduate',
    label: 'Undergraduate (Degree / B.Tech)',
    subtitle: 'B.Tech, B.Sc, B.Com, B.A., BCA, BBA',
    description: 'PG admissions, DSA & placement prep, internships, GATE / CAT / UPSC & career paths.',
  },
  {
    id: 'Postgraduate',
    label: 'Postgraduate',
    subtitle: 'M.Tech, MBA, MCA, M.Sc, M.Com, M.A.',
    description: 'PhD & research tracks, NET/GATE, executive specializations, and leadership roles.',
  },
  {
    id: 'Other',
    label: 'Other Qualification',
    subtitle: 'Bridge / Vocational / Open Schooling',
    description: 'Flexible skill pathways, foundation degrees, and certification guidance.',
  },
]

export const INTEREST_OPTIONS = [
  'Software & Technology',
  'Engineering & Core Sciences',
  'Medical & Healthcare',
  'Business & Management',
  'Finance & Banking',
  'Government & Civil Services',
  'Data Science & AI',
  'Design & Creative Arts',
  'Teaching & Research',
  'Skilled Trades & Vocational',
]

export const LANGUAGE_OPTIONS = [
  'English',
  'Telugu',
  'Hindi',
  'Tamil',
  'Kannada',
  'Malayalam',
  'Marathi',
  'Other',
]

const CATALOG_BY_LEVEL = {
  '10th Class': {
    badge: '10th Class Track',
    dashboardSubtitle:
      'Focused on Intermediate streams, Polytechnic/ITI options, 10th board subjects, and nearby junior colleges.',
    courseOptions: ['10th SSC (State Board)', '10th CBSE', '10th ICSE', '10th Open School'],
    streamOptions: ['General / All Subjects', 'Mathematics & Science Focus', 'Commerce & Arts Readiness'],
    courses: [
      {
        title: 'Intermediate MPC (Maths, Physics, Chemistry)',
        duration: '2 Years',
        eligibility: '10th Class Pass',
        category: 'Intermediate Stream',
        outcome: 'Opens B.Tech, B.Sc, BCA, Architecture, Defence (NDA)',
      },
      {
        title: 'Intermediate BiPC (Biology, Physics, Chemistry)',
        duration: '2 Years',
        eligibility: '10th Class Pass',
        category: 'Intermediate Stream',
        outcome: 'Opens MBBS, BDS, B.Pharmacy, Nursing, Agriculture, Biotechnology',
      },
      {
        title: 'Intermediate MEC / CEC',
        duration: '2 Years',
        eligibility: '10th Class Pass',
        category: 'Commerce & Economics',
        outcome: 'Opens B.Com, BBA, CA Foundation, Economics, Law (CLAT)',
      },
      {
        title: 'Polytechnic Diploma (CSE, ECE, Mechanical, Civil)',
        duration: '3 Years',
        eligibility: '10th Class Pass + State POLYCET',
        category: 'Diploma',
        outcome: 'Junior Engineer roles or Lateral Entry into 2nd-year B.Tech via ECET',
      },
      {
        title: 'ITI Vocational Trades (Electrician, Fitter, COPA)',
        duration: '1–2 Years',
        eligibility: '10th Class Pass',
        category: 'Vocational / Skill',
        outcome: 'Apprenticeships, Railways/PSU Technician posts, Self-Employment',
      },
    ],
    subjects: [
      { name: 'Mathematics', focus: 'Algebra, Geometry, Trigonometry, Mensuration, Statistics' },
      { name: 'Physical Science', focus: 'Motion, Light, Electricity, Chemical Equations, Acids & Bases' },
      { name: 'Biological Science', focus: 'Nutrition, Respiration, Genetics, Ecology' },
      { name: 'Social Studies', focus: 'Indian History, Civics, Geography, Contemporary Economy' },
      { name: 'English & Languages', focus: 'Reading Comprehension, Grammar, Structured Writing' },
    ],
    studyMaterials: [
      { title: '10th Board Chapter-wise Revision Notes', type: 'Notes & Syllabus', tag: 'Core Board Prep' },
      { title: 'Formula & Theorem Quick Sheet (Maths + Physics)', type: 'Cheat Sheet', tag: 'Daily Revision' },
      { title: 'Previous 5 Years SSC / CBSE Question Papers', type: 'Past Papers', tag: 'Practice' },
      { title: 'POLYCET & Junior College Entrance Mock Test', type: 'Mock Test', tag: 'Entrance Prep' },
    ],
    colleges: [
      {
        name: 'Government Junior College (District Center)',
        type: 'Government Junior College',
        courses: 'MPC, BiPC, MEC, CEC',
        eligibility: '10th Pass Merit',
        feeNote: 'Nominal government fee structure (varies by state)',
        locationMatch: 'Available across district & mandal headquarters',
      },
      {
        name: 'Government Polytechnic Institute',
        type: 'Government Polytechnic',
        courses: 'Diploma in CSE, ECE, EEE, Mechanical, Civil',
        eligibility: '10th Pass + State POLYCET Rank',
        feeNote: 'State-regulated tuition fee with scholarship eligibility',
        locationMatch: 'Regional & district polytechnic centers',
      },
      {
        name: 'Government ITI Training Center',
        type: 'Government ITI',
        courses: 'Electrician, Fitter, Welder, COPA',
        eligibility: '10th Pass Merit',
        feeNote: 'Subsidized vocational training',
        locationMatch: 'District & industrial cluster locations',
      },
    ],
    entranceExams: [
      { name: 'POLYCET', purpose: 'Polytechnic Diploma admissions after 10th', eligibility: '10th Class appearing/passed' },
      { name: 'TSRJC / APRJC CET', purpose: 'Residential Junior College admissions', eligibility: '10th Class Merit + Entrance' },
      { name: 'NMMS / State Merit Scholarships', purpose: 'Financial scholarship support for Class 9–12', eligibility: 'Class 8/10 eligibility criteria' },
    ],
    careers: [
      { title: 'Software & Engineering Track (via MPC -> B.Tech)', context: 'Long-term STEM path' },
      { title: 'Medical & Healthcare Track (via BiPC -> NEET)', context: 'Long-term Clinical & Life Sciences' },
      { title: 'Junior Technician / PSU Apprentice (via Polytechnic / ITI)', context: 'Early career readiness in 2–3 years' },
    ],
    studyPlan: [
      'Morning (6:30–7:30 AM): Mathematics problem practice (10–15 problems daily)',
      'Afternoon / Evening (5:00–6:30 PM): Physical & Biological Science concepts + diagrams',
      'Night (8:00–9:00 PM): Social Studies / Language revision + 1 previous paper section',
      'Weekend: Timed chapter mock test & stream exploration with parents/mentors',
    ],
  },

  'Intermediate / 12th Class': {
    badge: 'Intermediate (10+2) Track',
    dashboardSubtitle:
      'Tailored for 10+2 students preparing for B.Tech/Degree/Medical admissions, entrance exams, and scholarships.',
    courseOptions: [
      'Intermediate 12th (State Board)',
      'Class 12 CBSE',
      'Class 12 ISC',
      'Intermediate 11th (First Year)',
    ],
    streamOptions: ['MPC', 'BiPC', 'MEC', 'CEC', 'HEC / Arts'],
    courses: [
      {
        title: 'B.Tech / B.E. (CSE, AI & ML, ECE, Mechanical, Civil)',
        duration: '4 Years',
        eligibility: '10+2 MPC + JEE Main / State EAPCET',
        category: 'Engineering',
        outcome: 'Software Engineer, Core Engineer, Higher Studies (M.Tech / MBA)',
      },
      {
        title: 'MBBS / BDS / B.Pharmacy / B.Sc Nursing',
        duration: '4–5.5 Years',
        eligibility: '10+2 BiPC + NEET UG / State Counselling',
        category: 'Medical & Allied Health',
        outcome: 'Doctor, Dentist, Clinical Pharmacist, Healthcare Specialist',
      },
      {
        title: 'BCA / B.Sc Computer Science / Data Science',
        duration: '3 Years',
        eligibility: '10+2 (Maths/CS preferred) + University Merit / CUET',
        category: 'Computing & IT',
        outcome: 'Full-Stack Developer, Data Analyst, MCA Track',
      },
      {
        title: 'B.Com (Honours) / BBA / Integrated MBA',
        duration: '3–5 Years',
        eligibility: '10+2 Any Stream (MEC/CEC preferred) + CUET / IPMAT',
        category: 'Commerce & Management',
        outcome: 'Financial Analyst, Chartered Accountant, Business Manager',
      },
    ],
    subjects: [
      { name: 'Mathematics / Biology', focus: 'Calculus, Vectors, Probability (MPC) or Genetics, Physiology (BiPC)' },
      { name: 'Physics', focus: 'Electrostatics, Optics, Modern Physics, Semiconductors' },
      { name: 'Chemistry', focus: 'Physical Kinetics, Coordination Compounds, Organic Mechanisms' },
      { name: 'Commerce / Economics (MEC/CEC)', focus: 'Financial Accounting, Macroeconomics, Business Studies' },
    ],
    studyMaterials: [
      { title: '10+2 Complete Syllabus & Chapter Weightage Guide', type: 'Syllabus', tag: 'Board + Entrance' },
      { title: 'JEE / NEET / EAPCET High-Yield Formula Compendium', type: 'Notes', tag: 'Quick Review' },
      { title: 'Topic-wise Practice Question Bank & Mock Papers', type: 'Practice', tag: 'Timed Drills' },
      { title: 'Scholarship & Counselling Document Checklist', type: 'Admissions', tag: 'Important' },
    ],
    colleges: [
      {
        name: 'IITs & NITs (National Engineering Institutes)',
        type: 'Public / Central Institute',
        courses: 'B.Tech, Dual Degree B.Tech + M.Tech',
        eligibility: '10+2 MPC + JEE Main / JEE Advanced',
        feeNote: 'Refer to official JoSAA & institute portals for current fee waivers',
        locationMatch: 'Pan-India (state-wise NIT home quota available)',
      },
      {
        name: 'State University & Affiliated Engineering / Degree Colleges',
        type: 'State Government & Private Colleges',
        courses: 'B.Tech, B.Sc, B.Com, BBA, BCA',
        eligibility: '10+2 + State EAPCET / DOST / University Counselling',
        feeNote: 'State fee reimbursement / scholarship schemes where eligible',
        locationMatch: 'Filtered by your selected state, district & city',
      },
      {
        name: 'Government Medical & Pharmacy Colleges',
        type: 'Government / Public',
        courses: 'MBBS, BDS, B.Pharmacy',
        eligibility: '10+2 BiPC + NEET UG',
        feeNote: 'Official state medical counselling fee schedule',
        locationMatch: 'State & All-India Quota seats',
      },
    ],
    entranceExams: [
      { name: 'JEE Main & JEE Advanced', purpose: 'NITs, IIITs, CFTIs, and IIT admissions', eligibility: '10+2 with Physics, Chemistry, Mathematics' },
      { name: 'TG / AP EAPCET (EAMCET)', purpose: 'State Engineering, Agriculture & Pharmacy admissions', eligibility: '10+2 MPC or BiPC' },
      { name: 'NEET UG', purpose: 'MBBS, BDS, AYUSH & Nursing admissions', eligibility: '10+2 with Physics, Chemistry, Biology' },
      { name: 'CUET UG', purpose: 'Central & participating university undergraduate degrees', eligibility: '10+2 Pass' },
    ],
    careers: [
      { title: 'Software Developer / AI Engineer', context: 'Via B.Tech CSE / BCA / B.Sc CS' },
      { title: 'Medical Doctor / Clinical Researcher', context: 'Via MBBS / B.Pharmacy / Life Sciences' },
      { title: 'Chartered Accountant / Financial Analyst', context: 'Via B.Com / CA / BBA' },
    ],
    studyPlan: [
      'Daily Block 1 (2 hrs): Core concept revision + board long-answer practice',
      'Daily Block 2 (2 hrs): 45–60 timed MCQs for JEE / NEET / EAPCET / CUET',
      'Daily Block 3 (45 mins): Error notebook review of weak topics',
      'Weekly: 1 full 3-hour CBT mock test + counselling deadline check',
    ],
  },

  Diploma: {
    badge: 'Diploma / Polytechnic Track',
    dashboardSubtitle:
      'Designed for Polytechnic students exploring ECET lateral-entry B.Tech admissions, core jobs, and skill certifications.',
    courseOptions: [
      'Diploma in Computer Engineering (DCSE)',
      'Diploma in Electronics & Communication (DECE)',
      'Diploma in Electrical & Electronics (DEEE)',
      'Diploma in Mechanical Engineering (DME)',
      'Diploma in Civil Engineering (DCE)',
    ],
    streamOptions: ['Computer / IT', 'Electronics & Electrical', 'Mechanical / Automobile', 'Civil / Architecture'],
    courses: [
      {
        title: 'B.Tech Lateral Entry (Direct 2nd Year)',
        duration: '3 Years',
        eligibility: '3-Year Diploma + State ECET Rank',
        category: 'Higher Engineering',
        outcome: 'B.Tech graduate eligibility for MNC placements & GATE',
      },
      {
        title: 'AMIE / Part-Time B.E. for Working Technicians',
        duration: '3–4 Years',
        eligibility: 'Diploma in Engineering',
        category: 'Flexible Degree',
        outcome: 'Upgrade qualification while gaining industry experience',
      },
      {
        title: 'Industry Skill Certifications (PLC/SCADA, AutoCAD, Cloud, Full-Stack)',
        duration: '3–6 Months',
        eligibility: 'Diploma Pursuing / Completed',
        category: 'Skill Development',
        outcome: 'Higher readiness for core manufacturing & IT roles',
      },
    ],
    subjects: [
      { name: 'Engineering Mathematics (ECET)', focus: 'Matrices, Differential Equations, Laplace Transforms, Calculus' },
      { name: 'Core Branch Theory', focus: 'Circuits/Digital Logic, Thermodynamics, Strength of Materials, or C/DBMS' },
      { name: 'Workshop & Industrial Training', focus: 'Practical lab execution, CAD/drafting, troubleshooting' },
    ],
    studyMaterials: [
      { title: 'State ECET Syllabus & Branch-wise Weightage', type: 'Syllabus', tag: 'Lateral Entry' },
      { title: 'Engineering Mathematics + Physics + Chemistry Notes', type: 'Notes', tag: 'Common ECET Paper' },
      { title: 'Core Branch Objective Question Bank', type: 'Practice', tag: 'ECET + PSU' },
      { title: 'Industrial Internship & Resume Template', type: 'Career Kit', tag: 'Placement' },
    ],
    colleges: [
      {
        name: 'State Government & Autonomous Engineering Colleges (Lateral Entry)',
        type: 'Government / Autonomous',
        courses: '2nd-Year B.Tech Lateral Entry (10% supernumerary seats)',
        eligibility: 'Diploma Pass + ECET Rank',
        feeNote: 'Lateral-entry counselling & fee structure per state portal',
        locationMatch: 'Available across your state & nearby cities',
      },
      {
        name: 'National Skill Training Institutes (NSTI) / Tool Rooms',
        type: 'Central Skill Institute',
        courses: 'Advanced CNC, Robotics, Embedded Systems',
        eligibility: 'Diploma / ITI Pass',
        feeNote: 'Subsidized government skill programs',
        locationMatch: 'Regional industrial hubs',
      },
    ],
    entranceExams: [
      { name: 'State ECET (AP / TS ECET, JELET, etc.)', purpose: 'Lateral entry directly into 2nd year B.Tech / B.Pharm', eligibility: 'Diploma final year / completed' },
      { name: 'SSC JE / RRB JE', purpose: 'Junior Engineer recruitment in Central Government & Railways', eligibility: '3-Year Diploma in relevant branch' },
    ],
    careers: [
      { title: 'Junior Engineer (SSC JE / State Discoms / Construction)', context: 'Direct eligibility after Diploma' },
      { title: 'Graduate Engineer (after Lateral-Entry B.Tech)', context: 'Expanded MNC & GATE opportunities' },
      { title: 'CAD / Automation / IT Support Specialist', context: 'Immediate industry entry' },
    ],
    studyPlan: [
      '45 mins/day: ECET Common Paper (Maths, Physics, Chemistry)',
      '60 mins/day: Core branch MCQs & practical diagram revision',
      '30 mins/day: Portfolio / industrial project documentation',
    ],
  },

  Undergraduate: {
    badge: 'Undergraduate / B.Tech Track',
    dashboardSubtitle:
      'Built for Degree & B.Tech students focusing on DSA/technical mastery, internships, placements, and PG exams.',
    courseOptions: [
      'B.Tech / B.E.',
      'B.Sc (Computer Science / Sciences)',
      'BCA (Computer Applications)',
      'B.Com / BBA',
      'B.A.',
    ],
    streamOptions: [
      'Computer Science / AI / IT',
      'ECE / EEE / Core Engineering',
      'Pure Sciences / Mathematics',
      'Commerce / Management / Humanities',
    ],
    courses: [
      {
        title: 'M.Tech / M.E. (Specializations in AI, VLSI, Power, Structural)',
        duration: '2 Years',
        eligibility: 'B.Tech / M.Sc + GATE',
        category: 'Postgraduate Technical',
        outcome: 'R&D Engineer, Senior Specialist, Academia',
      },
      {
        title: 'MBA / PGDM (Finance, Product, Operations, Analytics)',
        duration: '2 Years',
        eligibility: 'Any Bachelor Degree (min 50%) + CAT / XAT / ICET',
        category: 'Management',
        outcome: 'Product Manager, Consultant, Business Leader',
      },
      {
        title: 'MCA / M.Sc Data Science',
        duration: '2 Years',
        eligibility: 'BCA / B.Sc / B.Tech + NIMCET / CUET PG',
        category: 'Computing PG',
        outcome: 'Software Architect, ML Engineer, Data Scientist',
      },
    ],
    subjects: [
      { name: 'Data Structures & Algorithms', focus: 'Arrays, Trees, Graphs, Dynamic Programming, Complexity Analysis' },
      { name: 'Core CS / Branch Foundations', focus: 'Operating Systems, DBMS, Computer Networks, OOP' },
      { name: 'Quantitative Aptitude & Communication', focus: 'Logical Reasoning, Verbal Ability, Mock HR & Technical Interviews' },
      { name: 'Higher Studies & Competitive Track', focus: 'GATE Core Syllabus / CAT DI-LR / UPSC GS Foundations' },
    ],
    studyMaterials: [
      { title: 'DSA Sheet & System Design Starter Guide', type: 'Technical Prep', tag: 'Placements' },
      { title: 'Aptitude, Reasoning & Interview Question Bank', type: 'Placement Prep', tag: 'Campus Hiring' },
      { title: 'GATE / CAT / CUET PG Subject Roadmaps', type: 'PG Prep', tag: 'Higher Studies' },
      { title: 'ATS Resume & GitHub Portfolio Checklist', type: 'Career Kit', tag: 'Internships' },
    ],
    colleges: [
      {
        name: 'IITs, IISc & NITs (Postgraduate Admissions)',
        type: 'Public / Institute of National Importance',
        courses: 'M.Tech, M.S. (Research), MBA',
        eligibility: 'B.Tech / Bachelor Degree + GATE / CAT',
        feeNote: 'GATE-qualified M.Tech students typically qualify for AICTE/MHRD stipend rules',
        locationMatch: 'Pan-India research & engineering campuses',
      },
      {
        name: 'IIMs & Top State Universities',
        type: 'Public / Autonomous',
        courses: 'MBA, MCA, M.Sc, M.Com',
        eligibility: 'Bachelor Degree + CAT / CUET PG / State ICET',
        feeNote: 'Verify exact tuition & scholarship details on official admission portal',
        locationMatch: 'Pan-India & state university campuses',
      },
    ],
    entranceExams: [
      { name: 'GATE', purpose: 'M.Tech/PhD admissions & PSU recruitment', eligibility: '3rd/Final year or completed B.Tech / M.Sc' },
      { name: 'CAT / State ICET', purpose: 'IIM & university MBA/MCA admissions', eligibility: 'Undergraduate degree (final year eligible)' },
      { name: 'UPSC CSE / SSC CGL / IBPS PO', purpose: 'Civil Services, Central Govt & Banking careers', eligibility: 'Recognized Bachelor Degree' },
    ],
    careers: [
      { title: 'Software Engineer / Full-Stack Developer', context: 'Product & service tech companies' },
      { title: 'Data Scientist / Analytics Engineer', context: 'Python, SQL, Statistics & ML projects' },
      { title: 'Management Trainee / Civil Services Officer', context: 'MBA or Competitive Exam tracks' },
    ],
    studyPlan: [
      '60 mins/day: 2 DSA / core technical problems or domain numericals',
      '45 mins/day: Core CS / GATE / CAT concept study',
      '30 mins/day: Aptitude + communication / mock interview practice',
      'Weekend: Build & deploy 1 portfolio project feature or take 1 full mock test',
    ],
  },

  Postgraduate: {
    badge: 'Postgraduate & Research Track',
    dashboardSubtitle:
      'Focused on advanced specializations, PhD/research pathways, NET/GATE fellowships, and senior career growth.',
    courseOptions: ['M.Tech / M.E.', 'MBA / PGDM', 'MCA', 'M.Sc', 'M.Com / M.A.'],
    streamOptions: ['Research & Academia', 'AI / Deep Tech Specialization', 'Executive Management & Consulting', 'Public Policy & Competitive Exams'],
    courses: [
      {
        title: 'Ph.D. / Direct Doctoral Research Fellowships',
        duration: '3–5 Years',
        eligibility: 'Postgraduate Degree + UGC-NET / CSIR-NET / GATE',
        category: 'Research',
        outcome: 'University Professor, Principal Research Scientist, R&D Lead',
      },
      {
        title: 'Executive Certifications (Cloud Architect, Quantitative Finance, Product)',
        duration: '3–9 Months',
        eligibility: 'Postgraduate Pursuing / Completed',
        category: 'Professional Specialization',
        outcome: 'Senior Architect, Lead Analyst, Domain Consultant',
      },
    ],
    subjects: [
      { name: 'Research Methodology & Literature Review', focus: 'Experimental design, academic writing, peer-reviewed publishing' },
      { name: 'Advanced Domain Specialization', focus: 'Distributed Systems, Deep Learning, Econometrics, or Strategic Management' },
      { name: 'Fellowship & Leadership Readiness', focus: 'UGC/CSIR-NET Paper 1 & 2, Grant proposals, Executive case studies' },
    ],
    studyMaterials: [
      { title: 'UGC-NET / CSIR-NET Paper 1 & Subject Syllabus', type: 'Fellowship Prep', tag: 'JRF / Assistant Professor' },
      { title: 'Research Paper Reading & Proposal Writing Guide', type: 'Research Guide', tag: 'PhD Readiness' },
      { title: 'Senior Role Interview & Case Study Framework', type: 'Career Growth', tag: 'Leadership' },
    ],
    colleges: [
      {
        name: 'IISc Bengaluru, IITs & Central Universities (Doctoral Programs)',
        type: 'Public Research University',
        courses: 'Ph.D., Post-Doctoral Fellowships',
        eligibility: 'Master Degree + GATE / NET / Institute Interview',
        feeNote: 'JRF/Institute fellowships subject to official UGC/MoE norms',
        locationMatch: 'National research centers',
      },
    ],
    entranceExams: [
      { name: 'UGC-NET / CSIR-NET', purpose: 'Junior Research Fellowship (JRF) & Assistant Professor eligibility', eligibility: 'Master degree (min 55% general / applicable relaxations)' },
      { name: 'GATE / Institutional PhD Tests', purpose: 'Doctoral engineering & science fellowships', eligibility: 'M.Tech / M.Sc / B.Tech criteria' },
    ],
    careers: [
      { title: 'Assistant Professor / Research Scientist', context: 'Universities, CSIR/DRDO/ISRO & corporate R&D labs' },
      { title: 'Senior Product Manager / Principal Engineer', context: 'High-impact industry leadership' },
      { title: 'Policy Analyst / Management Consultant', context: 'Think tanks & consulting firms' },
    ],
    studyPlan: [
      '60 mins/day: Deep research paper reading or NET/GATE advanced problem set',
      '45 mins/day: Portfolio / publication / leadership case study work',
      'Weekly: Connect with faculty mentors or industry peers for review',
    ],
  },
}

// Map aliases cleanly so every education level gets tailored content without duplicating objects.
CATALOG_BY_LEVEL['Intermediate / 11th Class'] = {
  ...CATALOG_BY_LEVEL['Intermediate / 12th Class'],
  badge: 'Intermediate (11th Class) Track',
  dashboardSubtitle:
    'Built for 11th-class students mastering foundational subjects while preparing early for 12th boards and entrance exams.',
}

CATALOG_BY_LEVEL.ITI = {
  ...CATALOG_BY_LEVEL.Diploma,
  badge: 'ITI / Vocational Track',
  dashboardSubtitle:
    'Focused on ITI trade mastery, NAPS apprenticeships, Polytechnic bridge admissions, and technician careers.',
  courseOptions: ['ITI Electrician', 'ITI Fitter', 'ITI COPA', 'ITI Mechanic / Welder'],
}

CATALOG_BY_LEVEL.Other = {
  ...CATALOG_BY_LEVEL['10th Class'],
  badge: 'Flexible Guidance Track',
  dashboardSubtitle:
    'Explore foundational courses, skill certifications, nearby institutions, and career paths.',
  courseOptions: ['Open Schooling (NIOS)', 'Skill / Vocational Certificate', 'Bridge Program'],
}

export function getCatalogForLevel(level) {
  return CATALOG_BY_LEVEL[level] || CATALOG_BY_LEVEL['Intermediate / 12th Class']
}
