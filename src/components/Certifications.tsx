import { useState, useEffect } from 'react';
import { Award, ShieldCheck, ExternalLink, Eye, X, Calendar, BadgeCheck } from 'lucide-react';

type CertCategory = 'all' | 'cloud' | 'challenges';

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertCategory, 'all'>;
  credentialId?: string;
  validUntil?: string;
  assetPath: string;
  assetType: 'image' | 'pdf' | 'badge';
  featured?: boolean;
  verifyUrl?: string;
  tags: string[];
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ms-sql-ai-dev',
    title: 'Microsoft Certified: SQL AI Developer Associate',
    issuer: 'Microsoft',
    date: 'Jan 1, 2027',
    validUntil: 'Jan 2, 2028',
    credentialId: '931D11776D03EC9',
    category: 'cloud',
    assetPath: '/certificates/microsoft-certified-associate-badge.svg',
    assetType: 'badge',
    featured: true,
    verifyUrl: 'https://learn.microsoft.com/en-us/users/nandanks-3520/credentials/931d11776d03ec9',
    tags: ['Azure SQL', 'SQL AI', 'Database Solutions', 'Associate'],
  },
  {
    id: 'ms-databricks-de',
    title: 'Microsoft Certified: Azure Databricks Data Engineer Associate',
    issuer: 'Microsoft',
    date: 'Dec 30, 2026',
    validUntil: 'Dec 31, 2027',
    credentialId: '2FDD7332FCF9767C',
    category: 'cloud',
    assetPath: '/certificates/microsoft-certified-associate-badge.svg',
    assetType: 'badge',
    featured: true,
    verifyUrl: 'https://learn.microsoft.com/en-us/users/nandanks-3520/credentials/2fdd7332fcf9767c',
    tags: ['Azure Databricks', 'Unity Catalog', 'Data Engineering', 'Associate'],
  },
  {
    id: 'ms-fabric-analytics',
    title: 'Microsoft Certified: Fabric Analytics Engineer Associate',
    issuer: 'Microsoft',
    date: 'Dec 22, 2026',
    validUntil: 'Dec 23, 2027',
    credentialId: 'D4E5675868D7CEA6',
    category: 'cloud',
    assetPath: '/certificates/microsoft-fabric-analytics-engineer.png',
    assetType: 'image',
    featured: true,
    verifyUrl: 'https://learn.microsoft.com/en-us/users/nandanks-3520/credentials/d4e5675868d7cea6',
    tags: ['Microsoft Fabric', 'Analytics Engineering', 'Associate'],
  },
  {
    id: 'ms-fabric',
    title: 'Microsoft Certified: Fabric Data Engineer Associate',
    issuer: 'Microsoft',
    date: 'Nov 26, 2026',
    validUntil: 'Nov 27, 2027',
    credentialId: '446B568BE0D7FB59',
    category: 'cloud',
    assetPath: '/certificates/microsoft-fabric-data-engineer.jpg',
    assetType: 'image',
    featured: true,
    verifyUrl: 'https://learn.microsoft.com/en-us/users/nandanks-9111/credentials/446b568be0d7fb59',
    tags: ['Microsoft Fabric', 'Lakehouse', 'Data Engineering', 'Associate'],
  },
  {
    id: 'db-sql-analytics',
    title: 'SQL Analytics on Databricks',
    issuer: 'Databricks Academy',
    date: 'Dec 4, 2026',
    category: 'cloud',
    assetPath: '/certificates/databricks-sql-analytics.jpg',
    assetType: 'image',
    tags: ['Databricks SQL', 'Analytics', 'Warehousing'],
  },
  {
    id: 'db-aibi',
    title: 'AI/BI for Data Analysts',
    issuer: 'Databricks Academy',
    date: 'Dec 2, 2026',
    category: 'cloud',
    assetPath: '/certificates/databricks-aibi-analysts.jpg',
    assetType: 'image',
    tags: ['Databricks AI/BI', 'Lakeview', 'Dashboards'],
  },
  {
    id: 'db-devops',
    title: 'DevOps Essentials for Data Engineering',
    issuer: 'Databricks Academy',
    date: 'Nov 30, 2026',
    category: 'cloud',
    assetPath: '/certificates/databricks-devops-data-engineering.jpg',
    assetType: 'image',
    tags: ['DABs', 'CI/CD', 'DataOps'],
  },
  {
    id: 'db-spark-sdp',
    title: 'Build Data Pipelines with Apache Spark Declarative Pipelines',
    issuer: 'Databricks Academy',
    date: 'Nov 25, 2026',
    category: 'cloud',
    assetPath: '/certificates/databricks-spark-declarative-pipelines.jpg',
    assetType: 'image',
    tags: ['Apache Spark', 'Declarative Pipelines', 'Delta Lake'],
  },
  {
    id: 'db-lakeflow-jobs',
    title: 'Deploy Workloads with Lakeflow Jobs',
    issuer: 'Databricks Academy',
    date: 'Nov 23, 2026',
    category: 'cloud',
    assetPath: '/certificates/databricks-lakeflow-jobs.jpg',
    assetType: 'image',
    tags: ['Lakeflow Jobs', 'Orchestration', 'Serverless'],
  },
  {
    id: 'db-lakeflow-connect',
    title: 'Data Ingestion with Lakeflow Connect',
    issuer: 'Databricks Academy',
    date: 'Nov 22, 2026',
    category: 'cloud',
    assetPath: '/certificates/databricks-lakeflow-connect.jpg',
    assetType: 'image',
    tags: ['Lakeflow Connect', 'CDC', 'Ingestion'],
  },
  {
    id: 'tata-elxsi',
    title: 'TelipOrt Season 3: Innovation Challenge',
    issuer: 'Tata Elxsi',
    date: 'Jun 15, 2026',
    category: 'challenges',
    assetPath: '/certificates/tata-elxsi-telipart-s3.pdf',
    assetType: 'pdf',
    tags: ['Hackathon', 'Team The Cohort', 'Engineering'],
  },
  {
    id: 'gpt-challenge',
    title: 'The GPT Challenge',
    issuer: 'Singularity Tech & Media',
    date: 'Mar 29, 2026',
    credentialId: 'SGY-TGC-0923',
    category: 'challenges',
    assetPath: '/certificates/gpt-challenge-singularity.png',
    assetType: 'image',
    tags: ['AI Challenge', 'LLM Engineering', 'Team Cohort'],
  },
];

