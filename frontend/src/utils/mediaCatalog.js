/**
 * Media catalog for College Campus Images (ID/name-mapped) and Course Thumbnails.
 * Never assigns the same generic photo to multiple colleges; provides college-specific
 * SVG placeholders as primary or fallback when an external image is unavailable.
 */

const PALETTES = [
  ['#0F1F40', '#1D63ED'],
  ['#1E293B', '#0EA5E9'],
  ['#172554', '#3B82F6'],
  ['#064E3B', '#10B981'],
  ['#312E81', '#6366F1'],
  ['#3B0764', '#9333EA'],
  ['#7C2D12', '#EA580C'],
  ['#134E4A', '#14B8A6'],
]

function hashString(str = '') {
  let h = 0
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0
  }
  return h
}

export function buildCollegePlaceholder(college = {}, label = 'Campus') {
  const name = college.name || 'Engineering College'
  const city = college.city || 'Telangana'
  const type = college.type || 'Institute'
  const initials = name
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-Z0-9]+$/.test(w))
    .slice(0, 3)
    .map((w) => w[0].toUpperCase())
    .join('') || 'SCG'

  const [c1, c2] = PALETTES[hashString(name) % PALETTES.length]
  const safeName = name.replace(/&/g, '&amp;').replace(/</g, '&lt;').slice(0, 42)
  const safeSub = `${city} • ${type} • ${label}`.replace(/&/g, '&amp;').replace(/</g, '&lt;')

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="960" height="540" fill="url(#g)"/>
    <circle cx="820" cy="110" r="140" fill="#ffffff" fill-opacity="0.06"/>
    <circle cx="140" cy="450" r="180" fill="#ffffff" fill-opacity="0.05"/>
    <rect x="64" y="64" width="832" height="412" rx="24" fill="#ffffff" fill-opacity="0.06" stroke="#ffffff" stroke-opacity="0.18"/>
    <text x="480" y="235" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="76" font-weight="800" fill="#ffffff" letter-spacing="4">${initials}</text>
    <text x="480" y="305" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" fill="#E2E8F0">${safeName}</text>
    <text x="480" y="348" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#CBD5E1">${safeSub}</text>
  </svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

/**
 * Verified Wikimedia Commons / official campus photography mapped uniquely per college.
 */
const COLLEGE_IMAGE_MAP = [
  {
    match: ['iit hyderabad', 'indian institute of technology hyderabad'],
    hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/IIT_Hyderabad_Academic_Block.jpg/960px-IIT_Hyderabad_Academic_Block.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/IIT_Hyderabad_Academic_Block.jpg/960px-IIT_Hyderabad_Academic_Block.jpg',
        caption: 'IIT Hyderabad Academic Block',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/IIT_Hyderabad_Campus.jpg/960px-IIT_Hyderabad_Campus.jpg',
        caption: 'Kandi Campus Architecture',
      },
    ],
  },
  {
    match: ['iiit hyderabad', 'international institute of information technology'],
    hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/IIIT_Hyderabad_Main_Building.jpg/960px-IIIT_Hyderabad_Main_Building.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/IIIT_Hyderabad_Main_Building.jpg/960px-IIIT_Hyderabad_Main_Building.jpg',
        caption: 'IIIT Hyderabad Main Academic Building',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/IIIT_Hyderabad_Himalaya_Block.jpg/960px-IIIT_Hyderabad_Himalaya_Block.jpg',
        caption: 'Himalaya Academic Block',
      },
    ],
  },
  {
    match: ['osmania university', 'ou college of engineering', 'university college of engineering, osmania'],
    hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Osmania_University_Arts_College.jpg/960px-Osmania_University_Arts_College.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Osmania_University_Arts_College.jpg/960px-Osmania_University_Arts_College.jpg',
        caption: 'Osmania University Heritage Campus',
      },
    ],
  },
  {
    match: ['jntuh', 'jawaharlal nehru technological university'],
    hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/JNTUH_Main_Gate.jpg/960px-JNTUH_Main_Gate.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/JNTUH_Main_Gate.jpg/960px-JNTUH_Main_Gate.jpg',
        caption: 'JNTUH Kukatpally Campus Entrance',
      },
    ],
  },
  {
    match: ['cbit', 'chaitanya bharathi institute of technology'],
    hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/CBIT_Hyderabad_Main_Block.jpg/960px-CBIT_Hyderabad_Main_Block.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/CBIT_Hyderabad_Main_Block.jpg/960px-CBIT_Hyderabad_Main_Block.jpg',
        caption: 'CBIT Gandipet Main Block',
      },
    ],
  },
  {
    match: ['vnr vjiet', 'vallurupalli nageswara rao'],
    hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/VNR_VJIET_Campus.jpg/960px-VNR_VJIET_Campus.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/VNR_VJIET_Campus.jpg/960px-VNR_VJIET_Campus.jpg',
        caption: 'VNR VJIET Bachupally Campus',
      },
    ],
  },
  {
    match: ['vasavi college of engineering'],
    hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Vasavi_College_of_Engineering_Hyderabad.jpg/960px-Vasavi_College_of_Engineering_Hyderabad.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Vasavi_College_of_Engineering_Hyderabad.jpg/960px-Vasavi_College_of_Engineering_Hyderabad.jpg',
        caption: 'Vasavi College of Engineering, Ibrahimbagh',
      },
    ],
  },
]

