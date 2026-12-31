import revisexShot from '../assets/revisex-shot.png';
import awsClubShot from '../assets/aws-club-shot.png';
import campusfixShot from '../assets/campusfix-shot.png';
import greenVatikaShot from '../assets/greenvatika-shot.png';
import nautixOrcaShot from '../assets/nautix-orca.jpg';
import rasikaShot from '../assets/rasika-shot.png';

export const PROFILE = {
  firstName: 'Nitesh',
  lastName: 'Chaurasiya',
  fullName: 'Nitesh Kumar Chaurasiya',
  location: 'Ghaziabad, Uttar Pradesh, India',
  college: 'Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad',
  degree: 'B.Tech in Computer Science and Engineering',
  graduation: '2024 – 2028',
  cgpa: '7.5/10',
  email: 'niteshchaurasia515@gmail.com',
  phone: '+91-8052999732',
  phoneHref: 'tel:+918052999732',
  formEndpoint: 'https://formsubmit.co/ajax/niteshchaurasia515@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/nitesh-kumar-chaurasia-38845a331',
    leetcode: 'https://leetcode.com/u/nitesh_805299/',
    github: 'https://github.com/nitesh805299',
    instagram: 'https://www.instagram.com/nitesh_805299',
  },
};

export const BG_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=70',
  about: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=70',
  interlude: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=70',
  projects: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1800&q=70',
  passions: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1800&q=70',
  contact: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=70',
};

export const PILLARS = [
  {
    iconKey: 'code',
    title: 'Full Stack Developer',
    desc: 'End-to-end MERN, Next.js & TypeScript apps — frontend, APIs, auth, databases & AWS deployment.',
  },
  {
    iconKey: 'server',
    title: 'Backend Developer',
    desc: 'REST APIs, Express, PostgreSQL/MongoDB, Prisma, atomic transactions, Redis & SSRF-safe workers.',
  },
  {
    iconKey: 'palette',
    title: 'UI/UX Design Developer',
    desc: 'User-centric flows, wireframing, design systems, smooth motion & pixel-clean interfaces.',
  },
  {
    iconKey: 'cpu',
    title: 'System Design & DSA',
    desc: 'HLD/LLD, MVC three-tier architecture, indexing, caching & active C++ problem solving on LeetCode.',
  },
];

export const STATS = [
  { num: '30+', label: 'GitHub Repos' },
  { num: '7', label: 'Flagship Projects' },
  { num: '7.5', label: 'CGPA @ AKGEC' },
  { num: '2028', label: 'B.Tech CSE Grad' },
];

export const EXPERIENCE = [
  {
    title: 'Ajay Kumar Garg Engineering College (AKGEC)',
    date: '2024 – 2028',
    desc: 'B.Tech in Computer Science & Engineering • Ghaziabad, UP • CGPA: 7.5/10',
  },
  {
    title: 'Full Stack Developer & Trainee — AWS Cloud Club, AKGEC',
    date: 'Campus Role',
    desc: 'Building society-related full-stack web solutions and collaborating across technical domains.',
  },
  {
    title: 'Core CS Foundations',
    date: 'Active',
    desc: 'Data Structures & Algorithms (C++ on LeetCode), OOPs, DBMS & System Design (HLD/LLD).',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Full Stack Web Development Training — CodeSquadz',
    date: 'Jun–Jul 2026',
    desc: '6-week job-oriented training in collaboration with AKGEC, Ghaziabad.',
  },
  {
    title: 'YUVA AI for All — IndiaAI (TCS iON)',
    date: 'Aug 2026',
    desc: 'Introductory Artificial Intelligence program offered by IndiaAI through TCS iON.',
  },
  {
    title: 'Data Analytics Job Simulation — Deloitte',
    date: 'Jul 2026',
    desc: 'Completed practical tasks in data analysis and forensic technology.',
  },
];

export const TECH_STACK = [
  'C / C++',
  'Python',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Next.js 16',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'FastAPI',
  'MongoDB',
  'PostgreSQL & SQL',
  'Prisma',
  'Playwright',
  'AWS & Docker',
  'Git / GitHub',
];

