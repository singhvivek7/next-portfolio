export const DATA = {
  name: 'Vivek Singh',
  initials: 'VS',
  brandName: 'vivek',
  url: 'https://vivekkk.in',
  title: 'Full-Stack Engineer',
  role: 'SDE II @ Traya Health',
  tagline: 'Building distributed systems that scale & stay up.',
  bio: '3+ years engineering NestJS/Express microservices, React/Next.js platforms, and AWS cloud infra.',

  headline: {
    start: 'I build things',
    highlight: 'scale.',
  },

  intro:
    "Hey, I'm Vivek — a software engineer focused on building reliable backend systems, thoughtful products, and experiences that solve real problems.",

  heroCta: {
    primaryText: 'Explore my work',
    primaryHref: '#projects',
    secondaryText: 'GitHub',
    secondaryHref: 'https://github.com/singhvivek7',
  },

  heroNote: 'v26',

  floatingBadges: [
    {
      label: 'Engineering focus',
      value: 'Reliability',
      hasArrow: true,
      position: 'float-a',
    },
    {
      label: 'Approach',
      value: 'Build · Measure · Improve',
      hasArrow: false,
      position: 'float-b',
    },
  ],

  codeSnippet: {
    filename: 'recommendation.service.ts',
    lines: [
      {
        num: '01',
        indent: false,
        parts: [
          { text: 'async function', cls: 'blue' },
          { text: ' ' },
          { text: 'getRecommendations', cls: 'green' },
          { text: '() {' },
        ],
      },
      {
        num: '02',
        indent: true,
        parts: [
          { text: 'const', cls: 'yellow' },
          { text: ' tenant = ' },
          { text: 'resolveTenant', cls: 'green' },
          { text: '();' },
        ],
      },
      {
        num: '03',
        indent: true,
        parts: [
          { text: 'const', cls: 'yellow' },
          { text: ' context = ' },
          { text: 'await', cls: 'blue' },
          { text: ' loadContext(tenant);' },
        ],
      },
      {
        num: '04',
        indent: true,
        parts: [
          { text: 'return', cls: 'yellow' },
          { text: ' rankCandidates(context);' },
        ],
      },
      {
        num: '05',
        indent: false,
        parts: [{ text: '}' }],
      },
    ],
    tagline: 'Built for scale. Designed for people.',
    status: '✓ tests passing   ·   deploy ready',
  },

  navlinks: [
    { label: 'Home', href: '#home' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  metrics: [
    { value: '3+ years', label: 'Building and shipping software' },
    { value: 'Backend first', label: 'APIs, data and distributed systems' },
    { value: 'Full-stack', label: 'From product UI to infrastructure' },
    { value: 'Production', label: 'Ownership beyond the code' },
  ],

  experienceSection: {
    kicker: 'THE JOURNEY',
    title: 'Experience',
    subtitle:
      'Building, learning, and taking ownership of systems that matter.',
  },

  // COMPANIES & POSITIONS
  work: [
    {
      company: 'Traya Health',
      location: 'Bengaluru, India',
      totalPeriod: 'JUN 2025 - PRESENT',
      logoUrl: '/traya.avif',
      roles: [
        {
          title: 'Software Development Engineer II',
          shortTitle: 'SDE II',
          position: 'Software Development Engineer II',
          period: 'FEB 2026 — PRESENT',
          start: 'FEB 2026',
          end: 'PRESENT',
          team: 'Recommendations Platform',
          sub: 'Software Development Engineer II · Recommendations Platform',
          badge: 'SDE II',
          isLive: true,
          isPromotion: true,
          skills: [
            'Node.js',
            'NestJS',
            'Express.js',
            'PostgreSQL',
            'Redis',
            'Microservices',
            'REST APIs',
          ],
          bullets: [
            'Architect and own the business-critical recommendations service powering personalised healthcare journeys across 4 platforms: web, mobile apps, offline stores, and storefront.',
            'Bootstrapped backend architecture and services from scratch for 2 new business verticals: KIBO (hair transplant) and TrueShift (weight management).',
            'Drive backend architecture, API design, database modelling, and production readiness across 3 business verticals: Traya, KIBO, and TrueShift.',
          ],
        },
        {
          title: 'Software Development Engineer I',
          shortTitle: 'SDE I',
          position: 'Software Development Engineer I',
          period: 'JUN 2025 — FEB 2026',
          start: 'JUN 2025',
          end: 'FEB 2026',
          team: 'Full-stack Development',
          sub: 'Software Development Engineer I · Full-stack Development',
          badge: 'SDE I',
          isLive: false,
          isPromotion: false,
          skills: [
            'Redis',
            'NestJS',
            'Rules Engine',
            'Caching',
            'PostgreSQL',
            'TypeScript',
          ],
          bullets: [
            'Reduced result-page API p95 latency from 500ms to below 100ms (80%+ improvement) through database query optimisation and caching.',
            'Developed personalised recommendation algorithms and optimised backend services supporting ~200K daily form submissions and 4M associated API requests.',
          ],
        },
      ],
    },
    {
      company: 'PayBolt Technologies',
      location: 'Bengaluru, India',
      totalPeriod: 'JUL 2024 - MAY 2025',
      logoUrl: '/paybolt.png',
      roles: [
        {
          title: 'Founding Engineer',
          shortTitle: 'Founding',
          position: 'Founding Engineer',
          period: '2024 — 2025',
          start: 'JUL 2024',
          end: 'MAY 2025',
          team: 'Payment Microservices',
          sub: 'Founding Engineer · Payment Microservices',
          badge: 'Founding',
          isLive: false,
          isPromotion: false,
          skills: [
            'PostgreSQL',
            'AWS',
            'Payment APIs',
            'Next.js',
            'TypeScript',
            'ACID',
          ],
          bullets: [
            'Built a payment gateway backend from scratch, designing database architecture, REST APIs, and financial dashboards.',
            'Optimised database queries and indexing to maintain p95 API latency below 50ms across services handling 1M actual production API requests daily.',
          ],
        },
      ],
    },
    {
      company: 'Webelight Solutions',
      location: 'Ahmedabad, India',
      totalPeriod: 'SEP 2023 - JUL 2024',
      logoUrl: '/webelight.jpeg',
      roles: [
        {
          title: 'Frontend Engineer',
          shortTitle: 'Frontend',
          position: 'Frontend Engineer',
          period: '2023 — 2024',
          start: 'SEP 2023',
          end: 'JUL 2024',
          team: 'Frontend Systems',
          sub: 'Frontend Engineer · Frontend Systems',
          badge: 'Frontend',
          isLive: false,
          isPromotion: false,
          skills: [
            'React.js',
            'Next.js',
            'TypeScript',
            'SASS',
            'Material UI',
            'Sentry',
          ],
          bullets: [
            'Led 3 junior engineers and owned end-to-end frontend development of SarvDhan, a fintech loan management platform.',
            'Optimised the company’s corporate website, reducing p95 page-load time from 500ms to 150ms (70% improvement).',
            'Developed low-latency payment APIs and integrated them with frontend applications for the One Global Payment service, contributing to end-to-end payment workflows.',
          ],
        },
      ],
    },
  ],

  projectsSection: {
    kicker: 'SELECTED WORK',
    title: "Things I've built",
    subtitle: 'A few products and experiments from the workbench.',
  },

  projects: [
    {
      title: 'NextLink',
      kind: 'product' as const,
      date: 'JUL 2025 - PRESENT',
      description:
        'A link management platform to shorten, organize and track links with analytics, custom expiration rules, and edge redirects.',
      stats: [
        { label: 'Architecture', value: 'Edge Cached' },
        { label: 'Latency P50', value: '< 10ms' },
        { label: 'Deployment', value: 'Vercel Edge' },
      ],
      technologies: ['Next.js', 'Bun.js', 'MongoDB', 'Prisma', 'TypeScript'],
      chips: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
      href: 'https://link.vivekkk.in',
      artType: 'browser' as const,
    },
    {
      title: 'SettleUp',
      kind: 'product' as const,
      date: 'OCT 2025 - PRESENT',
      description:
        'A group expense-sharing and debt-simplification platform featuring an immutable double-entry ledger, graph minimization algorithms, and direct UPI settlements.',
      stats: [
        { label: 'Algorithm', value: 'Graph Simplified' },
        { label: 'Ledger', value: 'Double-Entry' },
        { label: 'Settlements', value: 'Razorpay / UPI' },
      ],
      technologies: [
        'Next.js',
        'Prisma',
        'MongoDB',
        'NextAuth',
        'TailwindCSS',
        'TypeScript',
      ],
      chips: ['Next.js', 'Prisma', 'MongoDB', 'Graph Engine', 'TypeScript'],
      href: 'https://settleup.vivekkk.in',
      artType: 'ledger' as const,
    },
    {
      title: 'RenderPDF',
      kind: 'tool' as const,
      date: 'FEB 2026 - PRESENT',
      description:
        'An API to render HTML into PDFs, with support for templates, headers, footers and custom styling.',
      stats: [
        { label: 'Execution', value: 'Worker Pool' },
        { label: 'Rendering', value: '< 250ms' },
        { label: 'Deployment', value: 'Vercel Cloud' },
      ],
      technologies: [
        'Next.js',
        'Node.js',
        'Puppeteer',
        'TypeScript',
        'TailwindCSS',
      ],
      chips: ['Node.js', 'Docker', 'AWS', 'API design'],
      href: 'https://pdf.vivekkk.in',
      artType: 'pdf' as const,
    },
  ],

  aboutSection: {
    kicker: 'A LITTLE ABOUT ME',
    titleStart: 'Engineer by craft.',
    titleEnd: 'Curious by default.',
    lead: 'I enjoy understanding how things work under the hood — from database query plans and distributed systems to the details that make a product feel intuitive. I care about ',
    strong:
      'clear abstractions, pragmatic engineering, and software that holds up in production.',
  },

  about:
    'Software Engineer with 3+ years of experience building scalable backend systems and production-grade applications across fintech and healthtech. Experienced in microservices, payment infrastructure, API performance optimisation, database design, and system architecture using Node.js, TypeScript, NestJS, React.js, Next.js, and PostgreSQL.',

  contactSection: {
    kicker: 'HAVE SOMETHING IN MIND?',
    titleStart: "Let's build something",
    titleEnd: 'meaningful.',
    description:
      'Open to interesting engineering conversations and opportunities.',
    ctaText: 'Get in touch',
  },

  skills: {
    backend: [
      'Node.js',
      'NestJS',
      'Express.js',
      'REST APIs',
      'Microservices',
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'SQLite',
      'Prisma',
      'TypeORM',
      'Mongoose',
    ],
    frontend: [
      'JavaScript',
      'TypeScript',
      'SQL',
      'HTML',
      'CSS',
      'React.js',
      'Next.js',
      'React Query',
      'Redux Toolkit',
      'Tailwind CSS',
      'Material UI',
      'SASS',
    ],
    devops: [
      'AWS (EC2, RDS, S3, CloudFront, Route 53)',
      'Docker',
      'Nginx',
      'Git',
      'GitHub',
      'GitLab',
      'Grafana',
      'Sentry',
      'Auth0',
    ],
  },

  education: [
    {
      school: 'Newton School',
      degree: 'Full Stack Web Development · Training & Certification',
      start: 'AUG 2022',
      end: 'AUG 2023',
    },
    {
      school: 'Nalanda Open University',
      degree: 'Graduation · Patna, Bihar',
      start: 'JUL 2018',
      end: 'JUN 2021',
    },
  ],

  contact: {
    email: 'singhvivek1999@yahoo.com',
    location: 'Bengaluru, India',
    social: [
      { name: 'LinkedIn', url: 'https://linkedin.com/in/singhvivek7' },
      { name: 'GitHub', url: 'https://github.com/singhvivek7' },
      { name: 'X / Twitter', url: 'https://x.com/V1V3K__' },
      { name: 'LeetCode', url: 'https://leetcode.com/singhvivek7' },
      { name: 'Email', url: 'mailto:singhvivek1999@yahoo.com' },
      { name: 'Live site', url: 'https://www.vivekkk.in' },
    ],
  },
}
