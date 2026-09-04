import { useState } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ChevronRight, Award, Code2, ExternalLink, Download } from 'lucide-react';
import { PERSON, SKILLS, PROJECTS, EDUCATION, CERTIFICATIONS, STRENGTHS, LANGUAGES } from './data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const CAT_COLORS = {
  Frontend: { bg: '#e8f5ff', text: '#2563eb', border: '#bfdbfe' },
  Backend: { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
  Database: { bg: '#fdf4ff', text: '#9333ea', border: '#e9d5ff' },
  Tools: { bg: '#fff7ed', text: '#ea580c', border: '#fed7aa' },
  Concepts: { bg: '#fdf2f8', text: '#db2777', border: '#fbcfe8' },
};

function scrollTo(e, href) {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
}

function SectionHeading({ badge, title }) {
  return (
    <div className="mb-8">
      <span className="section-badge">{badge}</span>
      <h2 className="font-space font-extrabold text-2xl mt-3" style={{ color: '#0f172a' }}>
        {title}
      </h2>
    </div>
  );
}

function Navbar() {
  return (
    <header style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(0,0,0,0.07)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="max-w-5xl mx-auto px-5 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#2da870,#1c7a56)' }}>
            <Code2 size={14} color="#fff" strokeWidth={2.5} />
          </div>
          <div>
            <p className="font-space font-bold text-sm leading-tight" style={{ color: '#0f172a' }}>Sri Tamilarasi</p>
            <p className="font-mono text-[9px] leading-tight" style={{ color: '#2da870' }}>MERN Stack Developer</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={e => scrollTo(e, l.href)}
              className="px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider transition-all"
              style={{ color: '#64748b' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#2da870'; e.currentTarget.style.background = 'rgba(45,168,112,0.07)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'transparent'; }}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href={`mailto:${PERSON.email}`} className="btn-primary hidden sm:inline-flex" style={{ padding: '8px 18px' }}>
          Hire Me
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="about" style={{ background: '#fff', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
      <div className="max-w-5xl mx-auto px-5 py-20 flex flex-col sm:flex-row gap-10 items-start">
        <img
          src={PERSON.photoUrl}
          alt={PERSON.name}
          width={160}
          height={160}
          className="w-82 h-82 sm:w-40 sm:h-40 rounded-2xl object-cover shrink-0 bg-gray-100"
          style={{ border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 8px 24px rgba(15,23,42,0.08)' }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
            style={{ background: '#f0fdf4', border: '1px solid #86efac', color: '#16a34a', fontSize: '0.68rem', fontFamily: 'JetBrains Mono', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            Open to Work · Fresher
          </div>

          <h1 className="font-space font-extrabold leading-tight mb-2 animate-fade-up"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', color: '#0f172a' }}>
            {PERSON.name}
          </h1>

          <p className="font-space font-semibold text-lg mb-1 animate-fade-up delay-1" style={{ color: '#2da870' }}>
            {PERSON.title}
          </p>
          <p className="text-sm mb-5 animate-fade-up delay-1" style={{ color: '#94a3b8' }}>
            {PERSON.subtitle}
          </p>

          <p className="text-sm leading-relaxed max-w-2xl mb-8 animate-fade-up delay-2" style={{ color: '#475569' }}>
            {PERSON.summary}
          </p>

          <div className="flex flex-wrap gap-2.5 mb-8 animate-fade-up delay-2">
            <a href={`tel:${PERSON.phone}`} className="contact-chip"><Phone size={12} /> {PERSON.phone}</a>
            <a href={`mailto:${PERSON.email}`} className="contact-chip"><Mail size={12} /> {PERSON.email}</a>
            <a href={PERSON.githubUrl} target="_blank" rel="noreferrer" className="contact-chip"><Github size={12} /> {PERSON.github}</a>
            <a href={PERSON.linkedinUrl} target="_blank" rel="noreferrer" className="contact-chip"><Linkedin size={12} /> {PERSON.linkedin}</a>
            <span className="contact-chip" style={{ cursor: 'default' }}><MapPin size={12} /> {PERSON.location}</span>
          </div>

          <div className="flex flex-wrap gap-3 animate-fade-up delay-3">
            <a href="#projects" onClick={e => scrollTo(e, '#projects')} className="btn-primary">
              View Projects
            </a>
            {PERSON.resumeUrl && (
              <a href={PERSON.resumeUrl} download className="btn-primary" style={{ background: '#0f172a' }}>
                <Download size={14} /> Download Resume
              </a>
            )}
            <a href={PERSON.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github size={14} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ background: '#f5f7fa' }}>
      <div className="max-w-5xl mx-auto px-5 py-16">
        <SectionHeading badge="What I Know" title="Technical Skills" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((cat, i) => {
            const c = CAT_COLORS[cat.category] || CAT_COLORS.Frontend;
            return (
              <div key={i} className="card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-6 rounded-full" style={{ background: c.text }} />
                  <p className="font-space font-bold text-xs uppercase tracking-wider" style={{ color: c.text }}>
                    {cat.category}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item, j) => (
                    <span key={j} className="tag"
                      style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}>
                      {item}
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

function ProjectCard({ p }) {
  return (
    <div className="card p-5 flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-space font-bold text-sm leading-snug" style={{ color: '#0f172a' }}>
          {p.title}
        </h3>
        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            title="View live site"
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all"
            style={{ background: 'rgba(45,168,112,0.1)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(45,168,112,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(45,168,112,0.1)'; }}>
            <ExternalLink size={12} style={{ color: '#2da870' }} />
          </a>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {p.stack.map((t, j) => (
          <span key={j} className="tag"
            style={{ background: 'rgba(45,168,112,0.08)', color: '#1c7a56', border: '1px solid rgba(45,168,112,0.2)' }}>
            {t}
          </span>
        ))}
      </div>

      <ul className="space-y-1.5 flex-grow">
        {p.bullets.map((b, j) => (
          <li key={j} className="flex items-start gap-2 text-xs leading-relaxed" style={{ color: '#475569' }}>
            <ChevronRight size={11} className="shrink-0 mt-0.5" style={{ color: '#2da870' }} />
            {b}
          </li>
        ))}
      </ul>

      <div className="flex gap-2 mt-4 pt-4 flex-wrap" style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
        {p.githubFrontend && (
          <a
            href={p.githubFrontend}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-semibold transition-all"
            style={{ background: '#f1f5f9', color: '#334155', border: '1px solid #e2e8f0', minWidth: 100 }}
            onMouseEnter={e => { e.currentTarget.style.background = '#e2e8f0'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#f1f5f9'; }}>
            <Github size={12} /> Frontend
          </a>
        )}
        {p.githubBackend && (
          <a
            href={p.githubBackend}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-semibold transition-all"
            style={{ background: '#f1f5f9', color: '#334155', border: '1px solid #e2e8f0', minWidth: 100 }}
            onMouseEnter={e => { e.currentTarget.style.background = '#e2e8f0'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#f1f5f9'; }}>
            <Github size={12} /> Backend
          </a>
        )}
        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-semibold transition-all"
            style={{ background: 'rgba(45,168,112,0.1)', color: '#1c7a56', border: '1px solid rgba(45,168,112,0.2)', minWidth: 100 }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(45,168,112,0.18)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(45,168,112,0.1)'; }}>
            <ExternalLink size={12} /> Live Site
          </a>
        )}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ background: '#fff' }}>
      <div className="max-w-5xl mx-auto px-5 py-16">
        <SectionHeading badge="What I Built" title="MERN Stack Projects" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PROJECTS.map((p, i) => <ProjectCard key={p.id || i} p={p} />)}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" style={{ background: '#f5f7fa' }}>
      <div className="max-w-5xl mx-auto px-5 py-16">
        <SectionHeading badge="My Background" title="Education & Certification" />

        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <p className="font-space font-bold text-xs uppercase tracking-wider mb-4" style={{ color: '#94a3b8' }}>
              Academic
            </p>
            <div className="space-y-3">
              {EDUCATION.map((e, i) => (
                <div key={i} className="card p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-space font-bold text-sm" style={{ color: '#0f172a' }}>{e.degree}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{e.institution}</p>
                  </div>
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-full shrink-0"
                    style={{ background: 'rgba(45,168,112,0.1)', color: '#2da870', border: '1px solid rgba(45,168,112,0.2)' }}>
                    {e.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-space font-bold text-xs uppercase tracking-wider mb-4" style={{ color: '#94a3b8' }}>
              Certification{CERTIFICATIONS.length > 1 ? 's' : ''}
            </p>
            <div className="space-y-3">
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="cert-card flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(45,168,112,0.15)' }}>
                    <Award size={22} style={{ color: '#2da870' }} />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest mb-1.5" style={{ color: '#2da870' }}>
                      {cert.year}
                    </p>
                    <h3 className="font-space font-bold text-sm mb-1" style={{ color: '#0f172a' }}>
                      {cert.title}
                    </h3>
                    <p className="text-xs" style={{ color: '#64748b' }}>{cert.issuer}</p>
                    {cert.credentialUrl && (
                      <a href={cert.credentialUrl} target="_blank" rel="noreferrer"
                        className="text-xs font-semibold mt-1.5 inline-block" style={{ color: '#2da870' }}>
                        View Certificate →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState('idle');

  const encode = (data) =>
    Object.keys(data).map(k => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`).join('&');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const form = e.target;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...data }),
      });
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
    fontSize: '0.8rem',
    color: '#0f172a',
    outline: 'none',
  };

  return (
    <form name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit} className="card p-5 space-y-3">
      <input type="hidden" name="form-name" value="contact" />
      <div>
        <label className="font-space font-bold text-xs uppercase tracking-wider mb-1.5 block" style={{ color: '#94a3b8' }}>
          Name
        </label>
        <input name="name" type="text" required style={inputStyle}
          onFocus={e => e.target.style.border = '1px solid #2da870'}
          onBlur={e => e.target.style.border = '1px solid #e2e8f0'} />
      </div>
      <div>
        <label className="font-space font-bold text-xs uppercase tracking-wider mb-1.5 block" style={{ color: '#94a3b8' }}>
          Email
        </label>
        <input name="email" type="email" required style={inputStyle}
          onFocus={e => e.target.style.border = '1px solid #2da870'}
          onBlur={e => e.target.style.border = '1px solid #e2e8f0'} />
      </div>
      <div>
        <label className="font-space font-bold text-xs uppercase tracking-wider mb-1.5 block" style={{ color: '#94a3b8' }}>
          Message
        </label>
        <textarea name="message" rows={4} required style={{ ...inputStyle, resize: 'vertical' }}
          onFocus={e => e.target.style.border = '1px solid #2da870'}
          onBlur={e => e.target.style.border = '1px solid #e2e8f0'} />
      </div>
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full justify-center" style={{ opacity: status === 'sending' ? 0.6 : 1 }}>
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
      {status === 'sent' && <p className="text-xs font-semibold" style={{ color: '#16a34a' }}>Message sent — thank you!</p>}
      {status === 'error' && <p className="text-xs font-semibold" style={{ color: '#dc2626' }}>Something went wrong — please email me directly.</p>}
    </form>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ background: '#fff' }}>
      <div className="max-w-5xl mx-auto px-5 py-16">
        <SectionHeading badge="Let's Talk" title="Get In Touch" />

        <div className="grid sm:grid-cols-2 gap-6">
          <ContactForm />

          <div className="space-y-4">
            <div className="card p-5">
              <p className="font-space font-bold text-xs uppercase tracking-wider mb-3" style={{ color: '#94a3b8' }}>
                Reach Me Directly
              </p>
              <div className="space-y-3">
                {[
                  { icon: <Mail size={14} />, label: PERSON.email, href: `mailto:${PERSON.email}` },
                  { icon: <Phone size={14} />, label: PERSON.phone, href: `tel:${PERSON.phone}` },
                  { icon: <Github size={14} />, label: PERSON.github, href: PERSON.githubUrl, external: true },
                  { icon: <Linkedin size={14} />, label: PERSON.linkedin, href: PERSON.linkedinUrl, external: true },
                ].map((item, i) => (
                  <a key={i} href={item.href} target={item.external ? '_blank' : undefined} rel="noreferrer"
                    className="flex items-center gap-3 text-xs group w-fit font-semibold"
                    style={{ color: '#475569', textDecoration: 'none' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#2da870'}
                    onMouseLeave={e => e.currentTarget.style.color = '#475569'}>
                    <span style={{ color: '#2da870' }}>{item.icon}</span>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <p className="font-space font-bold text-xs uppercase tracking-wider mb-3" style={{ color: '#94a3b8' }}>
                Strengths
              </p>
              <div className="flex flex-wrap gap-2">
                {STRENGTHS.map((s, i) => (
                  <span key={i} className="tag"
                    style={{ background: 'rgba(45,168,112,0.08)', color: '#1c7a56', border: '1px solid rgba(45,168,112,0.2)' }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="card p-5">
              <p className="font-space font-bold text-xs uppercase tracking-wider mb-3" style={{ color: '#94a3b8' }}>
                Languages
              </p>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((l, i) => (
                  <span key={i} className="tag"
                    style={{ background: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0' }}>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: '#f8fafc', borderTop: '1px solid rgba(0,0,0,0.06)', padding: '24px 20px', textAlign: 'center' }}>
      <p style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
        © 2025 T. Sri Tamilarasi · MERN Stack Developer · Built with React & Vite
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: '#f5f7fa' }}>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}