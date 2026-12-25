export const STACK_CATEGORIES = [
  'All',
  'Languages',
  'Frontend',
  'Backend',
  'Databases',
  'Cloud & Tools',
  'System Design',
];

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export const STACK_ELEMENTS = [
  // Row 1 (row: 1) — Languages
  {
    num: 1, row: 1, sym: 'C++', name: 'C++', category: 'Languages', color: '#00599c',
    logo: `${DEVICON}/cplusplus/cplusplus-original.svg`,
    desc: 'C++ is a high-performance programming language built for speed, memory control, and object-oriented systems. I use it as my primary language for solving Data Structures & Algorithms problems on LeetCode and building strong CS fundamentals.',
  },
  {
    num: 2, row: 1, sym: 'Jv', name: 'Java', category: 'Languages', color: '#ea2d2e',
    logo: `${DEVICON}/java/java-original.svg`,
    desc: 'Java is a reliable, object-oriented programming language known for its “write once, run anywhere” portability across platforms. It powers enterprise backends, clean OOP architecture, and scalable server-side systems worldwide.',
  },
  {
    num: 3, row: 1, sym: 'Py', name: 'Python', category: 'Languages', color: '#3776ab',
    logo: `${DEVICON}/python/python-original.svg`,
    desc: 'Python is a clean, versatile language widely used for automation, data analysis, and AI/ML engineering. I use it with FastAPI, NumPy, Pandas, and xarray for building backend intelligence services.',
  },
  {
    num: 4, row: 1, sym: 'Js', name: 'JavaScript', category: 'Languages', color: '#f7df1e', darkText: true,
    logo: `${DEVICON}/javascript/javascript-original.svg`,
    desc: 'JavaScript is the core language of the modern web, bringing interactivity to browsers and power to servers via Node.js. It drives nearly every frontend interaction, animation, and REST API I build.',
  },
  {
    num: 5, row: 1, sym: 'Ts', name: 'TypeScript', category: 'Languages', color: '#3178c6',
    logo: `${DEVICON}/typescript/typescript-original.svg`,
    desc: 'TypeScript adds static typing on top of JavaScript so bugs are caught before code even runs. I use it across full-stack projects like BooksBin for clean, maintainable APIs and frontend components.',
  },
  {
    num: 6, row: 1, sym: 'Sq', name: 'SQL', category: 'Languages', color: '#336791',
    logo: `${DEVICON}/azuresqldatabase/azuresqldatabase-original.svg`,
    desc: 'SQL (Structured Query Language) is used to design, query, and safeguard relational databases. I rely on joins, indexing, constraints, and ACID transactions to keep application data accurate.',
  },

  // Row 2 (row: 2) — Frontend
  {
    num: 7, row: 2, sym: 'Ht', name: 'HTML5', category: 'Frontend', color: '#e34f26',
    logo: `${DEVICON}/html5/html5-original.svg`,
    desc: 'HTML5 is the structural backbone of every webpage on the internet. I write clean, semantic, and accessible markup that works seamlessly across browsers, screen readers, and search engines.',
  },
  {
    num: 8, row: 2, sym: 'Cs', name: 'CSS3', category: 'Frontend', color: '#1572b6',
    logo: `${DEVICON}/css3/css3-original.svg`,
    desc: 'CSS3 controls visual layout, responsive grids, color systems, and fluid animations. I craft polished dual-theme experiences, glassmorphic panels, and smooth motion without heavy UI bloat.',
  },
  {
    num: 9, row: 2, sym: 'Re', name: 'React.js', category: 'Frontend', color: '#61dafb', darkText: true,
    logo: `${DEVICON}/react/react-original.svg`,
    desc: 'React is a component-based library for building fast, dynamic user interfaces. It powers my production sites including AWS Cloud Club AKGEC, CampusFix, ReviseX, and this portfolio.',
  },
  {
    num: 10, row: 2, sym: 'Nx', name: 'Next.js', category: 'Frontend', color: '#64748b',
    logo: `${DEVICON}/nextjs/nextjs-original.svg`,
    desc: 'Next.js is a full-stack React framework supporting server rendering, routing, and API proxying. I used Next.js 16 to build the BooksBin 3D online bookstore with fast page loads.',
  },
  {
    num: 11, row: 2, sym: 'Tw', name: 'Tailwind', category: 'Frontend', color: '#38bdf8', darkText: true,
    logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    desc: 'Tailwind CSS is a utility-first styling framework that speeds up building responsive, consistent design systems. I use it for rapid UI craft across Green Vatika, CampusFix, and AWS Cloud Club.',
  },
  {
    num: 12, row: 2, sym: 'Ux', name: 'UI / UX', category: 'Frontend', color: '#a855f7',
    logo: `${DEVICON}/figma/figma-original.svg`,
    desc: 'UI/UX Design blends visual clarity, typography, spacing, and user psychology so products feel effortless to use. From wireframes to final interactive polish, I design interfaces that guide users naturally without clutter.',
  },

  // Row 3 (row: 3) — Backend
  {
    num: 13, row: 3, sym: 'No', name: 'Node.js', category: 'Backend', color: '#3c873a',
    logo: `${DEVICON}/nodejs/nodejs-original.svg`,
    desc: 'Node.js runs JavaScript on the server with an event-driven, non-blocking model ideal for concurrent APIs. I build scalable backend services, auth systems, and automation workers on Node.js.',
  },
  {
    num: 14, row: 3, sym: 'Ex', name: 'Express', category: 'Backend', color: '#64748b',
    logo: `${DEVICON}/express/express-original.svg`,
    desc: 'Express is a lightweight Node.js framework for creating clean REST APIs and middlewares. I structure Express backends with MVC separation, strict validation, rate limiting, and error handling.',
  },
  {
    num: 15, row: 3, sym: 'Fa', name: 'FastAPI', category: 'Backend', color: '#009688',
    logo: `${DEVICON}/fastapi/fastapi-original.svg`,
    desc: 'FastAPI is a modern, high-speed Python framework built for typed APIs and automatic documentation. It serves AI and marine data intelligence endpoints cleanly alongside Node.js backends.',
  },
  {
    num: 16, row: 3, sym: 'Pw', name: 'Playwright', category: 'Backend', color: '#2ead33',
    logo: `${DEVICON}/playwright/playwright-original.svg`,
    desc: 'Playwright automates real Chromium browsers safely inside isolated workers. In ReviseX, I use it to load live websites, capture DOM snapshots, and replay visual diffs accurately.',
  },
  {
    num: 17, row: 3, sym: 'Ws', name: 'WebSocket', category: 'Backend', color: '#cea36f', darkText: true,
    customMark: 'WS',
    desc: 'WebSockets enable real-time, two-way communication between client and server over a single persistent connection. They power instant notifications, live order updates, and responsive dashboards.',
  },
  {
    num: 18, row: 3, sym: 'Jw', name: 'JWT Authentication', category: 'Backend', color: '#d63aff',
    customMark: 'JWT',
    desc: 'JWT (JSON Web Token) Authentication is a secure, stateless way to verify a user’s identity after login. Instead of storing session memory on every server, the API issues a cryptographically signed token — sent safely via HTTP-only cookies or headers — to authorize protected routes reliably.',
  },

  // Row 4 (row: 4) — Databases
  {
    num: 19, row: 4, sym: 'Mg', name: 'MongoDB', category: 'Databases', color: '#47a248',
    logo: `${DEVICON}/mongodb/mongodb-original.svg`,
    desc: 'MongoDB is a flexible NoSQL document database ideal for fast-evolving schemas and JSON-like data. I use it with Mongoose to store projects, page snapshots, and collaborative app records.',
  },
  {
    num: 20, row: 4, sym: 'Pg', name: 'PostgreSQL', category: 'Databases', color: '#4169e1',
    logo: `${DEVICON}/postgresql/postgresql-original.svg`,
    desc: 'PostgreSQL is an advanced relational database known for strict ACID reliability, decimal precision, and rich indexing. It powers BooksBin’s transactional orders, inventory locks, and audit history.',
  },
  {
    num: 21, row: 4, sym: 'Pr', name: 'Prisma', category: 'Databases', color: '#5a67d8',
    logo: `${DEVICON}/prisma/prisma-original.svg`,
    desc: 'Prisma is a next-generation TypeScript ORM that turns database schemas into type-safe queries and migrations. It keeps backend queries clean, predictable, and easy to refactor.',
  },
  {
    num: 22, row: 4, sym: 'Rd', name: 'Redis', category: 'Databases', color: '#dc382d',
    logo: `${DEVICON}/redis/redis-original.svg`,
    desc: 'Redis is an ultra-fast in-memory data store used for caching, rate limiting, and background queues. It reduces database load and keeps API response times snappy under traffic.',
  },
  {
    num: 23, row: 4, sym: 'My', name: 'MySQL', category: 'Databases', color: '#4479a1',
    logo: `${DEVICON}/mysql/mysql-original.svg`,
    desc: 'MySQL is one of the world’s most trusted open-source relational databases. I practice schema normalization, constraints, and structured query optimization with MySQL.',
  },
  {
    num: 24, row: 4, sym: 'Db', name: 'DBMS', category: 'Databases', color: '#06b6d4',
    customMark: 'DB',
    desc: 'Database Management Systems cover the core theory behind indexing, transactions, locks, normalization, and recovery. Strong DBMS fundamentals help me design reliable real-world schemas.',
  },

  // Row 5 (row: 5) — Cloud & Tools
  {
    num: 25, row: 5, sym: 'Aw', name: 'AWS Cloud', category: 'Cloud & Tools', color: '#ff9900', darkText: true,
    logo: `${DEVICON}/amazonwebservices/amazonwebservices-original-wordmark.svg`,
    desc: 'Amazon Web Services (AWS) is a leading cloud platform for compute, storage, networking, and scalable deployments. As a member of AWS Cloud Club AKGEC, I explore cloud fundamentals and deploy modern web systems.',
  },
  {
    num: 26, row: 5, sym: 'Dk', name: 'Docker', category: 'Cloud & Tools', color: '#2496ed',
    logo: `${DEVICON}/docker/docker-original.svg`,
    desc: 'Docker packages applications and their dependencies into consistent containers that run identically everywhere. I use it for multi-service stacks and isolated Playwright worker deployments.',
  },
  {
    num: 27, row: 5, sym: 'Gt', name: 'Git / GitHub', category: 'Cloud & Tools', color: '#f05032',
    logo: `${DEVICON}/git/git-original.svg`,
    desc: 'Git and GitHub power version control, collaborative code reviews, branching, and CI/CD pipelines. Every project I ship is tracked cleanly with readable commit history.',
  },
  {
    num: 28, row: 5, sym: 'Vs', name: 'VS Code', category: 'Cloud & Tools', color: '#007acc',
    logo: `${DEVICON}/vscode/vscode-original.svg`,
    desc: 'VS Code is my daily development environment configured with ESLint, debugging workflows, Git integration, and productivity extensions for fast full-stack iteration.',
  },
  {
    num: 29, row: 5, sym: 'Pm', name: 'Postman', category: 'Cloud & Tools', color: '#ff6c37',
    logo: `${DEVICON}/postman/postman-original.svg`,
    desc: 'Postman simplifies testing, debugging, and documenting REST APIs across authentication flows, payloads, and edge cases before connecting the frontend.',
  },
  {
    num: 30, row: 5, sym: 'Vr', name: 'Vercel', category: 'Cloud & Tools', color: '#94a3b8',
    logo: `${DEVICON}/vercel/vercel-original.svg`,
    desc: 'Vercel enables fast edge hosting, preview deployments, and multi-service serverless architectures for my React, Vite, and Next.js applications.',
  },

  // Row 6 (row: 6) — System Design & Core CS
  {
    num: 31, row: 6, sym: 'Hl', name: 'HLD', category: 'System Design', color: '#38bdf8', darkText: true,
    customMark: 'HLD',
    desc: 'High-Level Design defines how major components—clients, API gateways, services, queues, caches, and databases—connect to deliver reliability, scalability, and clean fault isolation.',
  },
  {
    num: 32, row: 6, sym: 'Ll', name: 'LLD', category: 'System Design', color: '#818cf8',
    customMark: 'LLD',
    desc: 'Low-Level Design focuses on classes, MVC boundaries, interfaces, state machines, and dependency injection so individual modules stay clean, testable, and easy to extend.',
  },
  {
    num: 33, row: 6, sym: 'Ca', name: 'Caching', category: 'System Design', color: '#f59e0b', darkText: true,
    customMark: 'CACHE',
    desc: 'Caching stores hot data and optimized assets close to users to cut latency dramatically. In ReviseX, payload engineering trimmed responses from ~13.8 MB down to 752.8 KB.',
  },
  {
    num: 34, row: 6, sym: 'Sr', name: 'Security', category: 'System Design', color: '#ef4444',
    customMark: 'SEC',
    desc: 'Application security protects users through SSRF guards, CSRF origin checks, helmet headers, bcrypt password hashing, rate limiters, and strict role-based access control.',
  },
  {
    num: 35, row: 6, sym: 'Ds', name: 'DSA', category: 'System Design', color: '#10b981',
    customMark: 'DSA',
    desc: 'Data Structures & Algorithms build sharp analytical thinking around arrays, trees, graphs, dynamic programming, and time-space tradeoffs through consistent C++ practice on LeetCode.',
  },
  {
    num: 36, row: 6, sym: 'Op', name: 'OOPs', category: 'System Design', color: '#06b6d4',
    customMark: 'OOP',
    desc: 'Object-Oriented Programming structures complex software around encapsulation, abstraction, inheritance, and polymorphism — keeping large backends organized and maintainable.',
  },
];

