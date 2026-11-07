'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Sparkles, Layers, Cpu, ShieldCheck } from 'lucide-react';

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  timeline: string;
  icon: typeof Sparkles;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack-mvp',
    num: '01',
    title: 'Full-Stack MVP & Product Launches',
    subtitle: 'From spec / Figma to production in 2–4 weeks',
    description:
      'Turn early-stage product roadmaps into high-converting, resilient web apps. Clean codebases, responsive layouts, automated auth, databases, payments, and end-to-end type safety.',
    deliverables: [
      'Production-ready Next.js 15 / React architecture',
      'Relational or document schema design (PostgreSQL / MongoDB / Prisma)',
      'Authentication, RBAC & payment integration (Stripe / Razorpay)',
      'Automated Vercel / AWS deployment pipeline',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'PostgreSQL', 'Prisma'],
    timeline: '2 – 4 Weeks',
    icon: Sparkles,
  },
  {
    id: 'microservices-api',
    num: '02',
    title: 'High-Throughput Backends & Microservices',
    subtitle: 'Engineered for sub-100ms latency and high concurrency',
    description:
      'Design and build high-volume backend services, event-driven pipelines, and distributed APIs that stay fast and predictable during peak traffic spikes.',
    deliverables: [
      'Modular NestJS / Node.js microservice architecture',
      'Distributed Redis caching layer & sliding-window rate limiters',
      'Database query plan optimization & connection pooling',
      'Comprehensive OpenAPI documentation & automated contract tests',
    ],
    techStack: ['NestJS', 'Node.js', 'Express', 'Redis', 'PostgreSQL', 'Docker'],
    timeline: '3 – 6 Weeks',
    icon: Cpu,
  },
  {
    id: 'cloud-devops',
    num: '03',
    title: 'Cloud Infrastructure & DevOps CI/CD',
    subtitle: 'Reliable, secure, and auto-scaling cloud deployments',
    description:
      'Set up hardened AWS and cloud hosting pipelines that eliminate deployment friction, guarantee 99.99% uptime, and provide full observability into production errors.',
    deliverables: [
      'AWS infrastructure provisioning (EC2, RDS, S3, CloudFront, Route 53)',
      'Multi-stage Dockerized containers with zero-downtime Nginx reverse proxy',
      'Automated GitHub Actions CI/CD workflows',
      'Sentry error tracking, Datadog/CloudWatch logging and alerts',
    ],
    techStack: ['AWS', 'Docker', 'Nginx', 'GitHub Actions', 'Sentry', 'Linux'],
    timeline: '1 – 3 Weeks',
    icon: Layers,
  },
  {
    id: 'audit-performance',
    num: '04',
    title: 'Performance Audits & System Hardening',
    subtitle: 'Bottleneck elimination and database optimization',
    description:
      'Deep dive into sluggish APIs, memory leaks, and complex queries. I profile running production workloads and ship direct PRs that slash response times by 50–80%.',
    deliverables: [
      'Full-stack profiling & database slow-query analysis',
      'Payload compression and edge caching implementation',
      'Security audit: CORS, SQL injection prevention, rate limiting',
      'Benchmark report with before-and-after latency percentiles (P50/P99)',
    ],
    techStack: ['PostgreSQL Explain', 'Redis', 'Artillery / k6', 'Node Profiler', 'Sentry'],
    timeline: '1 – 2 Weeks',
    icon: ShieldCheck,
  },
];

const SERVICE_MAP: Record<string, string> = {
  'fullstack-mvp': 'Full-Stack MVP Development',
  'microservices-api': 'Backend & Microservices',
  'cloud-devops': 'Cloud Infrastructure (AWS/DevOps)',
  'audit-performance': 'Performance & Database Audit',
};

export function ServicesSection() {
  const [activeService, setActiveService] = useState<string>(SERVICES[0].id);

  const handleInquire = (serviceId: string) => {
    const target = SERVICE_MAP[serviceId];
    if (target && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('select-service', { detail: target }));
    }
  };

  return (
    <section className="services wrap" id="services">
      <div className="head reveal">
        <div className="kicker">
          <b>02</b> FREELANCE &amp; CONSULTING
        </div>
        <div className="count">What I can build for your business ↘</div>
      </div>

      <div className="services-intro reveal">
        <h2>
          High-impact engineering<br />
          <span>delivered without the agency overhead.</span>
        </h2>
        <p>
          I partner with founders, venture-backed startups, and growing teams as a senior
          contract engineer. Whether bootstrapping a new venture or scaling an existing engine,
          you get transparent communication, rapid iteration, and production-grade craftsmanship.
        </p>
      </div>

      <div className="services-grid">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          const isActive = activeService === service.id;

          return (
            <article
              key={service.id}
              className={`service-card reveal ${isActive ? 'service-active' : ''}`}
              onMouseEnter={() => setActiveService(service.id)}
            >
              <div className="service-top">
                <div className="service-badge">
                  <span className="service-num">{service.num}</span>
                  <Icon className="service-icon" size={18} aria-hidden="true" />
                </div>
                <span className="service-timeline">{service.timeline}</span>
              </div>

              <h3>{service.title}</h3>
              <p className="service-subtitle">{service.subtitle}</p>
              <p className="service-desc">{service.description}</p>

              <div className="service-deliverables">
                <div className="deliverable-label">Key Deliverables</div>
                <ul>
                  {service.deliverables.map((item, idx) => (
                    <li key={idx}>
                      <Check className="check-icon" size={14} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-tech">
                {service.techStack.map((tech, idx) => (
                  <span key={idx} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="service-cta link magnetic"
                onClick={() => handleInquire(service.id)}
                aria-label={`Inquire about ${service.title}`}
              >
                Inquire about this <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          );
        })}
      </div>

      {/* Engagement Models Banner */}
      <div className="engagement-banner reveal">
        <div className="engagement-item">
          <div className="engagement-kicker">MODEL 01</div>
          <h4>Fixed-Scope Sprints</h4>
          <p>Ideal for MVPs, feature launches, and migrations with clear deliverables and milestones.</p>
        </div>
        <div className="engagement-divider" />
        <div className="engagement-item">
          <div className="engagement-kicker">MODEL 02</div>
          <h4>Fractional SDE / Retainer</h4>
          <p>Dedicated monthly capacity (10–20 hrs/week) to act as your core engineering partner.</p>
        </div>
        <div className="engagement-divider" />
        <div className="engagement-item">
          <div className="engagement-kicker">MODEL 03</div>
          <h4>Performance &amp; Code Audit</h4>
          <p>Intensive 1-week sprint to resolve latency bottlenecks, fix bugs, and harden security.</p>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