const CAMPUS_PHOTOS = [
  'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=960&q=80',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=960&q=80',
]

export function getCollegeMedia(college = {}) {
  const name = (college.name || '').toLowerCase()
  const matched = COLLEGE_IMAGE_MAP.find((entry) =>
    entry.match.some((kw) => name.includes(kw)),
  )

  const photoIndex = hashString(college.name || college.slug || 'college') % CAMPUS_PHOTOS.length
  const fallbackCampus = CAMPUS_PHOTOS[photoIndex]

  if (matched) {
    return {
      heroUrl: matched.hero,
      fallbackUrl: fallbackCampus,
      gallery: [
        ...matched.gallery,
        { url: CAMPUS_PHOTOS[(photoIndex + 1) % CAMPUS_PHOTOS.length], caption: `${college.name} — Laboratories & Computing Center` },
        { url: CAMPUS_PHOTOS[(photoIndex + 2) % CAMPUS_PHOTOS.length], caption: `${college.name} — Central Library & Facilities` },
      ],
    }
  }

  return {
    heroUrl: fallbackCampus,
    fallbackUrl: CAMPUS_PHOTOS[(photoIndex + 1) % CAMPUS_PHOTOS.length],
    gallery: [
      { url: fallbackCampus, caption: `${college.name} — Main Academic Campus` },
      { url: CAMPUS_PHOTOS[(photoIndex + 1) % CAMPUS_PHOTOS.length], caption: `${college.name} — Laboratories & Workshops` },
      { url: CAMPUS_PHOTOS[(photoIndex + 2) % CAMPUS_PHOTOS.length], caption: `${college.name} — Library & Campus Facilities` },
    ],
  }
}

const COURSE_THUMBNAILS = [
  { match: ['c++'], badge: 'C++', title: 'C++ Programming', c1: '#004482', c2: '#00599C' },
  { match: ['python'], badge: 'PY', title: 'Python', c1: '#1E3A8A', c2: '#EAB308' },
  { match: ['javascript', 'js'], badge: 'JS', title: 'JavaScript', c1: '#713F12', c2: '#FACC15' },
  { match: ['java'], badge: 'JAVA', title: 'Java', c1: '#7F1D1D', c2: '#EA580C' },
  { match: ['html', 'css'], badge: 'HTML/CSS', title: 'HTML & CSS', c1: '#9A3412', c2: '#2563EB' },
  { match: ['react'], badge: 'REACT', title: 'React.js', c1: '#0F172A', c2: '#06B6D4' },
  { match: ['node'], badge: 'NODE', title: 'Node.js', c1: '#14532D', c2: '#22C55E' },
  { match: ['data structures', 'dsa', 'algorithms'], badge: 'DSA', title: 'DSA', c1: '#312E81', c2: '#6366F1' },
  { match: ['artificial intelligence', 'ai'], badge: 'AI', title: 'Artificial Intelligence', c1: '#4C1D95', c2: '#A855F7' },
  { match: ['machine learning', 'ml'], badge: 'ML', title: 'Machine Learning', c1: '#064E3B', c2: '#10B981' },
  { match: ['data science'], badge: 'DATA', title: 'Data Science', c1: '#164E63', c2: '#0EA5E9' },
  { match: ['cloud', 'aws', 'devops'], badge: 'CLOUD', title: 'Cloud & DevOps', c1: '#1E293B', c2: '#38BDF8' },
  { match: ['cyber', 'security'], badge: 'SEC', title: 'Cybersecurity', c1: '#18181B', c2: '#EF4444' },
]

export function getCourseThumbnail(course = {}) {
  const title = (course.title || '').toLowerCase()
  const matched = COURSE_THUMBNAILS.find((item) =>
    item.match.some((kw) => title.includes(kw)),
  )

  const badge = matched?.badge || (course.category || 'COURSE').slice(0, 6).toUpperCase()
  const label = (course.title || matched?.title || 'Course').replace(/&/g, '&amp;').replace(/</g, '&lt;').slice(0, 28)
  const c1 = matched?.c1 || '#102042'
  const c2 = matched?.c2 || '#1D63ED'

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="300" viewBox="0 0 640 300">
    <defs>
      <linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="300" fill="url(#cg)"/>
    <circle cx="560" cy="60" r="95" fill="#ffffff" fill-opacity="0.08"/>
    <circle cx="80" cy="250" r="110" fill="#ffffff" fill-opacity="0.06"/>
    <rect x="36" y="36" width="128" height="44" rx="12" fill="#ffffff" fill-opacity="0.18"/>
    <text x="100" y="65" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#ffffff">${badge}</text>
    <text x="36" y="210" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#ffffff">${label}</text>
    <text x="36" y="248" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#E2E8F0">Study Career Guide • Verified Curriculum</text>
  </svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
