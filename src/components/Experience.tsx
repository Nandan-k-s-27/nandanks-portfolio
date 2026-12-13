import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  badge: string;
  project?: string;
  highlights: string[];
  skills: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Development Engineer Intern',
    company: 'Bandhan Technologies',
    location: 'Bengaluru, India',
    period: 'April 2026 - October 2026',
    badge: 'Cloud & Data Engineering',
    highlights: [
      'Designed a cloud data warehouse using Azure Data Factory (ADF) and Azure Databricks to automate ingestion, transformation, and storage in a structured Bronze/Silver architecture.',
      'Defined weekday incremental and weekend full-load extraction pipelines using watermark columns and change-tracking mechanisms orchestrated via scheduled ADF triggers.',
      'Built Databricks notebooks for schema validation, file format standardization (Parquet / Delta Lake), data quality checks, and partitioning optimization on Azure Data Lake Storage Gen2 (ADLS Gen2).',
      'Implemented logging, automated retry mechanisms, and failure alerts to support reliable pipeline monitoring through Azure Monitor and Databricks job telemetry.',
      'Enforced enterprise security best practices including Azure RBAC for workspace access governance and Azure Key Vault for credentials/secrets management.',
    ],
    skills: [
      'Azure Data Factory',
      'Azure Databricks',
      'ADLS Gen2',
      'Delta Lake',
      'Apache Parquet',
      'Azure Key Vault',
      'Azure Monitor',
      'Azure RBAC',
      'Python / PySpark',
    ],
  },
  {
    role: 'Software Development Engineer Intern',
    company: 'UnicornReady',
    location: 'Bengaluru, India (Remote)',
    period: 'January 2026 - April 2026',
    badge: 'Full-Stack Web Engineering',
    project: 'IPF NGO Job Portal - Role-Based Workforce & Hiring Platform',
    highlights: [
      'Built a full-stack, multi-role job portal (Admin, Ambassador, Job Seeker) using Node.js, Express 5, MongoDB/Mongoose, and a modular Vanilla JavaScript/HTML5/CSS3 single-page application.',
      'Engineered a moderated hiring workflow with JWT authentication, bcrypt password hashing, role-based access control (RBAC), and workflow guards governing account approval, job moderation, and multi-stage application reviews.',
      'Implemented secure resume uploads (PDF, DOC, DOCX) using Multer memory storage and AWS S3 object storage with MIME-type and file-extension validation plus drag-and-drop UI support.',
      'Optimized backend and database performance by replacing N+1 applicant-count queries with MongoDB aggregation pipelines, adding compound indexes, and using atomic status updates with server-side pagination and debounced search.',
      'Hardened security and reliability with Helmet HTTP headers, tiered API/auth rate limiting, CORS allowlisting, XSS output escaping, graceful shutdown handling, and automated unit/API tests using Node.js (node:test).',
      'Structured for cloud deployment across Render (backend API + health checks), Cloudflare Pages (frontend), MongoDB Atlas, and AWS S3.',
    ],
    skills: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose (or NoSQL)',
      'JavaScript',
      'HTML5',
      'Cascading Style Sheets (CSS)',
      'REST APIs',
      'JSON Web Token (JWT)',
      'Amazon S3',
      'Role-Based Access Control (RBAC)',
      'Web Application Security',
      'Full-Stack Development',
      'Back-End Web Development',
      'Database Design',
      'Software Testing',
      'Git',
      'GitHub',
    ],
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-label">02 / Experience</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="section-title !mb-2">Industry Experience</h2>
            <p className="text-[var(--text-sec)] text-base max-w-2xl">
              Engineering roles architecting cloud data pipelines, real-time distributed features, and production full-stack systems.
            </p>
          </div>
          <div className="text-xs font-semibold px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-sec)] self-start md:self-auto">
            2 Industry Roles
          </div>
        </div>

        <div className="experience-timeline">
          {EXPERIENCES.map((item, idx) => (
            <div key={item.company} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-icon">
                  <Briefcase size={16} />
                </div>
                {idx < EXPERIENCES.length - 1 && <div className="timeline-line" />}
              </div>

              <div className="timeline-content">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="timeline-badge">{item.badge}</span>
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mt-2">
                      {item.role}
                    </h3>
                    <div className="text-base font-semibold text-[var(--accent)]">
                      {item.company}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-[var(--text-muted)] gap-1">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-sm)] bg-[var(--badge-bg)] border border-[var(--badge-border)] font-medium">
                      <Calendar size={13} className="text-[var(--accent)]" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 pt-0.5">
                      <MapPin size={13} />
                      {item.location}
                    </span>
                  </div>
                </div>

                {item.project && (
                  <div className="mt-3 mb-1 px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--badge-bg)] border border-[var(--badge-border)] text-sm text-[var(--text-primary)] font-medium">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mr-1.5">
                      Project:
                    </span>{' '}
                    {item.project}
                  </div>
                )}

                <ul className="space-y-2.5 my-4">
                  {item.highlights.map((point) => (
                    <li key={point.slice(0, 32)} className="flex items-start gap-2.5 text-sm text-[var(--text-sec)] leading-relaxed">
                      <CheckCircle2
                        size={15}
                        className="text-[var(--accent)] mt-1 shrink-0 opacity-80"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3.5 border-t border-[var(--border)] flex flex-wrap gap-1.5 mt-4">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-[var(--radius-sm)] bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--badge-text)] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