export const PROJECTS = [
  {
    id: 'rasika',
    num: '01',
    shortTitle: 'Rasika',
    eyebrow: '01 // Full-Stack • QR Ordering & KDS',
    title: 'Rasika Restaurant',
    desc: 'Full-stack 100% pure vegetarian restaurant platform featuring HMAC-signed table QR ordering (60 dishes), real-time SSE Kitchen Display (KDS), privacy-safe combined billing, and WhatsApp automation.',
    tags: ['Node.js', 'Express 5', 'PostgreSQL', 'SSE', 'Razorpay'],
    image: rasikaShot,
    live: 'https://rasika-restaurant-9262.onrender.com',
    repo: 'https://github.com/nitesh805299/Rasika-Restaurant-',
    highlights: [
      '60 pure veg & Jain dishes across 9 categories with bilingual EN/HI toggle, table reservations, multi-round bill merging, and live SSE order tracking + 5★ Google Review funnel.',
      'Real-time Kitchen Display System (/kitchen), Captain POS (/captain), Pickup TV (/display), and 9-tab Owner Admin (/admin) with printable HMAC-SHA256 signed QR stands.',
      'Hardened Express 5 security: server-side 5% GST & coupon pricing, Idempotency-Key deduplication, HttpOnly JWT + RBAC, privacy-safe wa.me bills, and 12/12 automated tests.',
    ],
    stack: ['Node.js', 'Express 5', 'PostgreSQL', 'SQLite', 'SSE', 'Zod v4', 'Razorpay', 'Tailwind CSS', 'n8n / WhatsApp'],
  },
  {
    id: 'booksbin',
    num: '02',
    shortTitle: 'BooksBin',
    eyebrow: '02 // Full-Stack • 3D Storefront',
    title: 'BooksBin Bookstore',
    desc: 'Full-stack Indian online bookstore (INR ₹) featuring an interactive 3D bookshelf storefront (incl. Hindi Literature), 593 titles across 12 shelves, atomic stock reservation, and an Admin Dashboard.',
    tags: ['Next.js 16', 'Express 5', 'TypeScript', 'PostgreSQL', 'Prisma 7'],
    image: 'https://raw.githubusercontent.com/nitesh805299/BooksBin/main/docs/screenshots/home.png',
    live: 'https://booksbin.vercel.app',
    repo: 'https://github.com/nitesh805299/BooksBin',
    highlights: [
      '593 books across 12 shelves with search, filters, wishlist, coupons, COD & Demo Online checkout.',
      'Atomic stock reservation, idempotent webhook handling, and immutable order snapshots on PostgreSQL 17 + Prisma 7.',
      'Admin Dashboard for books, inventory ledger, order status transitions, and review moderation.',
    ],
    stack: ['Next.js 16', 'Express 5', 'TypeScript', 'PostgreSQL 17', 'Prisma 7', 'Vercel', 'Render'],
  },
  {
    id: 'revisex',
    num: '03',
    shortTitle: 'ReviseX',
    eyebrow: '03 // Browser Automation • SaaS',
    title: 'ReviseX Visual Editor',
    desc: 'No-code visual website editing and review platform running isolated Playwright/Chromium workers. Compare Original vs Edited views and share read-only diff links without touching production code.',
    tags: ['React / Vite', 'Playwright', 'Node.js', 'MongoDB', 'Vercel Services'],
    image: revisexShot,
    live: 'https://nitesh-revisex.vercel.app',
    repo: 'https://github.com/nitesh805299/ReviseX',
    highlights: [
      'Multi-service setup deployed on Vercel Services (Vite frontend, Node API, containerized Playwright worker).',
      'Payload optimized from ~13.8 MB down to 752.8 KB to stay inside serverless limits.',
      'Hardened SSRF guard blocking private/loopback/metadata IPs and DNS rebinding.',
    ],
    stack: ['React / Vite', 'Node.js', 'Playwright', 'Chromium', 'MongoDB', 'Redis / BullMQ', 'Docker'],
  },
  {
    id: 'nautix-orca',
    num: '04',
    shortTitle: 'Nautix Orca AI',
    eyebrow: '04 // AI-Powered Marine Intelligence',
    title: 'Nautix — Orca AI Project',
    desc: 'AI-powered marine decision-support platform empowering fishermen, researchers, and coastal authorities with real-time weather forecasts, PFZ zones, safety alerts, smart routing, and a multi-language AI assistant.',
    tags: ['Multi-Agent AI', 'FastAPI', 'xarray / NetCDF4', 'Node.js', 'React'],
    image: nautixOrcaShot,
    noExternalLinks: true,
    highlights: [
      'Real-time weather & ocean forecasts combined with Potential Fishing Zone (PFZ) intelligence.',
      'Safety alerts, coastal advisory, geofencing, and smart marine route planning.',
      'Multi-language AI copilot built over collaborative ocean-reasoning agents.',
    ],
    stack: ['Python', 'FastAPI', 'xarray / NetCDF4', 'Node.js', 'Express', 'MongoDB', 'React'],
    note: 'Showcase preview only — external repository/deployment link is intentionally kept private.',
  },
  {
    id: 'aws',
    num: '05',
    shortTitle: 'AWS Club',
    eyebrow: '05 // Campus Cloud Community',
    title: 'AWS Cloud Club — AKGEC',
    desc: 'Official student-driven website for AWS Cloud Club at AKGEC — showcasing technical domains, active members, upcoming events, club mission, and the member registration workflow.',
    tags: ['React 19', 'Vite 8', 'Tailwind CSS 4', 'React Router 7'],
    image: awsClubShot,
    live: 'https://aws-cloud-clubs-website.vercel.app',
    repo: 'https://github.com/nitesh805299/AWS-cloud-Clubs-Website',
    highlights: [
      'Built with React 19, Vite 8, Tailwind CSS 4, and React Router 7 for responsive performance.',
      'Features Domains, Events, Team Directory, Mission & Vision, and a complete Join/Registration flow.',
    ],
    stack: ['React 19', 'Vite 8', 'Tailwind CSS 4', 'React Router 7', 'Lucide Icons'],
  },
  {
    id: 'campusfix',
    num: '06',
    shortTitle: 'CampusFix',
    eyebrow: '06 // 6-Role RBAC & SLA Portal',
    title: 'CampusFix — AKGEC',
    desc: 'Unified campus complaint, maintenance & SLA governance portal for AKGEC with 6-role RBAC (Student, Faculty, Staff, Technician, Coordinator & Admin), automated ticket deadlines, and audit tracking.',
    tags: ['React 18', 'Three.js / R3F', 'Framer Motion', 'Recharts', 'JWT Auth'],
    image: campusfixShot,
    live: 'https://campusfix-akgec.vercel.app',
    repo: 'https://github.com/nitesh805299/campusfix-akgec',
    highlights: [
      '6-role RBAC architecture covering Student, Faculty, Staff, Technician, Coordinator, and Admin workflows.',
      'Automated SLA response deadlines, escalations, duplicate ticket checks, and sequential CF tickets.',
      'Supports up to 100 MB media evidence uploads, Recharts analytics dashboards, and CSV report export.',
    ],
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Three.js / R3F', 'Framer Motion', 'Recharts', 'Django DRF API'],
  },
  {
    id: 'greenvatika',
    num: '07',
    shortTitle: 'Green Vatika',
    eyebrow: '07 // Responsive Plant Storefront',
    title: 'Green Vatika — Plant Website',
    desc: 'Clean, nature-inspired responsive plant storefront website built with HTML, CSS, JavaScript, and Tailwind CSS — focused on lush visual presentation, smooth scrolling, and mobile-first layouts.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    image: greenVatikaShot,
    live: 'https://greenvatika-plantwebsite.vercel.app',
    repo: 'https://github.com/nitesh805299/Green_Vatika-plantwebsite',
    highlights: [
      'Fully responsive landing page showcasing plants, categories, customer reviews, and cart/shop sections.',
      'Rich emerald-and-gold botanical theme with clean visual hierarchy and smooth mobile navigation.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Vercel'],
  },
];

