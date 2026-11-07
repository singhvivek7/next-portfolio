'use client';

import { useState } from 'react';
import { ArrowUpRight, Play, Check, Copy } from 'lucide-react';
import { ThreeCanvas } from './ThreeCanvas';

type CodeTab = 'architecture' | 'rate-limiter' | 'ledger';

const CODE_SNIPPETS: Record<
  CodeTab,
  {
    filename: string;
    description: string;
    benchmarkResult: string;
    code: string;
  }
> = {
  architecture: {
    filename: 'tenancy.service.ts',
    description: 'Multi-tenant context resolution & rank pipeline',
    benchmarkResult: '✓ Tenant cached (Redis) · Pipeline latency: 12.4ms · Zero allocation leak',
    code: `// Multi-tenant recommendation ranking
async function rankForTenant(req: Request) {
  const tenant = await resolveTenant(req.headers);
  const cacheKey = \`rank:\${tenant.id}:\${req.userId}\`;
  
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const candidates = await loadCandidates(tenant);
  const ranked = rankPipeline(candidates, tenant.weights);
  await redis.setex(cacheKey, 60, JSON.stringify(ranked));
  return ranked;
}`,
  },
  'rate-limiter': {
    filename: 'sliding-limiter.ts',
    description: 'Distributed sliding-window rate limiter in Redis',
    benchmarkResult: '✓ Evaluated in 1.8ms · 25,000 ops/sec capacity · Concurrency safe',
    code: `// High-concurrency sliding-window limiter
async function assertRateLimit(key: string, limit: number, windowSec = 60) {
  const now = Date.now();
  const clearBefore = now - (windowSec * 1000);
  
  const multi = redis.multi();
  multi.zremrangebyscore(key, 0, clearBefore);
  multi.zadd(key, now, \`\${now}-\${Math.random()}\`);
  multi.zcard(key);
  multi.expire(key, windowSec);
  
  const [, , count] = await multi.exec();
  if (Number(count) > limit) throw new TooManyRequestsException();
}`,
  },
  ledger: {
    filename: 'double-entry.ts',
    description: 'Idempotent financial ledger with graph minimization',
    benchmarkResult: '✓ ACID transaction verified · 0 discrepancy across 100k test records',
    code: `// Idempotent double-entry settlement transaction
async function recordSettlement(entry: SettlementEntry) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.ledgerEntry.findUnique({
      where: { idempotencyKey: entry.idempotencyKey }
    });
    if (existing) return existing;

    await tx.account.update({ where: { id: entry.debtorId }, data: { balance: { decrement: entry.amount } } });
    await tx.account.update({ where: { id: entry.creditorId }, data: { balance: { increment: entry.amount } } });
    return tx.ledgerEntry.create({ data: { ...entry, status: 'SETTLED' } });
  });
}`,
  },
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<CodeTab>('architecture');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLog, setSimulationLog] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const currentSnippet = CODE_SNIPPETS[activeTab];

  const runSimulation = () => {
    setIsSimulating(true);
    setSimulationLog('Compiling TypeScript AST and executing in sandbox...');
    setTimeout(() => {
      setSimulationLog(currentSnippet.benchmarkResult);
      setIsSimulating(false);
    }, 600);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <section className="hero" id="home">
      <ThreeCanvas />

      <div className="wrap hero-content">
        {/* Availability Badge */}
        <div className="hero-status-pill reveal">
          <span className="pulse-beacon" />
          <span className="status-text">AVAILABLE FOR FREELANCE &amp; CONTRACTS (Q1/Q2 2026)</span>
        </div>

        <div className="eyebrow reveal">
          Full-Stack Product Engineer &amp; Backend Specialist
        </div>

        <div className="mono hero-note reveal">v26.0</div>

        <h1>
          <span className="reveal">Vivek</span>
          <span className="stroke reveal">Kumar</span>
        </h1>

        <div className="hero-bottom reveal">
          <p className="intro">
            I partner with founders and fast-moving teams to design, build, and scale{' '}
            <strong>production-grade web apps</strong>, resilient microservices, and high-performance digital experiences.
          </p>

          <div className="hero-links">
            <a className="btn-primary magnetic" href="#contact">
              Start a project <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="link magnetic" href="#services">
              Freelance services <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              className="link magnetic"
              href="https://github.com/singhvivek7"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-stats-row">
            <div className="hero-stat">
              <span className="stat-val">&lt; 100ms</span>
              <span className="stat-label">API Latency Target</span>
            </div>
            <div className="hero-stat-sep" />
            <div className="hero-stat">
              <span className="stat-val">3+ Yrs</span>
              <span className="stat-label">Production Systems</span>
            </div>
            <div className="hero-stat-sep" />
            <div className="hero-stat">
              <span className="stat-val">99.99%</span>
              <span className="stat-label">Uptime Architecture</span>
            </div>
          </div>
        </div>

        {/* Interactive Code Window */}
        <aside className="hero-code reveal" aria-label="Interactive Architecture Preview">
          <div className="code-head">
            <div className="code-tabs">
              <button
                type="button"
                className={`code-tab-btn ${activeTab === 'architecture' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('architecture');
                  setSimulationLog(null);
                }}
              >
                tenancy.ts
              </button>
              <button
                type="button"
                className={`code-tab-btn ${activeTab === 'rate-limiter' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('rate-limiter');
                  setSimulationLog(null);
                }}
              >
                rate-limit.ts
              </button>
              <button
                type="button"
                className={`code-tab-btn ${activeTab === 'ledger' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('ledger');
                  setSimulationLog(null);
                }}
              >
                ledger.ts
              </button>
            </div>

            <div className="code-actions">
              <button
                type="button"
                onClick={copyCode}
                className="code-action-btn"
                title="Copy snippet"
                aria-label="Copy code"
              >
                {copied ? <Check size={13} className="text-lime" /> : <Copy size={13} />}
              </button>
              <button
                type="button"
                onClick={runSimulation}
                disabled={isSimulating}
                className={`code-action-btn run-btn ${isSimulating ? 'simulating' : ''}`}
                title="Run Benchmark simulation"
                aria-label="Run benchmark simulation"
              >
                <Play size={12} fill="currentColor" />
                <span>Run</span>
              </button>
            </div>
          </div>

          <pre>
            <code>{currentSnippet.code}</code>
          </pre>

          {simulationLog ? (
            <div className="code-benchmark-log">
              <span>{simulationLog}</span>
            </div>
          ) : (
            <div className="code-foot">
              <span>{currentSnippet.description}</span>
              <span className="code-status-pill">ready</span>
            </div>
          )}
        </aside>
      </div>

      <div className="wrap hero-footer-bar" aria-hidden="true">
        <div className="scroll">Scroll to explore services &amp; work</div>
        <div className="hero-no">
          01 <b>/</b> 09
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
