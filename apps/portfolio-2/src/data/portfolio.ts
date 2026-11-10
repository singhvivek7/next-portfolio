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
    kicker: '01 / PHILOSOPHY & CRAFT',
    title: 'Architecting for Resilience',
    paragraph1:
      "I'm a software engineer passionate about building distributed systems, scalable backend architectures and meaningful digital experiences.",
    paragraph2:
      'I enjoy solving complex engineering problems, optimizing performance and designing systems that work reliably at scale.',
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
    kicker: '02 / CAREER TIMELINE',
    title: 'Experience',
    subtitle: 'Designing and owning production backend microservices across high-growth engineering teams.',
    items: [
      {
        company: 'Traya Health',
        location: 'Bengaluru, Karnataka',
        period: 'JUN 2025 — PRESENT',
        roles: [
          {
            title: 'Software Development Engineer II',
            period: 'APR 2026 — PRESENT',
            isCurrent: true,
            skills: ['Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'Redis', 'Microservices', 'REST APIs'],
            highlights: [
              'Own and scale the core recommendations microservice in Node.js, Express.js, and NestJS, delivering personalized healthcare experiences across Shopify, mobile app, and web platforms.',
              'Engineer high-throughput backend APIs and real-time data pipelines to ensure high availability and resilient service scaling under heavy user traffic.',
              'Improve database query performance, asynchronous background workflows, and service resource utilization to maintain sub-100ms response times.',
              'Work across API design, CMS integration, observability, and production reliability under high concurrency.',
            ],
          },
          {
            title: 'Software Development Engineer I',
            period: 'JUN 2025 — APR 2026',
            isCurrent: false,
            skills: ['Redis', 'NestJS', 'Rules Engine', 'Caching', 'PostgreSQL', 'TypeScript'],
            highlights: [
              'Architected a rules engine, intelligent Redis caching layer, and API payload optimization, slashing result-page response latency from ~500ms to < 100ms across app, web, and Shopify.',
              'Engineered the diagnostic recommendation pipeline processing user input data to automatically generate personalized treatment plans.',
              'Developed high-performance NestJS REST APIs and optimized PostgreSQL database queries, building responsive admin interfaces with robust form validation and audit logging.',
            ],
          },
        ],
      },
      {
        company: 'PayBolt Technologies',
        location: 'Bengaluru, Karnataka',
        period: 'JUL 2024 — JUN 2025',
        roles: [
          {
            title: 'Software Development Engineer I',
            period: 'JUL 2024 — JUN 2025',
            isCurrent: false,
            skills: ['PostgreSQL', 'AWS', 'Payment APIs', 'Next.js', 'TypeScript', 'ACID'],
            highlights: [
              'Architected high-throughput payment microservices for core checkout workflows, including UPI, QR payments, payment links, and connected banking.',
              'Designed PostgreSQL transaction persistence layers with ACID guarantees, collaborating with DevOps for high availability on AWS.',
              'Built merchant reconciliation dashboards and real-time transaction monitoring tools in Next.js and TypeScript.',
              'Engineered idempotent payment settlement processors and webhook event distribution pipelines to ensure zero double-charges.',
            ],
          },
        ],
      },
      {
        company: 'Webelight Solutions',
        location: 'Ahmedabad, Gujarat',
        period: 'SEP 2023 — JUL 2024',
        roles: [
          {
            title: 'Jr. React.js Developer',
            period: 'SEP 2023 — JUL 2024',
            isCurrent: false,
            skills: ['React', 'Next.js', 'TypeScript', 'SASS', 'Webpack', 'Sentry'],
            highlights: [
              'Shipped 3+ production web solutions using Next.js, React Hooks, SASS, and Webpack, leading 3 junior developers and lifting team delivery efficiency by 15%.',
              'Enforced clean-code standards, reusable UI component architecture, and version control (Git) best practices.',
              'Conducted internal technical workshops on Sentry error monitoring and Docker containerization.',
              'Optimized client-side rendering performance, state management with Redux/Zustand, and asset delivery.',
            ],
          },
        ],
      },
    ] as ExperienceItem[],
  },

  education: [
    {
      school: 'Indira Gandhi National Open University',
      degree: 'Master of Computer Applications (MCA)',
      period: 'JAN 2025 — PRESENT',
      location: 'New Delhi, India',
      details: 'Advanced computing, algorithms, distributed architecture, and systems engineering.',
    },
    {
      school: 'Newton School',
      degree: 'Full Stack Web Development',
      period: 'AUG 2022 — AUG 2023',
      location: 'Bengaluru, India',
      details: 'Intensive engineering program in data structures, algorithms, full-stack systems, and web architecture.',
    },
    {
      school: 'Nalanda Open University',
      degree: "Bachelor's Degree",
      period: 'JUL 2018 — JUN 2021',
      location: 'Patna, Bihar',
      details: 'Foundational coursework in computing, mathematics, and logical reasoning.',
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
    kicker: '04 / TECHNICAL REPERTOIRE',
    title: 'Skills & Technologies',
    subtitle: 'Technologies used in high-throughput production environments.',
    categories: [
      {
        title: 'Backend Systems',
        items: ['Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'MongoDB', 'Redis', 'REST APIs', 'Microservices'],
        focus: 'Microservices architecture, query optimization, caching strategies, distributed transactions.',
      },
      {
        title: 'Frontend & UI',
        items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'React Query'],
        focus: 'Server components, reactive states, modern editorial layouts, accessible interfaces.',
      },
      {
        title: 'Infrastructure & Cloud',
        items: ['Docker', 'AWS (EC2, RDS, S3, CloudFront)', 'Nginx', 'CI/CD', 'Sentry'],
        focus: 'Containerization, cloud deployments, service decoupling, scalable horizontal architecture.',
      },
      {
        title: 'Creative Engineering',
        items: ['GSAP', 'Three.js', 'WebGL', 'Lenis Smooth Scroll'],
        focus: 'Interactive 3D environments, physics simulations, cinematic typography reveals, smooth scroll.',
      },
    ],
  },

  contact: {
    kicker: '05 / INITIATE CONVERSATION',
    headline: 'Have an interesting problem to solve?',
    subtext:
      "Whether you are architecting a distributed backend, scaling an existing microservices stack, or building an ambitious digital product, let's talk.",
    email: 'singhvivek1999@yahoo.com',
    linkedin: 'https://linkedin.com/in/singhvivek7',
    github: 'https://github.com/singhvivek7',
    leetcode: 'https://leetcode.com/singhvivek7',
  },
};