export const MORE_REPOS = [
  { label: 'CodeStreak Dashboard', url: 'https://github.com/nitesh805299/CodeStreak-Dashboard' },
  { label: 'Hotel Management', url: 'https://github.com/nitesh805299/Hotel-Management-Batch-1' },
  { label: 'DSA in C++', url: 'https://github.com/nitesh805299/DSA-Love-Babber' },
  { label: 'Backend Aur Chai', url: 'https://github.com/nitesh805299/Backend-Aur-Chai' },
];

export const PASSIONS = [
  {
    num: '01',
    shortTitle: 'Cinema',
    eyebrow: '01 // Visual Storytelling',
    title: 'Cinema',
    desc: 'Observing framing, pacing, lighting, and narrative structure in films sharpens my eye for storytelling and motion inside the digital products I design.',
    tags: ['Storytelling', 'Cinematography', 'Color Mood'],
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '02',
    shortTitle: 'Medium',
    eyebrow: '02 // Technical Writing • Starting Soon',
    title: 'Medium Articles',
    desc: 'Turning lessons from full-stack engineering, backend architecture, and UI/UX design into clear, practical Medium articles for fellow developers.',
    tags: ['Medium', 'System Design', 'Dev Notes'],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '03',
    shortTitle: 'Photography',
    eyebrow: '03 // Creative Lens',
    title: 'Photography',
    desc: 'Capturing candid moments, geometry, and natural light — strengthening my intuition for visual balance, hierarchy, and clean interface composition.',
    tags: ['Composition', 'Portraits', 'Lighting'],
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '04',
    shortTitle: 'Video Edit',
    eyebrow: '04 // Motion & Post-Production',
    title: 'Video Editing',
    desc: 'Crafting rhythm, cuts, sound sync, and color grading — turning raw footage into crisp visual stories with engaging pacing and motion flow.',
    tags: ['Color Grading', 'Transitions', 'Sound Design'],
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '05',
    shortTitle: 'Cricket',
    eyebrow: '05 // Sport & Teamwork',
    title: 'Cricket',
    desc: 'My favorite reset off the screen — cricket keeps me energized, calm under pressure, and grounded in strategy and teamwork.',
    tags: ['Strategy', 'Team Spirit', 'Focus'],
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '06',
    shortTitle: 'Books',
    eyebrow: '06 // Reading & Curiosity',
    title: 'Books',
    desc: 'Exploring Hindi literature, non-fiction, and engineering classics — the same love for reading that inspired me to build BooksBin’s 3D Hindi bookshelf.',
    tags: ['Hindi Literature', 'Non-Fiction', 'Self-Growth'],
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80',
  },
];