export const TIMELINE_ITEMS = [
  {
    year: '2024',
    side: 'right',
    badge: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad',
    desc: 'Started engineering journey focusing on C/C++, data structures, web foundations, and core CS subjects. Current CGPA: 7.5 / 10.',
  },
  {
    year: '2025',
    side: 'left',
    badge: 'Experience',
    title: 'Full Stack Developer & Trainee',
    org: 'AWS Cloud Club, AKGEC',
    desc: 'Contributing to society-related web development initiatives, building the official club platform, and collaborating across cloud & tech domains.',
  },
  {
    year: '2026',
    side: 'right',
    badge: 'Certifications',
    title: 'Full Stack, AI & Data Analytics Milestones',
    org: 'CodeSquadz • Deloitte • IndiaAI (TCS iON)',
    desc: 'Completed 6-week Full Stack Web Development Training (CodeSquadz, Jun–Jul 2026), Deloitte Data Analytics Job Simulation (Jul 2026), and YUVA AI for All (IndiaAI, Aug 2026).',
  },
  {
    year: '2027',
    side: 'left',
    badge: '2027 Goal',
    title: 'Internship, Impact & Next-Level Growth',
    org: 'Focused Roadmap • Target Milestone',
    desc: 'Motivated to earn a software engineering internship at a strong company, deepen my backend and system design skills, ship impactful full-stack products, and keep growing every single day — turning preparation into real-world results.',
  },
];