export default function Certifications() {
  const [filter, setFilter] = useState<CertCategory>('all');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  const featuredCerts = CERTIFICATES.filter((c) => c.featured);
  const gridCerts = CERTIFICATES.filter(
    (c) => !c.featured && (filter === 'all' || c.category === filter)
  );

  return (
    <section className="section section-alt" id="certifications">
      <div className="container">
        <div className="section-label">05 / Certifications</div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="section-title !mb-2">Verified Credentials &amp; Certifications</h2>
            <p className="text-[var(--text-sec)] text-base max-w-2xl">
              Industry-recognized Microsoft certifications in Fabric, Azure Databricks, and SQL AI, alongside Databricks Lakehouse engineering credentials and competitive technical challenges.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-[var(--radius-sm)] bg-[var(--bg-card)] border border-[var(--border)] self-start md:self-auto">
            {(
              [
                { id: 'all', label: `All (${CERTIFICATES.length})` },
                { id: 'cloud', label: 'Microsoft & Databricks' },
                { id: 'challenges', label: 'Challenges' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-xs font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                    : 'text-[var(--text-sec)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Flagship Microsoft Certification Spotlight */}
        {(filter === 'all' || filter === 'cloud') && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {featuredCerts.map((featuredCert) => (
              <div key={featuredCert.id} className="cert-featured-card flex flex-col justify-between gap-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-[var(--radius-sm)] bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent-border)]">
                        <ShieldCheck size={14} />
                        <span>Flagship Certification</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                        <BadgeCheck size={14} />
                        <span>Online Verifiable</span>
                      </span>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-[var(--text-primary)] leading-snug">
                      {featuredCert.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--text-sec)]">
                      <span className="font-semibold text-[var(--text-primary)]">{featuredCert.issuer}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={13} className="text-[var(--accent)]" />
                        Earned: {featuredCert.date}
                        {featuredCert.validUntil && ` \u2022 Valid until ${featuredCert.validUntil}`}
                      </span>
                      {featuredCert.credentialId && (
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border)]">
                          ID: {featuredCert.credentialId}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {featuredCert.assetType === 'image' ? (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(featuredCert)}
                        className="group relative w-36 h-24 rounded-[var(--radius-sm)] overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] shadow-sm hover:border-[var(--accent)] transition-all"
                        aria-label={`Preview ${featuredCert.title}`}
                      >
                        <img
                          src={featuredCert.assetPath}
                          alt={featuredCert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-1.5">
                          <Eye size={14} />
                          Preview
                        </span>
                      </button>
                    ) : (
                      <a
                        href={featuredCert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative w-36 h-24 rounded-[var(--radius-sm)] p-2 overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] shadow-sm hover:border-[var(--accent)] transition-all flex items-center justify-center"
                        aria-label={`Verify ${featuredCert.title} on Microsoft Learn`}
                      >
                        <img
                          src={featuredCert.assetPath}
                          alt={`${featuredCert.title} badge`}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
                  <div className="flex flex-wrap gap-1.5">
                    {featuredCert.tags.map((tag) => (
                      <span key={tag} className="stack-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {featuredCert.verifyUrl && (
                    <a
                      href={featuredCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline shrink-0"
                    >
                      <ExternalLink size={14} />
                      <span>Verify on Microsoft Learn</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Certificates Grid */}
        <div className="certifications-grid">
          {gridCerts.map((cert) => (
            <div key={cert.id} className="cert-card">
              {cert.assetType === 'image' && (
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="cert-thumb"
                  aria-label={`Preview ${cert.title}`}
                >
                  <img src={cert.assetPath} alt="" loading="lazy" />
                </button>
              )}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="p-2 rounded-[var(--radius-sm)] bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent-border)] shrink-0">
                  <Award size={18} />
                </div>
                <span className="text-[11px] font-medium text-[var(--text-muted)] inline-flex items-center gap-1">
                  <Calendar size={12} />
                  {cert.date}
                </span>
              </div>

              <div className="text-xs font-semibold text-[var(--accent)] mb-1">
                {cert.issuer}
              </div>
              <h3 className="text-base font-bold text-[var(--text-primary)] leading-snug mb-2">
                {cert.title}
              </h3>

              {cert.credentialId && (
                <div className="text-[11px] font-mono text-[var(--text-muted)] mb-3">
                  Credential ID: {cert.credentialId}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 mb-4 mt-auto pt-2">
                {cert.tags.map((tag) => (
                  <span key={tag} className="stack-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between">
                {cert.assetType === 'image' ? (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    <Eye size={14} />
                    <span>View Certificate</span>
                  </button>
                ) : (
                  <a
                    href={cert.assetPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    <ExternalLink size={14} />
                    <span>Open PDF</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {previewCert && previewCert.assetType === 'image' && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
          onClick={() => setPreviewCert(null)}
        >
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 pb-3 mb-3 border-b border-[var(--border)]">
              <div>
                <div className="text-xs font-semibold text-[var(--accent)]">{previewCert.issuer}</div>
                <h4 className="text-base font-bold text-[var(--text-primary)]">{previewCert.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="p-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--text-sec)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>
            <div className="rounded-[var(--radius-sm)] overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)]">
              <img
                src={previewCert.assetPath}
                alt={previewCert.title}
                className="w-full max-h-[72vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
