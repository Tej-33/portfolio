// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Teja Thirumalasetty',
  role: 'Full-stack developer and UI/UX designer',
  location: 'Narasaraopet, India',
  timezone: 'Asia/Kolkata',
  email: 'tejthirumalasetty@gmail.com',
  available: true,
  intro: 'I build full-stack web applications and the interfaces around them. CSE (AI & ML) undergraduate working across frontend development, UI/UX design and applied machine learning.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Tej-33' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/teja-thirumalasetty290940370' },
    { label: 'Email', href: 'mailto:tejthirumalasetty@gmail.com' },
  ],
  marquee: ['Frontend development', 'UI/UX design', 'Full-stack web apps', 'Flask & Firebase', 'Python & scikit-learn', 'Responsive interfaces'],
}

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year: string
  cover: string
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  linkLabel?: string
  gallery?: string[]
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'play-together',
    title: 'Play Together',
    client: 'Personal project',
    category: 'Multiplayer web app',
    year: '2025',
    cover: '/images/aurora.jpg',
    tint: '#efe4d8',
    summary: 'A multiplayer web app for playing a handful of games with friends in real time, prototyped fast with Google AI Studio and synced through Firebase.',
    role: ['UI/UX design', 'Frontend development', 'Firebase integration'],
    deliverables: ['Flask', 'Vite', 'Firebase', 'Google AI Studio'],
    body: [
      'Play Together puts a room, a game and a scoreboard in one place. Instead of passing links around a group chat, everyone joins the same room and the board updates for all of them at once.',
      'I built it by vibe coding: describing the flow, trying it with real people, and keeping only the parts that helped. Google AI Studio sped up prototyping, Flask and Vite carried the app itself, and Firebase handled realtime synchronisation and the backend services.',
      'The interface was designed for phones first — one clear action per screen, tap targets that work with a thumb, and a lobby that shows who is waiting before you join. It is deployed and playable for anyone with the link.',
    ],
    size: 'small',
  },
  {
    slug: 'student-portal',
    title: 'Student Portal',
    client: 'Academic project',
    category: 'Frontend',
    year: '2025',
    cover: '/images/meridian.jpg',
    tint: '#dbe0f5',
    summary: 'A student resource hub, designed and built as a responsive interface with navigation that stays predictable on a phone.',
    role: ['Frontend developer', 'UI/UX'],
    deliverables: ['HTML5', 'CSS3', 'VS Code', 'GitHub Pages'],
    body: [
      'The Student Portal collects the resources a student actually needs in one place, so the page has to stay readable even when the list gets long. I designed the structure first: a small set of clear sections, consistent page headers, and links that look like links.',
      'It is built in HTML5 and CSS3 with responsive layouts rather than a framework — which meant writing the breakpoints by hand, checking the result across browsers, and keeping the markup simple enough to extend later. The whole thing is deployed on GitHub Pages.',
    ],
    size: 'small',
  },
  {
    slug: 'hr-attrition',
    title: 'HR Attrition Intelligence',
    client: 'Academic project',
    category: 'Machine learning',
    year: '2026',
    cover: '/images/hr-overview.webp',
    tint: '#f0eee8',
    link: 'https://hr-attrition-dashboard-omega.vercel.app',
    linkLabel: 'Open the live dashboard',
    gallery: ['/images/hr-overview.webp', '/images/hr-analysis.webp', '/images/hr-predict.webp'],
    summary: 'A Random Forest model that predicts employee attrition risk at 86% accuracy, served through a Flask API and read through an HR dashboard.',
    role: ['ML development', 'API', 'Dashboard'],
    deliverables: ['Python', 'scikit-learn', 'Flask', 'Firebase'],
    body: [
      'Attrition is the kind of problem where a percentage on its own is not useful to anybody. The system was built around the question an HR team actually asks: who is at risk, how badly, and why.',
      'I trained a Random Forest classifier on 1,470 HR records with 26 engineered features, reaching 86% accuracy and 0.89 AUC-ROC. The model is wrapped in a Flask REST API that returns a real-time prediction, a Low, Medium or High risk band, and the five factors contributing most to that particular result.',
      'Predictions are stored in Firebase, and an analytics dashboard segments attrition by department, role and demographics so patterns are visible before they become resignations.',
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Frontend development',
    body: 'Web interfaces in HTML, CSS and JavaScript: responsive layouts, cross-browser behaviour, and the small interactions that make a page feel finished.',
  },
  {
    title: 'UI/UX design',
    body: 'Layouts, navigation and flows designed for a phone first and scaled up from there. Prototyped quickly, checked with real people, kept only if it helps.',
  },
  {
    title: 'Full-stack web apps',
    body: 'Flask and Firebase behind the interface: realtime sync, storage, authentication and a deployment that holds up for actual users.',
  },
  {
    title: 'Applied machine learning',
    body: 'Classification models in Python and scikit-learn, served through a REST API and paired with a dashboard a person can read without a notebook.',
  },
]

export const certifications = [
  { title: 'Cyber Security Essentials', issuer: 'Wipro' },
  { title: 'Introduction to C Programming', issuer: 'Informatics Pvt. Ltd.' },
  { title: 'Oracle SQL: Concepts and Commands', issuer: 'Infosys' },
]

export const experience = [
  { period: 'Jul 2026', title: 'Frontend Development Intern, Code Alpha', detail: 'Responsive sites and UI/UX in HTML, CSS and JavaScript' },
  { period: 'Jul to Sep 2026', title: 'Data & BI Analyst Intern, Blackbucks Education', detail: 'SQL, Excel analytics and BI dashboards on real datasets' },
]

export const education = [
  { period: '2023 to 2027', title: 'B.Tech, CSE (AI & ML)', detail: 'Tirumala Engineering College, Jonnalagadda · CGPA 8.1' },
  { period: '2021 to 2023', title: 'Intermediate (MPC)', detail: 'Oxford VIT Junior College, Narasaraopet · 88.8%' },
  { period: '2020 to 2021', title: 'SSC', detail: 'ZPHS Sankara Bharathi Puram, Lingamguntla · 95th percentile' },
]
