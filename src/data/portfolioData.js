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
    icon: '</>',
    title: 'Full Stack Developer',
    desc: 'End-to-end MERN, Next.js & TypeScript apps — frontend, APIs, auth, databases & AWS deployment.',
  },
  {
    icon: '{ }',
    title: 'Backend Developer',
    desc: 'REST APIs, Express, PostgreSQL/MongoDB, Prisma, atomic transactions, Redis & SSRF-safe workers.',
  },
  {
    icon: '◎',
    title: 'UI/UX Design Developer',
    desc: 'User-centric flows, wireframing, design systems, liquid glass motion & pixel-clean interfaces.',
  },
  {
    icon: '⚙',
    title: 'System Design & DSA',
    desc: 'HLD/LLD, MVC three-tier architecture, indexing, caching & active C++ problem solving on LeetCode.',
  },
];

export const STATS = [
  { num: '29+', label: 'GitHub Repos' },
  { num: '6', label: 'Flagship Projects' },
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
    id: 'booksbin',
    num: '01',
    shortTitle: 'BooksBin',
    eyebrow: '01 // Full-Stack • 3D Storefront',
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
    num: '02',
    shortTitle: 'ReviseX',
    eyebrow: '02 // Browser Automation • SaaS',
    title: 'ReviseX Visual Editor',
    desc: 'No-code visual website editing and review platform running isolated Playwright/Chromium workers. Compare Original vs Edited views and share read-only diff links without touching production.',
    tags: ['React / Vite', 'Playwright', 'Node.js', 'MongoDB', 'Vercel Services'],
    artClass: 'art-revisex',
    mockLines: ['// playwright-worker', 'Original ↔ Proposed Diff', '13.8 MB → 752.8 KB', 'SSRF Guard • Read-only Share'],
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
    id: 'orca',
    num: '03',
    shortTitle: 'ORCA AI',
    eyebrow: '03 // Collaborative Multi-Agent AI',
    title: 'ORCA Marine System',
    desc: 'AI-powered marine decision-support platform fusing HYCOM/WW3 ocean data, weather, geofencing, and risk scoring into an explainable Copilot for fishermen and coastal authorities.',
    tags: ['Python / FastAPI', 'xarray', 'Express', 'MongoDB', 'React'],
    artClass: 'art-orca',
    mockLines: ['// multi-agent-pipeline', 'question → ocean → risk', 'HYCOM • WW3 NetCDF4', 'PFZ • Coastal Risk Copilot'],
    privateLabel: 'Private Team Repo',
    highlights: [
      'Collaborative agent pipeline: question, ocean extraction, risk assessment, and response agents.',
      'Python + FastAPI service analyzing HYCOM and WaveWatch III NetCDF4 datasets via xarray & NumPy.',
      'Node/Express + MongoDB backend with alerts, route planning, geofencing, and PFZ endpoints.',
    ],
    stack: ['Python', 'FastAPI', 'xarray / NetCDF4', 'Node.js', 'Express', 'MongoDB', 'React'],
    note: 'Private collaborative team repository — architecture overview shown without exposing private source links.',
  },
  {
    id: 'aws',
    num: '04',
    shortTitle: 'AWS Club',
    eyebrow: '04 // Campus Cloud Community',
    title: 'AWS Cloud Club — AKGEC',
    desc: 'Official web portal for AWS Cloud Club at AKGEC showcasing technical domains, events, leadership team, club mission/vision, and recruitment registration workflow.',
    tags: ['React 19', 'Vite 8', 'Tailwind CSS 4', 'React Router 7'],
    image: 'https://raw.githubusercontent.com/nitesh805299/AWS-cloud-Clubs-Website/main/src/assets/about/about-club.jpg',
    live: 'https://aws-cloud-clubs-website.vercel.app',
    repo: 'https://github.com/nitesh805299/AWS-cloud-Clubs-Website',
    highlights: [
      'Built with modern React 19, Vite 8, Tailwind CSS 4, and React Router 7.',
      'Includes dedicated Registration Page with selection process breakdown and form.',
    ],
    stack: ['React 19', 'Vite 8', 'Tailwind CSS 4', 'React Router 7', 'Lucide Icons'],
  },
  {
    id: 'campusfix',
    num: '05',
    shortTitle: 'CampusFix',
    eyebrow: '05 // 3-Role Campus Portal',
    title: 'CampusFix — AKGEC',
    desc: 'Single-college complaint & maintenance system with Student, Admin, and Management portals, duplicate ticket detection, 100 MB media uploads, 3D Three.js auth backdrop, and Recharts analytics.',
    tags: ['React 18', 'Three.js / R3F', 'Framer Motion', 'Recharts'],
    image: 'https://raw.githubusercontent.com/nitesh805299/campusfix-akgec/main/src/assets/campus/akgec-main-building.jpg',
    live: 'https://campusfix-akgec.vercel.app',
    repo: 'https://github.com/nitesh805299/campusfix-akgec',
    highlights: [
      'Duplicate ticket check, up to 100 MB photo/video/file uploads, and live status tracking.',
      'Three.js / React Three Fiber auth backdrop, Framer Motion, Recharts analytics & CSV export.',
    ],
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Three.js / R3F', 'Framer Motion', 'Recharts', 'Django DRF API'],
  },
  {
    id: 'localkart',
    num: '06',
    shortTitle: 'LocalKart',
    eyebrow: '06 // System Design Backend',
    title: 'LocalKart Backend API',
    desc: 'Production-grade hyperlocal multi-vendor marketplace backend featuring 5 km radius store discovery, multi-vendor price comparison, atomic inventory, One-Shop-Per-Cart rule, and WebSockets.',
    tags: ['TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'Docker'],
    artClass: 'art-localkart',
    mockLines: ['// modular-monolith', 'Haversine 5 km Geo-Search', '7-State Order FSM', 'Redis • WebSockets • Swagger'],
    privateLabel: 'Private Repo',
    highlights: [
      'Haversine/PostGIS 5 km store discovery & multi-vendor barcode/name price comparison.',
      'Strict One-Shop-Per-Cart rule, atomic non-negative inventory, and 7-state Order FSM.',
      'Real-time WebSockets, Redis caching/rate limits, OpenAPI 3.0 Swagger docs, and Docker Compose.',
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Redis', 'WebSockets', 'OpenAPI 3.0', 'Docker'],
    note: 'Private repository — showcased as a backend/system design case study.',
  },
];

export const MORE_REPOS = [
  { label: 'Green Vatika ↗', url: 'https://greenvatika-plantwebsite.vercel.app' },
  { label: 'CodeStreak Dashboard', url: 'https://github.com/nitesh805299/CodeStreak-Dashboard' },
  { label: 'Hotel Management', url: 'https://github.com/nitesh805299/Hotel-Management-Batch-1' },
  { label: 'DSA in C++', url: 'https://github.com/nitesh805299/DSA-Love-Babber' },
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
