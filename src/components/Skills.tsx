import type { ReactNode } from 'react';
import { Code, Layout, Server, Cloud, Cpu, Database } from 'lucide-react';

interface SkillCategory {
  title: string;
  subtitle: string;
  icon: ReactNode;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Cloud Data & Lakehouse',
    subtitle: 'Enterprise lakehouse architecture, CDC & orchestration',
    icon: <Cloud size={20} />,
    skills: [
      'Azure Databricks',
      'Unity Catalog',
      'Microsoft Fabric',
      'Azure Data Factory (ADF)',
      'ADLS Gen2',
      'Delta Lake',
      'Apache Spark / PySpark',
      'Lakeflow Connect & Jobs',
      'Databricks Asset Bundles',
    ],
  },
  {
    title: 'BI, Analytics & Databases',
    subtitle: 'Semantic modeling, SQL analytics & multi-engine persistence',
    icon: <Database size={20} />,
    skills: [
      'Databricks AI/BI',
      'SQL Analytics',
      'Power BI (PBIP / TMDL)',
      'DAX Measures',
      'PostgreSQL',
      'Azure SQL',
      'MySQL',
      'MongoDB Atlas',
      'Redis',
    ],
  },
  {
    title: 'Frontend & Full-Stack',
    subtitle: 'Modern, responsive & type-safe web applications',
    icon: <Layout size={20} />,
    skills: [
      'React 18',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'Vite',
      'REST APIs',
    ],
  },
  {
    title: 'Real-Time & Distributed Systems',
    subtitle: 'Low-latency P2P streaming, signaling & concurrency',
    icon: <Server size={20} />,
    skills: [
      'WebRTC (P2P Mesh)',
      'Socket.IO',
      'Redis (Pub/Sub)',
      'STUN / TURN Traversal',
      'JWT & OAuth2',
      'Rate Limiting',
      'Schema Drift Governance',
      'DQ Quarantine Routing',
    ],
  },
  {
    title: 'AI Agents & Applied NLP',
    subtitle: 'Autonomous research agents, LLM compilers & offline speech',
    icon: <Cpu size={20} />,
    skills: [
      'Google Gemini AI',
      'Anthropic Claude',
      'OpenAI Whisper',
      'Pydantic Specs',
      'MCP Ecosystem',
      'MediaPipe Vision',
      'Multi-Stage NLP',
      'Vosk STT',
    ],
  },
  {
    title: 'Languages, DevOps & Security',
    subtitle: 'Core languages, CI/CD automation & cloud governance',
    icon: <Code size={20} />,
    skills: [
      'Python',
      'SQL',
      'Java',
      'Git & GitHub Actions',
      'Azure Key Vault',
      'Azure RBAC',
      'Azure Monitor',
      'Vercel',
      'PowerShell',
    ],
  },
];

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <div className="section-label">03 / Toolkit</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="section-title !mb-2">Skills &amp; Technologies</h2>
            <p className="text-[var(--text-sec)] text-base max-w-2xl">
              A comprehensive breakdown of cloud data platforms, BI &amp; analytics tools, AI agent frameworks, and full-stack technologies I use to build production systems.
            </p>
          </div>
          <div className="text-xs font-semibold px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-sec)] self-start md:self-auto shadow-sm">
            45+ Core Technologies
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.title} className="skill-card">
              <div className="flex items-center justify-between mb-3">
                <div className="skill-card-icon">{cat.icon}</div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Area
                </span>
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)] mb-1">
                {cat.title}
              </h3>
              <p className="text-xs text-[var(--text-muted)] mb-5">
                {cat.subtitle}
              </p>
              <div className="skill-tags">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
