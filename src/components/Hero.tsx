import { useEffect, useRef } from 'react';
import { ArrowRight, Briefcase, GraduationCap, BookOpen, Trophy } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, EmailIcon } from './Icons';
import CountUp from './CountUp';
import Magnetic from './Magnetic';
import Sparkles from './Sparkles';
import HeroCanvas from './HeroCanvas';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mouse-x', `${x.toFixed(1)}%`);
      hero.style.setProperty('--mouse-y', `${y.toFixed(1)}%`);
    };

    hero.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Interactive Background Grid, Ambient Spotlight & Floating Dot Canvas */}
      <div className="hero-ambient-glow" aria-hidden="true" />
      <div className="hero-grid-pattern" aria-hidden="true" />
      <HeroCanvas />

      <div className="container">
        <div className="hero-content">
          {/* Status Pill with Josh Comeau Sparkles */}
          <Sparkles color="var(--accent)" className="self-start">
            <div className="hero-status-pill">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="status-beacon-pulse" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-[var(--text-sec)]">
                Bengaluru, India &bull; Open to Data &amp; Software Engineering Roles
              </span>
            </div>
          </Sparkles>

          {/* Main Headline */}
          <h1 className="hero-headline">
            Engineering cloud data lakehouses, AI-powered analytics, and resilient real-time systems.
          </h1>

          {/* Subtitle / Bio */}
          <p className="hero-bio">
            I'm <strong className="text-[var(--text-primary)]">Nandan K S</strong>, a Software &amp; Data Engineer and MCA graduate from{' '}
            <strong className="text-[var(--text-primary)]">CMR Institute of Technology, Bengaluru</strong> (8.84 CGPA). Hands-on experience building{' '}
            <strong className="text-[var(--text-primary)]">Azure Databricks &amp; Microsoft Fabric</strong> lakehouse pipelines,{' '}
            <strong className="text-[var(--text-primary)]">AI agents &amp; BI analytics</strong>, and low-latency{' '}
            <strong className="text-[var(--text-primary)]">React, Next.js &amp; WebRTC</strong> applications.
          </p>

          {/* Engineering Metrics Strip */}
          <div className="hero-stats-strip">
            <div className="stat-item">
              <div className="flex items-center gap-1.5 text-[var(--text-muted)] mb-1">
                <Briefcase size={14} className="text-[var(--accent)]" />
                <span className="stat-label">Industry</span>
              </div>
              <div className="stat-value">
                <CountUp end={2} duration={900} delay={400} /> Internships
              </div>
              <div className="stat-meta">Bandhan &bull; UnicornReady</div>
            </div>

            <div className="stat-item">
              <div className="flex items-center gap-1.5 text-[var(--text-muted)] mb-1">
                <GraduationCap size={14} className="text-[var(--accent)]" />
                <span className="stat-label">Academics</span>
              </div>
              <div className="stat-value">
                <CountUp end={8.84} decimals={2} duration={1300} delay={400} /> CGPA
              </div>
              <div className="stat-meta">MCA &bull; CMRIT Bengaluru</div>
            </div>

            <div className="stat-item">
              <div className="flex items-center gap-1.5 text-[var(--text-muted)] mb-1">
                <BookOpen size={14} className="text-[var(--accent)]" />
                <span className="stat-label">Research</span>
              </div>
              <div className="stat-value">
                <CountUp end={1} duration={800} delay={400} /> Publication
              </div>
              <div className="stat-meta">IJARETY (Impact: 8.152)</div>
            </div>

            <a href="#certifications" className="stat-item">
              <div className="flex items-center gap-1.5 text-[var(--text-muted)] mb-1">
                <Sparkles color="#f59e0b" className="inline-flex">
                  <Trophy size={14} className="text-[var(--accent)]" />
                </Sparkles>
                <span className="stat-label">Credentials</span>
              </div>
              <div className="stat-value">
                <CountUp end={12} duration={900} delay={400} />+ Verified
              </div>
              <div className="stat-meta">Microsoft Certified &bull; Databricks</div>
            </a>
          </div>

          {/* CTA Actions & Social Links */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="hero-actions mb-0">
              <Magnetic strength={0.28}>
                <a href="#projects" className="btn btn-primary">
                  <span>View Projects</span>
                  <ArrowRight size={15} />
                </a>
              </Magnetic>
              <Magnetic strength={0.28}>
                <a href="#experience" className="btn btn-outline">
                  Industry Experience
                </a>
              </Magnetic>
              <Magnetic strength={0.28}>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </Magnetic>
            </div>

            <div className="hero-socials sm:pl-3 sm:border-l sm:border-[var(--border)]">
              <Magnetic strength={0.4}>
                <a
                  href="https://github.com/Nandan-k-s-27"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
              </Magnetic>
              <Magnetic strength={0.4}>
                <a
                  href="https://www.linkedin.com/in/nandanks2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </Magnetic>
              <Magnetic strength={0.4}>
                <a
                  href="mailto:nandanks016@gmail.com"
                  className="social-btn"
                  aria-label="Send Email"
                  title="Email"
                >
                  <EmailIcon className="w-4 h-4" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* Organic Curved Wave Transition into About Section */}
      <div className="section-divider-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 64" fill="none" preserveAspectRatio="none" className="text-[var(--bg-secondary)]">
          <path
            d="M0,24 C240,56 480,8 720,32 C960,56 1200,16 1440,28 L1440,64 L0,64 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
