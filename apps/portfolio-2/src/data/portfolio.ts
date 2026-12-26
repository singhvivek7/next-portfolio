export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  liveUrl: string;
  period: string;
  highlights: string[];
  technologies: string[];
  stats: {
    label: string;
    value: string;
  }[];
  architecturePoints: {
    title: string;
    description: string;
  }[];
  challenge: string;
  solution: string;
  codeSnippet?: {
    filename: string;
    code: string;
  };
  visualType: 'nextlink' | 'settleup' | 'renderpdf';
}

export interface ExperienceRole {
  title: string;
  period: string;
  isCurrent: boolean;
  skills: string[];
  highlights: string[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  roles: ExperienceRole[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  location: string;
  details?: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    name: 'Vivek Singh',
    role: 'Software Engineer',
    subRole: 'Full Stack & Backend Engineer',
    experience: '3+ years',
    location: 'Bengaluru, India',
    tagline: 'I engineer systems that scale.',
    bioShort:
      "I'm a software engineer passionate about building distributed systems, scalable backend architectures and meaningful digital experiences. I enjoy solving complex engineering problems, optimizing performance and designing systems that work reliably at scale.",
    portfolioUrl: 'https://www.vivekkk.in',
    githubUrl: 'https://github.com/singhvivek7',
    linkedinUrl: 'https://linkedin.com/in/singhvivek7',
    leetcodeUrl: 'https://leetcode.com/singhvivek7',
    email: 'singhvivek1999@yahoo.com',
  },

  about: {
    kicker: 'PHILOSOPHY & CRAFT',
    title: 'Architecting for Resilience',
    paragraph1:
      'Software Engineer with 3+ years of experience building scalable backend systems and production-grade applications across fintech and healthtech.',
    paragraph2:
      'Experienced in microservices, payment infrastructure, API performance optimisation, database design, and system architecture.',
    pillars: [
      {
        num: '01',
        title: 'Distributed Systems',
        desc: 'Decoupled services, event-driven pipelines, asynchronous workers, and resilient fault boundaries.',
      },
      {
        num: '02',
        title: 'Database & Caching',
        desc: 'Optimized PostgreSQL schemas, indexing strategies, Redis multi-tier caching, and latency reduction.',
      },
      {
        num: '03',
        title: 'High Concurrency',
        desc: 'Sub-100ms API response targets under heavy traffic, rate-limiting, and zero memory leaks.',
      },
      {
        num: '04',
        title: 'Full-Stack Fluidity',
        desc: 'From cloud infrastructure and Dockerized services to responsive Next.js and creative WebGL interfaces.',
      },
    ],
  },

  experience: {
    kicker: 'CAREER TIMELINE',
    title: 'Experience',
    subtitle: 'Designing and owning production backend microservices across high-growth engineering teams.',
    items: [
      {
        company: 'Traya Health',
        location: 'Bengaluru, India',
        period: 'JUN 2025 — PRESENT',
        roles: [
          {
            title: 'Software Development Engineer II',
            period: 'FEB 2026 — PRESENT',
            isCurrent: true,
            skills: ['Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'Redis', 'Microservices', 'REST APIs'],
            highlights: [
              'Architect and own the business-critical recommendations service powering personalised healthcare journeys across 4 platforms: web, mobile apps, offline stores, and storefront.',
              'Bootstrapped backend architecture and services from scratch for 2 new business verticals: KIBO (hair transplant) and TrueShift (weight management).',
              'Drive backend architecture, API design, database modelling, and production readiness across 3 business verticals: Traya, KIBO, and TrueShift.',
            ],
          },
          {
            title: 'Software Development Engineer I',
            period: 'JUN 2025 — FEB 2026',
            isCurrent: false,
            skills: ['Redis', 'NestJS', 'Rules Engine', 'Caching', 'PostgreSQL', 'TypeScript'],
            highlights: [
              'Reduced result-page API p95 latency from 500ms to below 100ms (80%+ improvement) through database query optimisation and caching.',
              'Developed personalised recommendation algorithms and optimised backend services supporting ~200K daily form submissions and 4M associated API requests.',
            ],
          },
        ],
      },
      {
        company: 'PayBolt Technologies',
        location: 'Bengaluru, India',
        period: 'JUL 2024 — MAY 2025',
        roles: [
          {
            title: 'Founding Engineer',
            period: 'JUL 2024 — MAY 2025',
            isCurrent: false,
            skills: ['PostgreSQL', 'AWS', 'Payment APIs', 'Next.js', 'TypeScript', 'ACID'],
            highlights: [
              'Built a payment gateway backend from scratch, designing database architecture, REST APIs, and financial dashboards.',
              'Optimised database queries and indexing to maintain p95 API latency below 50ms across services handling 1M actual production API requests daily.',
            ],
          },
        ],
      },
      {
        company: 'Webelight Solutions',
        location: 'Ahmedabad, India',
        period: 'SEP 2023 — JUL 2024',
        roles: [
          {
            title: 'Frontend Engineer',
            period: 'SEP 2023 — JUL 2024',
            isCurrent: false,
            skills: ['React.js', 'Next.js', 'TypeScript', 'SASS', 'Material UI', 'Sentry'],
            highlights: [
              'Led 3 junior engineers and owned end-to-end frontend development of SarvDhan, a fintech loan management platform.',
              'Optimised the company’s corporate website, reducing p95 page-load time from 500ms to 150ms (70% improvement).',
              'Developed low-latency payment APIs and integrated them with frontend applications for the One Global Payment service, contributing to end-to-end payment workflows.',
            ],
          },
        ],
      },
    ] as ExperienceItem[],
  },

  education: [
    {
      school: 'Newton School',
      degree: 'Full Stack Web Development (Training & Certification)',
      period: 'AUG 2022 — AUG 2023',
      location: 'Bengaluru, India',
      details: 'Training in Data Structures and Algorithms, Java, JavaScript, React.js, Node.js, Express.js, and MongoDB.',
    },
    {
      school: 'Nalanda Open University',
      degree: 'Graduation',
      period: 'JUL 2018 — JUN 2021',
      location: 'Patna, Bihar',
      details: 'Studied History, Geography, and Polity before transitioning into software engineering.',
    },
  ] as EducationItem[],

  projects: [
    {
      id: 'nextlink',
      number: '01',
      title: 'NextLink',
      tagline: 'Modern URL shortener, edge redirects & link intelligence',
      period: 'JUL 2025 — PRESENT',
      liveUrl: 'https://link.vivekkk.in',
      description:
        'A high-performance URL shortener with sub-millisecond link creation and edge redirects, smart caching, custom expiry, and automated cleanup. It delivers real-time analytics with geo and device insights, secure JWT-based auth with role-based access, and a responsive dashboard.',
      highlights: [
        'Sub-10ms edge redirects with multi-tier LRU in-memory and distributed cache',
        'Real-time geo-IP resolution and device fingerprint telemetry ingestion',
        'Automated TTL-based expiration and background cleanup workers',
      ],
      technologies: ['Next.js', 'Bun.js', 'MongoDB', 'Prisma', 'TypeScript', 'TailwindCSS', 'JWT', 'React Query'],
      stats: [
        { label: 'Redirect P50', value: '< 10ms' },
        { label: 'Architecture', value: 'Edge Cached' },
        { label: 'Auth Model', value: 'JWT / RBAC' },
      ],
      architecturePoints: [
        {
          title: 'Edge Redirect Middleware',
          description:
            'Intercepts traffic at the CDN edge runtime, resolving shortened slugs against an in-memory LRU cache before querying Prisma, ensuring p50 lookup latency under 10ms.',
        },
        {
          title: 'Asynchronous Telemetry Ingestion',
          description:
            'Decouples client redirection from analytics collection by scheduling geo-IP and user-agent logging asynchronously, preventing database bottlenecks during traffic spikes.',
        },
        {
          title: 'Automated Lifecycle Pruning',
          description:
            'Background worker routines periodically evict expired links, invalidating stale cache keys and compacting database index footprints.',
        },
      ],
      challenge:
        'Serving sudden traffic surges on viral shortened links without hitting database read concurrency limits or degrading redirect response times.',
      solution:
        'Architected a multi-tier caching strategy combining Next.js Edge Middleware with memory caches and stale-while-revalidate invalidation, achieving sub-10ms P50 latency.',
      codeSnippet: {
        filename: 'edge-redirect.middleware.ts',
        code: `// Edge redirect & async analytics dispatch
export async function middleware(req: NextRequest) {
  const slug = req.nextUrl.pathname.slice(1);
  if (!slug) return NextResponse.next();

  // 1. Check local edge cache
  const cachedUrl = await edgeCache.get(slug);
  if (cachedUrl) {
    waitUntil(trackClickAsync(slug, req));
    return NextResponse.redirect(cachedUrl, 302);
  }

  // 2. Fallback to database resolution
  const link = await prisma.link.findUnique({
    where: { slug, active: true },
    select: { targetUrl: true, expiresAt: true },
  });

  if (!link || (link.expiresAt && link.expiresAt < new Date())) {
    return NextResponse.rewrite(new URL('/404', req.url));
  }

  await edgeCache.set(slug, link.targetUrl, { ttl: 3600 });
  waitUntil(trackClickAsync(slug, req));
  return NextResponse.redirect(link.targetUrl, 302);
}`,
      },
      visualType: 'nextlink',
    },
    {
      id: 'settleup',
      number: '02',
      title: 'SettleUp',
      tagline: 'Group expense sharing & double-entry debt minimization platform',
      period: 'OCT 2025 — PRESENT',
      liveUrl: 'https://settleup.vivekkk.in',
      description:
        'A collaborative expense-sharing and debt-simplification platform featuring an immutable double-entry ledger, graph minimization algorithms to reduce total transactions across participants, and frictionless UPI settlement flows.',
      highlights: [
        'Graph minimization engine reducing N multi-party debts to minimal transactions',
        'Immutable double-entry ledger guaranteeing zero financial discrepancies',
        'Direct UPI settlement deep-linking with real-time payment reconciliation',
      ],
      technologies: ['Next.js', 'Prisma', 'MongoDB', 'NextAuth', 'TailwindCSS', 'TypeScript', 'UPI / Razorpay'],
      stats: [
        { label: 'Algorithm', value: 'Graph Minimization' },
        { label: 'Ledger Engine', value: 'Double-Entry' },
        { label: 'Settlement', value: 'Direct UPI' },
      ],
      architecturePoints: [
        {
          title: 'Bipartite Debt Minimization Engine',
          description:
            'Constructs a directed flow graph of net balances across group members, applying greedy bipartite balance reduction to slash total settlement transactions by over 60%.',
        },
        {
          title: 'Immutable Double-Entry Ledger',
          description:
            'Every expense split generates paired debit and credit journal entries wrapped in atomic database transactions, ensuring mathematical consistency with zero floating-point drift.',
        },
        {
          title: 'UPI Deep Linking & Reconciliation',
          description:
            'Generates compliant UPI intent URIs for instant mobile settlement, with webhook listeners verifying settlement signatures and updating ledger status in real time.',
        },
      ],
      challenge:
        'Eliminating circular debt loops (e.g. A owes B, B owes C, C owes A) and reducing settlement friction among multi-member groups without altering exact net balances.',
      solution:
        'Implemented a graph-simplification algorithm that condenses net debt vectors into a minimal set of transactions (at most N - 1 transfers for N members) while preserving balance integrity.',
      codeSnippet: {
        filename: 'debt-minimization.ts',
        code: `// Debt simplification using net balance graph reduction
export function simplifyDebts(balances: Map<string, number>): Settlement[] {
  const debtors: { id: string; amount: number }[] = [];
  const creditors: { id: string; amount: number }[] = [];

  for (const [id, net] of balances.entries()) {
    if (net < -0.01) debtors.push({ id, amount: -net });
    else if (net > 0.01) creditors.push({ id, amount: net });
  }

  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  const settlements: Settlement[] = [];
  let d = 0, c = 0;

  while (d < debtors.length && c < creditors.length) {
    const settleAmount = Math.min(debtors[d].amount, creditors[c].amount);
    settlements.push({
      from: debtors[d].id,
      to: creditors[c].id,
      amount: Math.round(settleAmount * 100) / 100,
    });

    debtors[d].amount -= settleAmount;
    creditors[c].amount -= settleAmount;

    if (debtors[d].amount < 0.01) d++;
    if (creditors[c].amount < 0.01) c++;
  }

  return settlements;
}`,
      },
      visualType: 'settleup',
    },
    {
      id: 'renderpdf',
      number: '03',
      title: 'RenderPDF',
      tagline: 'Document generation microservice with headless worker pools',
      period: 'FEB 2026 — PRESENT',
      liveUrl: 'https://pdf.vivekkk.in',
      description:
        'A high-performance HTML/Markdown-to-PDF rendering service featuring headless browser worker pools, customizable page templates, header/footer injection, and asynchronous webhook delivery.',
      highlights: [
        'Pre-warmed Puppeteer browser worker pool eliminating process cold starts',
        'Sub-250ms render latency with memory-isolated sandbox execution',
        'Custom HTML/CSS template injection with dynamic pagination and webhooks',
      ],
      technologies: ['Next.js', 'Node.js', 'Puppeteer', 'TypeScript', 'TailwindCSS', 'Docker', 'AWS'],
      stats: [
        { label: 'Worker Pool', value: 'Pre-Warmed Cluster' },
        { label: 'Render Latency', value: '< 250ms' },
        { label: 'Delivery', value: 'Webhook / Stream' },
      ],
      architecturePoints: [
        {
          title: 'Managed Browser Process Pool',
          description:
            'Maintains a cluster of pre-warmed Puppeteer instances controlled by semaphore queues, eliminating the 1.5s cold-start penalty of on-demand browser spawning.',
        },
        {
          title: 'Process Memory & Heap Recycling',
          description:
            'Actively tracks Chromium memory usage and recycles worker processes after 50 renders or when heap consumption exceeds 256MB, preventing OOM crash cascades.',
        },
        {
          title: 'Async Cloud Offloading & Webhooks',
          description:
            'Streams completed PDF buffers directly to AWS S3, generating presigned download URLs and dispatching webhook notifications to caller backends.',
        },
      ],
      challenge:
        'Chromium processes consuming up to 500MB of RAM per instance and causing server crashes under concurrent document rendering loads.',
      solution:
        'Engineered a warm worker pool manager with concurrency semaphores, active heap profiling, and graceful worker recycling triggers.',
      codeSnippet: {
        filename: 'worker-pool.manager.ts',
        code: `// Puppeteer worker pool manager with automated process recycling
export class BrowserWorkerPool {
  private pool: Array<{ browser: Browser; jobs: number }> = [];
  private maxJobsPerWorker = 50;

  async acquireWorker(): Promise<Page> {
    let worker = this.pool.find(w => w.jobs < this.maxJobsPerWorker);
    if (!worker) {
      const browser = await puppeteer.launch({
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
      });
      worker = { browser, jobs: 0 };
      this.pool.push(worker);
    }

    worker.jobs++;
    const page = await worker.browser.newPage();
    await page.setViewport({ width: 1200, height: 1600 });
    return page;
  }

  async releaseWorker(page: Page, worker: { browser: Browser; jobs: number }) {
    await page.close();
    if (worker.jobs >= this.maxJobsPerWorker) {
      await worker.browser.close();
      this.pool = this.pool.filter(w => w !== worker);
    }
  }
}`,
      },
      visualType: 'renderpdf',
    },
  ] as Project[],

  skills: {
    kicker: 'TECHNICAL REPERTOIRE',
    title: 'Skills & Technologies',
    subtitle: 'Technologies used in high-throughput production environments.',
    categories: [
      {
        title: 'Languages',
        items: ['JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
        focus: 'Strongly typed application logic, relational querying, and semantic web foundations.',
      },
      {
        title: 'Backend',
        items: ['Node.js', 'NestJS', 'Express.js', 'REST APIs', 'Microservices'],
        focus: 'Scalable microservices, payment infrastructure, API performance optimisation, and system architecture.',
      },
      {
        title: 'Frontend',
        items: ['React.js', 'Next.js', 'React Query', 'Redux Toolkit', 'Tailwind CSS', 'Material UI', 'SASS'],
        focus: 'High-performance web applications, state management, and responsive component systems.',
      },
      {
        title: 'Databases & ORM',
        items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Prisma', 'TypeORM', 'Mongoose'],
        focus: 'Schema modelling, query optimisation, indexing, and reliable persistence layers.',
      },
      {
        title: 'Cloud & DevOps',
        items: ['AWS (EC2, RDS, S3, CloudFront, Route 53)', 'Docker', 'Nginx', 'Git', 'GitHub', 'GitLab'],
        focus: 'Cloud infrastructure, containerisation, reverse proxying, and production deployments.',
      },
      {
        title: 'Monitoring & Tools',
        items: ['Grafana', 'Sentry', 'Auth0'],
        focus: 'Observability, error tracking, and secure authentication workflows.',
      },
    ],
  },

  contact: {
    kicker: 'INITIATE CONVERSATION',
    headline: 'Have an interesting problem to solve?',
    subtext:
      "Whether you are architecting a distributed backend, scaling an existing microservices stack, or building an ambitious digital product, let's talk.",
    email: 'singhvivek1999@yahoo.com',
    linkedin: 'https://linkedin.com/in/singhvivek7',
    github: 'https://github.com/singhvivek7',
    leetcode: 'https://leetcode.com/singhvivek7',
  },
};