export const RESUME_MODAL = {
  eyebrow: '// Current Resume (Temporary Snapshot)',
  title: 'Nitesh Kumar Chaurasiya',
  desc: 'Ghaziabad, Uttar Pradesh, India  •  +91-8052999732  •  niteshchaurasia515@gmail.com',
  sectionsList: [
    {
      heading: 'Education',
      items: ['Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad — B.Tech CSE (2024–2028) | CGPA: 7.5/10'],
    },
    {
      heading: 'Experience',
      items: ['Full Stack Developer & Trainee — AWS Cloud Club, AKGEC: Society web development and cross-domain team collaboration.'],
    },
    {
      heading: 'Technical Skills',
      items: [
        'Languages: C, C++, Python, JavaScript',
        'Frontend: HTML5, CSS3, React.js, Tailwind CSS',
        'Backend & DB: Node.js, Express.js, MongoDB, SQL',
        'Tools & Core: Git, GitHub, VS Code, DSA, OOPs, DBMS',
      ],
    },
    {
      heading: 'Current Resume Projects',
      items: [
        'ReviseX — AI-Powered Learning and Revision Platform',
        'Green Vatika — Responsive Plant Website',
        'CodeStreak Dashboard — Developer Productivity Tracker',
      ],
    },
    {
      heading: 'Certifications',
      items: [
        'Full Stack Web Development Training — CodeSquadz (6 Weeks, Jun–Jul 2026, AKGEC)',
        'YUVA AI for All — IndiaAI / TCS iON (Aug 2026)',
        'Data Analytics Job Simulation — Deloitte (Jul 2026)',
      ],
    },
  ],
  note: 'Temporary snapshot from your uploaded PDF — ready to swap once you upload your updated resume with BooksBin & upcoming projects.',
  showPrint: true,
};
