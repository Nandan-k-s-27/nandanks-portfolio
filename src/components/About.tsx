import { Radio, Cloud, Cpu, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';

export default function About() {
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <div className="section-label">01 / About</div>
        <h2 className="section-title !mb-4">Engineering Profile &amp; Background</h2>
        <p className="text-[var(--text-sec)] text-base max-w-2xl mb-12">
          Software &amp; Data Engineer focused on cloud data lakehouses, AI-driven analytics, and resilient real-time web systems.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Narrative */}
          <div className="lg:col-span-7 space-y-4 text-[var(--text-sec)] leading-relaxed">
            <p className="text-[var(--text-primary)] text-lg font-medium">
              I am a <strong>Software &amp; Data Engineer</strong> and MCA graduate from{' '}
              <strong className="text-[var(--text-primary)]">CMR Institute of Technology, Bengaluru</strong> (CGPA: 8.84),
              holding four Microsoft Certified Associate credentials across{' '}
              <strong className="text-[var(--text-primary)]">Fabric Data &amp; Analytics</strong>,{' '}
              <strong className="text-[var(--text-primary)]">Azure Databricks</strong>, and{' '}
              <strong className="text-[var(--text-primary)]">SQL AI</strong>.
            </p>

            <p>
              Across internships at <strong>Bandhan Technologies</strong> and <strong>UnicornReady</strong>, I have architected
              metadata-driven <strong>cloud data lakehouses</strong> (Azure Databricks Serverless, Unity Catalog, Azure Data Factory, Delta Lake)
              with automated schema drift governance and data quality quarantine, alongside <strong>production full-stack applications</strong> in React, Next.js, TypeScript, and Node.js.
            </p>

            <p>
              I also build <strong>AI agents, BI compilers, and offline NLP systems</strong>, from compiling raw CSV/Parquet files
              into Git-ready Power BI (PBIP/TMDL/DAX) projects and evaluating SaaS MCP readiness, to delivering 1-2s offline
              Windows voice automation with OpenAI Whisper and real-time WebRTC platforms enhanced with Google Gemini AI.
            </p>

            <p>
              I am also a <strong>published researcher</strong> in real-time audio distribution, having authored a paper
              in <a href="#academics" className="animated-link font-medium text-[var(--text-primary)]"><em>IJARETY</em> (Impact Factor: 8.152)</a> presenting a WebRTC mesh architecture for synchronous multi-user audio delivery without specialized hardware.
            </p>

            {/* Architecture Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              <div className="pillar-card">
                <Cloud className="pillar-icon" size={18} />
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">Cloud &amp; Data Lakehouse</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Databricks &bull; Unity Catalog &bull; Fabric &bull; ADF</div>
                </div>
              </div>

              <div className="pillar-card">
                <Radio className="pillar-icon" size={18} />
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">Full-Stack &amp; Real-Time</div>
                  <div className="text-[11px] text-[var(--text-muted)]">React &bull; Next.js &bull; TypeScript &bull; WebRTC</div>
                </div>
              </div>

              <div className="pillar-card">
                <Cpu className="pillar-icon" size={18} />
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">AI Agents &amp; BI Analytics</div>
                  <div className="text-[11px] text-[var(--text-muted)]">LLM Pipelines &bull; Whisper &bull; Power BI (PBIP)</div>
                </div>
              </div>

              <div className="pillar-card">
                <ShieldCheck className="pillar-icon" size={18} />
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">Governance &amp; Security</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Schema Drift &bull; DQ Quarantine &bull; Azure RBAC</div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Overview Card */}
          <div className="lg:col-span-5 profile-card">
            <div className="pb-3 border-b border-[var(--border)]">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                Profile At A Glance
              </span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              <div className="spec-row">
                <span className="spec-label">Name</span>
                <span className="spec-value">Nandan K S</span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Location</span>
                <span className="spec-value inline-flex items-center gap-1">
                  <MapPin size={13} className="text-[var(--text-muted)]" /> Bengaluru, Karnataka, IN
                </span>
              </div>

              <div className="spec-row">
                <span className="spec-label">Education</span>
                <div className="spec-value">
                  MCA (8.84 CGPA) &bull; CMRIT<br />
                  <span className="text-xs text-[var(--text-muted)]">BCA (7.93 CGPA) &bull; GFGC</span>
                </div>
              </div>

              <div className="spec-row">
                <span className="spec-label">Recent Role</span>
                <div className="spec-value">
                  Bandhan Technologies<br />
                  <span className="text-xs text-[var(--accent)] font-medium">Software Development Engineer Intern (Apr - Oct 2026)</span>
                </div>
              </div>

              <div className="spec-row">
                <span className="spec-label">Certifications</span>
                <div className="spec-value">
                  4&times; Microsoft Certified Associate<br />
                  <span className="text-xs text-[var(--text-muted)]">Fabric &bull; Azure Databricks &bull; SQL AI</span>
                </div>
              </div>

              <div className="spec-row">
                <span className="spec-label">Email</span>
                <a
                  href="mailto:nandanks016@gmail.com"
                  className="spec-value text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                >
                  <Mail size={12} /> nandanks016@gmail.com
                </a>
              </div>

              <div className="spec-row">
                <span className="spec-label">Availability</span>
                <span className="spec-value inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Open to Opportunities
                </span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                Profiles
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/Nandan-k-s-27"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-sec)] hover:text-[var(--text-primary)] transition-colors"
                  title="GitHub"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/nandanks2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-sec)] hover:text-[var(--text-primary)] transition-colors"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
