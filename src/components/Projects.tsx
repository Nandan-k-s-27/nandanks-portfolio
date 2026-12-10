import { useState, useRef, useEffect, type ReactNode } from 'react';
import { GitHubIcon, ExternalLinkIcon } from './Icons';
import { Database, BarChart3, FileSpreadsheet, Bot, Mic, Video, Radio } from 'lucide-react';
import TiltCard from './TiltCard';

type ProjectCategory = 'all' | 'data' | 'ai' | 'realtime';

interface ProjectLink {
  type: 'live' | 'github';
  label: string;
  url: string;
}

interface ProjectData {
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  featured?: boolean;
  icon: ReactNode;
}

const PROJECTS: ProjectData[] = [
  {
    name: 'Databricks CDC Lakehouse',
    category: 'data',
    badge: 'Azure Databricks / Unity Catalog / Delta Lake',
    description:
      'Production-grade, metadata-driven multi-source Change Data Capture (CDC) Bronze Lakehouse running on Azure Databricks Serverless compute, governed by Unity Catalog and persisted to ADLS Gen2.',
    highlights: [
      'Ingests relational (Azure SQL, PostgreSQL, MySQL) and NoSQL (MongoDB) sources into Delta Lake',
      'Granular column-level schema drift protection with automatic absorption vs. breaking-change halt',
      'Resilient control plane with CDC checkpointing, row-level DQ quarantine, and VACUUM retention',
      'Packaged as a Python wheel via Databricks Asset Bundles (DABs) with GitHub Actions CI/CD & Teams alerts',
    ],
    stack: ['Azure Databricks', 'Unity Catalog', 'ADLS Gen2', 'Delta Lake', 'Python', 'ADF', 'DABs', 'GitHub Actions'],
    links: [
      {
        type: 'github',
        label: 'Source Code',
        url: 'https://github.com/Nandan-k-s-27/databricks-cdc-lakehouse',
      },
    ],
    featured: true,
    icon: <Database size={22} />,
  },
  {
    name: 'E-Commerce Customer & Sales Analytics',
    category: 'data',
    badge: 'Databricks AI/BI / Next.js / External Embedding',
    description:
      'Public interactive analytics application embedding a live Databricks AI/BI (Lakeview) dashboard via server-side OAuth token exchange on Vercel — enabling full exploration without a Databricks account.',
    highlights: [
      'Server-side Next.js App Router token broker executing OAuth client_credentials & scoped token exchange',
      'Exposes all 5 interactive dashboard pages with global filters, executive KPIs, and delivery SLAs',
      'Backed by Unity Catalog and Delta Lake as the single source of truth with zero credential exposure',
    ],
    stack: ['Databricks AI/BI', 'Unity Catalog', 'Delta Lake', 'Next.js', 'TypeScript', 'OAuth2', 'Vercel'],
    links: [
      {
        type: 'live',
        label: 'Live Dashboard',
        url: 'https://ecommerce-customer-sales-analytics.vercel.app',
      },
      {
        type: 'github',
        label: 'Source Code',
        url: 'https://github.com/Nandan-k-s-27/ecommerce-customer-sales-analytics',
      },
    ],
    featured: true,
    icon: <BarChart3 size={22} />,
  },
  {
    name: 'CSV-to-PBIP Compiler Agent',
    category: 'data',
    badge: 'AI Agent / Power BI (PBIP) / TMDL & DAX',
    description:
      'AI agent that profiles CSV, TSV, or Parquet datasets and compiles them into a validated, Git-ready Power BI Project (PBIP) with a star-schema TMDL semantic model, DAX measures, and PBIR report.',
    highlights: [
      'Enforces a strict Spec → Compiler → Validator architecture so LLMs never emit raw TMDL/PBIR JSON',
      'Deterministic profiler with PII masking feeds Pydantic JSON specs to specialized LLM agents',
      'Automated validation gate checks schema, TMDL integrity, DAX linting, and layout with retry loop',
    ],
    stack: ['Python', 'Pydantic', 'Power BI PBIP', 'TMDL', 'DAX', 'PBIR', 'Anthropic API'],
    links: [
      {
        type: 'github',
        label: 'Source Code',
        url: 'https://github.com/Nandan-k-s-27/csv-to-pbip',
      },
    ],
    icon: <FileSpreadsheet size={22} />,
  },
  {
    name: 'Toolkit Readiness Research Agent',
    category: 'ai',
    badge: 'Autonomous AI Agent / MCP / Gemini AI',
    description:
      'Autonomous research agent evaluating 100 SaaS applications for AI agent toolkit readiness — scoring API access, authentication methods, MCP availability, and buildability with verbatim evidence grounding.',
    highlights: [
      'Evaluated 100 SaaS platforms: identified 76 buildable today and 62 existing MCP implementations',
      '73 of 100 quotes string-matched verbatim against official documentation for auditability',
      'Benchmarked against 30 hand-labeled ground-truth apps with GitHub Actions single-app workflow',
    ],
    stack: ['Python', 'Google Gemini AI', 'MCP', 'GitHub Actions', 'Interactive Dashboard', 'Vercel'],
    links: [
      {
        type: 'live',
        label: 'Live Platform',
        url: 'https://toolkit-readiness-agent.vercel.app',
      },
      {
        type: 'github',
        label: 'Source Code',
        url: 'https://github.com/Nandan-k-s-27/toolkit-readiness-agent',
      },
    ],
    featured: true,
    icon: <Bot size={22} />,
  },
  {
    name: 'VARNA Voice Assistant',
    category: 'ai',
    badge: 'Python / Whisper STT / Multi-Stage NLP',
    description:
      'Fully offline Windows desktop voice assistant delivering 1-2s local response latency powered by OpenAI Whisper and a 4-tier NLP pipeline with sandboxed PowerShell safety architecture.',
    highlights: [
      '100% offline speech recognition with zero external network dependencies for complete privacy',
      'Multi-stage NLP resolution: Exact → Fuzzy → Phonetic → Semantic matching',
      '4-gate safety architecture with intent isolation preventing unauthorized command execution',
      'Controls 160+ system commands, window snapping, application launching, and macro recording',
    ],
    stack: ['Python', 'OpenAI Whisper', 'Vosk', 'NLP Pipeline', 'PowerShell', 'PyAutoGUI', 'Inno Setup'],
    links: [
      {
        type: 'live',
        label: 'Documentation',
        url: 'https://nandan-k-s-27.github.io/varna-voice-assistant',
      },
      {
        type: 'github',
        label: 'Source Code',
        url: 'https://github.com/Nandan-k-s-27/varna-voice-assistant',
      },
    ],
    icon: <Mic size={22} />,
  },
  {
    name: 'HearTogether',
    category: 'realtime',
    badge: 'WebRTC / Redis Pub/Sub / Research Publication',
    description:
      'Real-time collaborative audio broadcasting platform enabling a single broadcaster to stream microphone or system audio to multiple listeners synchronously via a WebRTC mesh without hardware or Bluetooth limits.',
    highlights: [
      'Sub-second latency WebRTC P2P multi-listener audio distribution with STUN/TURN traversal',
      'Redis-backed session management, pub/sub messaging, and distributed rate limiting',
      'Google OAuth with JWT sessions, live emoji reactions, and synchronous host-listener chat',
      'Published academic paper in IJARETY Journal (Impact Factor: 8.152)',
    ],
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'WebRTC', 'Socket.IO', 'Redis', 'Node.js', 'Express'],
    links: [
      { type: 'live', label: 'Live Demo', url: 'https://hear-together-ten.vercel.app/' },
      {
        type: 'github',
        label: 'Source Code',
        url: 'https://github.com/Nandan-k-s-27/HearTogether',
      },
    ],
    featured: true,
    icon: <Radio size={22} />,
  },
  {
    name: 'SmartMeet',
    category: 'realtime',
    badge: 'Real-Time / Gemini AI / MediaPipe',
    description:
      'AI-enhanced video conferencing platform featuring HD WebRTC peer-to-peer streaming, automated speech-to-text transcription, real-time meeting summaries via Google Gemini AI, and computer vision presence detection.',
    highlights: [
      'WebRTC P2P HD video and audio streaming with screen sharing & low-latency text chat',
      'Google Gemini AI integration for automated transcription and key takeaway extraction',
      'MediaPipe face detection tracks participant presence and generates missed conversation catch-up summaries',
      'Socket.IO signaling architecture with dynamic room orchestration',
    ],
    stack: ['React 18', 'WebRTC', 'Socket.IO', 'Node.js', 'MongoDB', 'Gemini AI', 'MediaPipe'],
    links: [
      { type: 'live', label: 'Live Demo', url: 'https://smartmeet-zeta.vercel.app' },
      {
        type: 'github',
        label: 'Source Code',
        url: 'https://github.com/Nandan-k-s-27/smartmeet-ai-conference',
      },
    ],
    icon: <Video size={22} />,
  },
];

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: `All (${PROJECTS.length})` },
  { id: 'data', label: 'Data & BI' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'realtime', label: 'Real-Time & Web' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const filterGroupRef = useRef<HTMLDivElement>(null);
  const filterBtnRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [filterPillStyle, setFilterPillStyle] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const updatePill = () => {
      const btn = filterBtnRefs.current.get(activeFilter);
      const container = filterGroupRef.current;
      if (!btn || !container) {
        setFilterPillStyle(null);
        return;
      }
      const containerRect = container.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      setFilterPillStyle({
        left: btnRect.left - containerRect.left,
        width: btnRect.width,
      });
    };

    updatePill();
    window.addEventListener('resize', updatePill, { passive: true });
    return () => window.removeEventListener('resize', updatePill);
  }, [activeFilter]);

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-label">04 / Projects</div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="section-title !mb-2">Featured Systems &amp; Applications</h2>
            <p className="text-[var(--text-sec)] text-base max-w-2xl">
              Production systems engineered from scratch — spanning Azure Databricks CDC lakehouses, AI-driven BI compilers, autonomous research agents, and real-time WebRTC platforms.
            </p>
          </div>

          {/* Filter Tabs with Spring Sliding Pill */}
          <div
            ref={filterGroupRef}
            className="project-filter-group relative flex items-center gap-1 p-1 rounded-[var(--radius-sm)] bg-[var(--bg-secondary)] border border-[var(--border)] self-start md:self-auto max-w-full overflow-x-auto"
          >
            {filterPillStyle && (
              <span
                className="project-filter-pill"
                style={{
                  left: `${filterPillStyle.left}px`,
                  width: `${filterPillStyle.width}px`,
                }}
                aria-hidden="true"
              />
            )}
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                ref={(el) => {
                  if (el) filterBtnRefs.current.set(tab.id, el);
                  else filterBtnRefs.current.delete(tab.id);
                }}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative z-10 px-3 py-1.5 rounded-[var(--radius-sm)] text-xs font-semibold transition-colors shrink-0 ${
                  activeFilter === tab.id
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-sec)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <TiltCard
              key={`${project.name}-${activeFilter}`}
              className="project-card animate-filter-in"
            >
              <div className="project-top">
                <div className="project-icon-wrap">{project.icon}</div>
                {project.featured && (
                  <span className="project-badge featured-badge">Featured System</span>
                )}
              </div>

              <div>
                <span className="text-xs font-semibold text-[var(--accent)] block mb-1">
                  {project.badge}
                </span>
                <h3 className="project-name">{project.name}</h3>
              </div>

              <p className="project-desc">{project.description}</p>

              <ul className="project-highlights">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="project-stack">
                {project.stack.map((s) => (
                  <span key={s} className="stack-tag">
                    {s}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} ${link.label}`}
                    className={`proj-link ${link.type === 'live' ? 'proj-live' : 'proj-github'}`}
                  >
                    {link.type === 'live' ? <ExternalLinkIcon /> : <GitHubIcon />}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
