import { useState, useRef } from 'react';
import { Award, Code, Cpu, CheckSquare, Layout, Database, Shield, ChevronRight, Mail, Github, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO, STATS, FEATURES, TIMELINE, GALLERY, TESTIMONIALS } from '../data/portfolio';

const ICON_MAP = { award: Award, code: Code, cpu: Cpu, 'check-square': CheckSquare, layout: Layout, database: Database, shield: Shield };

function SectionBadge({ children }) {
  return (
    <span className="section-badge">
      <span style={{ color: '#42b883' }}>●</span> {children}
    </span>
  );
}

// ── Hero ──────────────────────────────────────────────────
function HeroSection({ onNavigate }) {
  return (
    <section className="relative py-20 px-8 rounded-2xl overflow-hidden glass-card border-0 animate-fade-up"
      style={{ background: 'linear-gradient(135deg, rgba(26,26,46,0.95) 0%, rgba(19,19,31,0.98) 100%)' }}>
      
      {/* Glow orbs */}
      <div className="orb orb-green" style={{ width: 420, height: 420, top: -80, right: -60, opacity: 0.6 }} />
      <div className="orb orb-blue"  style={{ width: 300, height: 300, bottom: -60, left: -40, opacity: 0.5 }} />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <SectionBadge>CS Graduate · Open to Hire</SectionBadge>
          <h1 className="font-space font-extrabold text-3xl md:text-5xl leading-tight tracking-tight"
            style={{ color: '#f0f0f8' }}>
            {PORTFOLIO.tagline.split('&').map((part, i) => (
              <span key={i}>
                {i > 0 && <span className="text-gradient"> &amp;</span>}
                {i === 0 ? part : part}
              </span>
            ))}
          </h1>
          <p className="text-sm leading-relaxed max-w-xl" style={{ color: 'rgba(240,240,248,0.65)' }}>
            {PORTFOLIO.bio}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              id="btn-explore-projects"
              onClick={() => { confetti({ particleCount: 100, spread: 75, origin: { y: 0.6 }, colors: ['#42b883', '#35a472', '#86efac'] }); onNavigate('projects'); }}
              className="btn-vue px-6 py-3 rounded-xl text-xs uppercase tracking-wider">
              Explore Projects
            </button>
            <button
              id="btn-launch-terminal"
              onClick={() => onNavigate('playground')}
              className="btn-vue-outline px-6 py-3 rounded-xl text-xs uppercase tracking-wider">
              Launch Terminal
            </button>
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-2 pt-2">
            <span className="w-2 h-2 rounded-full animate-glow" style={{ background: '#42b883' }} />
            <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'rgba(66,184,131,0.8)' }}>
              {PORTFOLIO.status}
            </span>
          </div>
        </div>

        {/* Right — Hero Image */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-sm aspect-square">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-2xl animate-glow"
              style={{ background: 'linear-gradient(135deg, rgba(66,184,131,0.2), rgba(53,164,114,0.1))', filter: 'blur(1px)' }} />
            <div className="relative w-full h-full rounded-2xl overflow-hidden border"
              style={{ borderColor: 'rgba(66,184,131,0.25)' }}>
              <img
                src={PORTFOLIO.heroImage}
                alt="Alex.Dev developer workspace"
                className="w-full h-full object-cover animate-float"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(13,13,26,0.7) 0%, transparent 60%)' }} />
              {/* Code badge */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl"
                style={{ background: 'rgba(13,13,26,0.85)', border: '1px solid rgba(66,184,131,0.2)', backdropFilter: 'blur(8px)' }}>
                <p className="font-mono text-[9px] uppercase tracking-wider mb-1" style={{ color: '#42b883' }}>// current.status</p>
                <p className="font-mono text-[10px]" style={{ color: '#f0f0f8' }}>
                  <span style={{ color: '#42b883' }}>const</span> role = <span style={{ color: '#86efac' }}>"Junior SWE"</span>;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Stats ────────────────────────────────────────────────
function StatsSection() {
  return (
    <section className="py-14 px-8 rounded-2xl glass-card animate-fade-up delay-100">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <SectionBadge>Metrics</SectionBadge>
          <h2 className="font-space font-extrabold text-2xl md:text-3xl tracking-tight" style={{ color: '#f0f0f8' }}>
            Academic & Programming Rigor
          </h2>
          <p className="text-xs max-w-md mx-auto" style={{ color: 'rgba(240,240,248,0.5)' }}>
            Quantitative metrics demonstrating a strong foundation in computational theory and practical software development.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => {
            const Icon = ICON_MAP[s.icon];
            return (
              <div key={i} className="glass-card p-5 rounded-xl flex flex-col items-center text-center space-y-2 group cursor-default"
                style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                  style={{ background: 'rgba(66,184,131,0.12)', border: '1px solid rgba(66,184,131,0.2)' }}>
                  {Icon && <Icon size={18} style={{ color: '#42b883' }} />}
                </div>
                <span className="font-space font-extrabold text-xl md:text-2xl text-gradient">{s.value}</span>
                <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: 'rgba(240,240,248,0.45)' }}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Features ─────────────────────────────────────────────
function FeaturesSection() {
  return (
    <section className="py-14 px-8 rounded-2xl glass-card animate-fade-up delay-200">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <SectionBadge>Competencies</SectionBadge>
          <h2 className="font-space font-extrabold text-2xl md:text-3xl tracking-tight" style={{ color: '#f0f0f8' }}>
            Technical Competencies & Tools
          </h2>
          <p className="text-xs max-w-md mx-auto" style={{ color: 'rgba(240,240,248,0.5)' }}>
            Hands-on practical development skills honed through intensive lab sessions, custom API development, and software design.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = ICON_MAP[f.icon];
            return (
              <div key={i} className="glass-card p-6 rounded-xl flex flex-col space-y-4 group">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                  style={{ background: 'rgba(66,184,131,0.1)', border: '1px solid rgba(66,184,131,0.2)' }}>
                  {Icon && <Icon size={20} style={{ color: '#42b883' }} />}
                </div>
                <div className="space-y-2">
                  <h3 className="font-space font-bold text-sm" style={{ color: '#f0f0f8' }}>{f.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(240,240,248,0.55)' }}>{f.desc}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {f.tags.map((tag, ti) => (
                    <span key={ti} className="font-mono text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider"
                      style={{ background: 'rgba(66,184,131,0.08)', color: '#42b883', border: '1px solid rgba(66,184,131,0.15)' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Timeline ─────────────────────────────────────────────
function TimelineSection() {
  return (
    <section className="py-14 px-8 rounded-2xl glass-card animate-fade-up delay-200">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <SectionBadge>Journey</SectionBadge>
          <h2 className="font-space font-extrabold text-2xl md:text-3xl tracking-tight" style={{ color: '#f0f0f8' }}>
            Academic & Professional Timeline
          </h2>
          <p className="text-xs" style={{ color: 'rgba(240,240,248,0.5)' }}>
            Milestones showing the path from theoretical algorithms to modern real-world deployments.
          </p>
        </div>
        <div className="relative pl-8 timeline-line space-y-6">
          {TIMELINE.map((item, i) => (
            <div key={i} className="relative group">
              {/* Dot */}
              <div className="timeline-dot absolute -left-[21px] top-4 w-4 h-4 rounded-full group-hover:bg-[#42b883]" />
              <div className="glass-card p-5 rounded-xl ml-2 group-hover:border-[rgba(66,184,131,0.35)]">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                    style={{ background: 'rgba(66,184,131,0.12)', color: '#42b883', border: '1px solid rgba(66,184,131,0.2)' }}>
                    {item.step}
                  </span>
                  <span className="font-mono text-[9px]" style={{ color: 'rgba(240,240,248,0.35)' }}>{item.year}</span>
                </div>
                <h3 className="font-space font-bold text-sm mb-1" style={{ color: '#f0f0f8' }}>{item.title}</h3>
                <p className="text-[11px] leading-relaxed" style={{ color: 'rgba(240,240,248,0.5)' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Gallery ──────────────────────────────────────────────
function GallerySection() {
  return (
    <section className="py-14 px-8 rounded-2xl glass-card animate-fade-up delay-300">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <SectionBadge>Showcase</SectionBadge>
          <h2 className="font-space font-extrabold text-2xl md:text-3xl tracking-tight" style={{ color: '#f0f0f8' }}>
            Selected Capstone Engineering Projects
          </h2>
          <p className="text-xs" style={{ color: 'rgba(240,240,248,0.5)' }}>
            Direct visual inspect of key systems built and maintained in my developer workspace.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY.map((item, i) => (
            <div key={i} className="project-card group relative overflow-hidden aspect-square rounded-xl cursor-pointer"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500"
              />
              <div className="project-overlay absolute inset-0 flex flex-col justify-end p-3">
                <h4 className="font-space font-bold text-xs" style={{ color: '#f0f0f8' }}>{item.title}</h4>
                <p className="text-[9px] mt-0.5" style={{ color: '#42b883' }}>{item.tech}</p>
              </div>
              {/* Hover teal border glow */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: 'inset 0 0 0 1px rgba(66,184,131,0.4)' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ─────────────────────────────────────────
function TestimonialsSection() {
  return (
    <section className="py-14 px-8 rounded-2xl glass-card animate-fade-up delay-300">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <SectionBadge>Social Proof</SectionBadge>
          <h2 className="font-space font-extrabold text-2xl md:text-3xl tracking-tight" style={{ color: '#f0f0f8' }}>
            Endorsements & Recommendations
          </h2>
          <p className="text-xs" style={{ color: 'rgba(240,240,248,0.5)' }}>
            Honest reviews from university professors and industry supervisors.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="glass-card p-6 rounded-xl flex flex-col justify-between space-y-4 group">
              {/* Quote mark */}
              <div className="font-space text-5xl font-extrabold leading-none -mt-2" style={{ color: 'rgba(66,184,131,0.15)' }}>"</div>
              <p className="text-sm italic leading-relaxed -mt-4" style={{ color: 'rgba(240,240,248,0.7)' }}>{t.quote}</p>
              <div className="flex items-center gap-3 pt-3"
                style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-space font-extrabold text-sm shrink-0"
                  style={{ background: 'rgba(66,184,131,0.15)', color: '#42b883', border: '1px solid rgba(66,184,131,0.25)' }}>
                  {t.initial}
                </div>
                <div>
                  <h4 className="font-space font-bold text-xs" style={{ color: '#f0f0f8' }}>{t.name}</h4>
                  <p className="text-[9px] mt-0.5" style={{ color: 'rgba(240,240,248,0.4)' }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#42b883', '#35a472', '#86efac', '#f0f0f8'] });
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="py-14 px-8 rounded-2xl glass-card animate-fade-up delay-400">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left */}
        <div className="space-y-4">
          <SectionBadge>Get In Touch</SectionBadge>
          <h2 className="font-space font-extrabold text-2xl md:text-3xl tracking-tight" style={{ color: '#f0f0f8' }}>
            Let's collaborate on future codebases
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,240,248,0.55)' }}>
            I am actively seeking full-time Graduate or Junior Software Engineer roles. Drop a line to discuss roles, test assignments, or schedule interviews!
          </p>
          <div className="space-y-3 pt-2">
            <a href={`mailto:${PORTFOLIO.email}`}
              className="flex items-center gap-3 text-xs group"
              style={{ color: 'rgba(240,240,248,0.6)' }}>
              <Mail size={14} style={{ color: '#42b883' }} />
              <span className="group-hover:underline" style={{ color: '#42b883' }}>{PORTFOLIO.email}</span>
            </a>
            <a href={`https://${PORTFOLIO.github}`} target="_blank" rel="noreferrer"
              className="flex items-center gap-3 text-xs group"
              style={{ color: 'rgba(240,240,248,0.6)' }}>
              <Github size={14} style={{ color: '#42b883' }} />
              <span className="group-hover:underline" style={{ color: '#42b883' }}>{PORTFOLIO.github}</span>
            </a>
          </div>
        </div>

        {/* Right — Form */}
        <div className="p-6 rounded-xl space-y-3"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
          {sent ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
                style={{ background: 'rgba(66,184,131,0.15)', border: '1px solid rgba(66,184,131,0.3)' }}>
                <ChevronRight size={20} style={{ color: '#42b883' }} />
              </div>
              <p className="font-space font-bold text-sm" style={{ color: '#42b883' }}>Message received!</p>
              <p className="text-xs" style={{ color: 'rgba(240,240,248,0.5)' }}>We'll follow up within 12 minutes.</p>
            </div>
          ) : (
            <>
              <input
                id="contact-name"
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="input-dark"
              />
              <input
                id="contact-email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="input-dark"
              />
              <textarea
                id="contact-message"
                rows={3}
                placeholder="Your inquiry..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="input-dark resize-none"
              />
              <button
                id="btn-contact-submit"
                onClick={handleSubmit}
                className="btn-vue w-full py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2">
                <Send size={12} />
                Initiate Chat
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Main OverviewPage ─────────────────────────────────────
export default function OverviewPage({ onNavigate }) {
  return (
    <div className="space-y-5">
      <HeroSection onNavigate={onNavigate} />
      <StatsSection />
      <FeaturesSection />
      <TimelineSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
