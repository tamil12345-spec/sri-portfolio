import { useState, useEffect, useRef } from 'react';
import { X, Folder, Cpu, Globe, Bot, Github, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const CATEGORIES = [
  { id: 'all',     label: 'All Projects', icon: Folder },
  { id: 'web',     label: 'Web Apps',     icon: Globe },
  { id: 'systems', label: 'Systems',      icon: Cpu },
  { id: 'ai',      label: 'AI & ML',      icon: Bot },
];

// ── Demo Modal ────────────────────────────────────────────
function DemoModal({ project, onClose }) {
  const [logs, setLogs] = useState([]);
  const logRef = useRef(null);
  const intervalRef = useRef(null);
  const demoLogs = project.demoLogs && project.demoLogs.length ? project.demoLogs : project.bullets;

  useEffect(() => {
    setLogs([]);
    let idx = 0;
    intervalRef.current = setInterval(() => {
      if (idx < demoLogs.length) {
        setLogs(prev => [...prev, demoLogs[idx]]);
        idx++;
      } else {
        clearInterval(intervalRef.current);
      }
    }, 700);
    return () => clearInterval(intervalRef.current);
  }, [project]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [logs]);

  return (
    <div className="modal-backdrop fixed inset-0 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl flex flex-col animate-fade-up"
        style={{ background: '#0a0a18', border: '1px solid rgba(66,184,131,0.2)', boxShadow: '0 0 60px rgba(66,184,131,0.1), 0 32px 64px rgba(0,0,0,0.6)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Mac header */}
        <div className="px-4 py-3 flex items-center justify-between"
          style={{ background: '#111122', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-2">
            <div className="mac-dot-red" />
            <div className="mac-dot-yellow" />
            <div className="mac-dot-green" />
            <span className="font-mono text-[10px] ml-2" style={{ color: 'rgba(240,240,248,0.5)' }}>
              {project.demoTitle || project.title}
            </span>
          </div>
          <button onClick={onClose} className="transition-colors" style={{ color: 'rgba(240,240,248,0.4)' }}
            onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,240,248,0.4)'}>
            <X size={14} />
          </button>
        </div>

        {/* Terminal body */}
        <div ref={logRef} className="p-5 font-mono text-[11px] space-y-2 max-h-72 overflow-y-auto text-left leading-relaxed"
          style={{ background: '#070710' }}>
          <div style={{ color: '#42b883' }} className="font-bold mb-3">
            $ ./run_demo.sh --project={project.id}
          </div>
          {logs.map((log, i) => (
            <div key={i} className="flex items-start gap-2 animate-fade-in"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '6px' }}>
              <span style={{ color: 'rgba(240,240,248,0.3)' }}>›</span>
              <span style={{ color: '#86efac' }}>{log}</span>
            </div>
          ))}
          {logs.length < demoLogs.length && (
            <span className="font-mono animate-blink-cur" style={{ color: '#42b883' }}>▊</span>
          )}
        </div>

        <div className="px-4 py-3 flex justify-end"
          style={{ background: '#111122', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <button onClick={onClose}
            className="btn-vue px-4 py-1.5 rounded-lg text-[10px] uppercase tracking-wider">
            Close Simulator
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Project Card ──────────────────────────────────────────
function ProjectCard({ project, onDemo }) {
  // stack can be an array (from your real data) or a string — handle both
  const stackList = Array.isArray(project.stack) ? project.stack : [project.stack].filter(Boolean);
  const hasLinks = project.github || project.link;

  return (
    <div className="glass-card rounded-xl overflow-hidden flex flex-col group"
      style={{ background: 'rgba(255,255,255,0.03)' }}>
      {/* Image (only if provided) */}
      {project.image && (
        <div className="h-44 relative overflow-hidden bg-slate-900">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,13,26,0.8) 0%, transparent 60%)' }} />
          {project.badge && (
            <span className="absolute top-3 right-3 font-mono text-[8px] font-bold px-2 py-0.5 rounded uppercase tracking-wider"
              style={{ background: 'rgba(66,184,131,0.85)', color: '#0d0d1a' }}>
              {project.badge}
            </span>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest" style={{ color: '#42b883' }}>
            {stackList.join(' · ')}
          </span>
          <h4 className="font-space font-bold text-sm" style={{ color: '#f0f0f8' }}>{project.title}</h4>

          {project.desc ? (
            <p className="text-[11px] leading-relaxed" style={{ color: 'rgba(240,240,248,0.5)' }}>{project.desc}</p>
          ) : project.bullets && (
            <ul className="text-[11px] leading-relaxed space-y-1 list-disc list-inside" style={{ color: 'rgba(240,240,248,0.5)' }}>
              {project.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          )}
        </div>

        {/* GitHub / Live link buttons — only render when present */}
        {hasLinks && (
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                style={{ background: 'rgba(255,255,255,0.05)', color: '#f0f0f8', border: '1px solid rgba(255,255,255,0.1)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
              >
                <Github size={11} /> Code
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                style={{ background: 'rgba(66,184,131,0.1)', color: '#42b883', border: '1px solid rgba(66,184,131,0.2)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(66,184,131,0.2)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(66,184,131,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(66,184,131,0.1)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <ExternalLink size={11} /> Live Site
              </a>
            )}
          </div>
        )}

        {/* Run Demo button — only render if there's something to animate */}
        {(project.demoLogs || project.bullets) && (
          <button
            id={`btn-demo-${project.id}`}
            onClick={() => onDemo(project)}
            className="w-full py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
            style={{ background: 'rgba(66,184,131,0.1)', color: '#42b883', border: '1px solid rgba(66,184,131,0.2)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(66,184,131,0.2)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(66,184,131,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(66,184,131,0.1)'; e.currentTarget.style.boxShadow = 'none'; }}>
            Run Live Demo
          </button>
        )}
      </div>
    </div>
  );
}

// ── Main ProjectsPage ─────────────────────────────────────
export default function ProjectsPage() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [demoProject, setDemoProject] = useState(null);

  const filtered = PROJECTS.filter(p => {
    const matchCat = category === 'all' || p.category === category;

    const q = search.toLowerCase();
    const stackList = Array.isArray(p.stack) ? p.stack : [p.stack].filter(Boolean);
    const tagList = p.tags && p.tags.length ? p.tags : stackList.map(s => s.toLowerCase());
    const descText = p.desc || (p.bullets ? p.bullets.join(' ') : '');

    const matchSearch =
      !q ||
      tagList.some(t => t.toLowerCase().includes(q)) ||
      p.title.toLowerCase().includes(q) ||
      descText.toLowerCase().includes(q);

    return matchCat && matchSearch;
  });

  return (
    <>
      <div className="space-y-6 animate-fade-up">
        {/* Header */}
        <div className="p-6 rounded-2xl"
          style={{ background: 'linear-gradient(135deg, #0f1a14 0%, #0d0d1a 100%)', border: '1px solid rgba(66,184,131,0.2)' }}>
          <span className="section-badge mb-3 inline-flex">Portfolio Labs</span>
          <h2 className="font-space font-extrabold text-2xl mb-1" style={{ color: '#f0f0f8' }}>
            Academic & Capstone Projects
          </h2>
          <p className="text-xs" style={{ color: 'rgba(240,240,248,0.5)' }}>
            Filter and inspect engineering artifacts and functional demos built during my coursework and personal research.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <input
            id="projectSearch"
            type="text"
            placeholder="Search tags, title, tech..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-dark w-full sm:w-72"
          />
          <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  id={`fresher-cat-${cat.id}`}
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                    category === cat.id
                      ? 'text-[#0d0d1a]'
                      : 'text-white/40 hover:text-white/70'
                  }`}
                  style={category === cat.id
                    ? { background: 'linear-gradient(135deg, #42b883, #35a472)', boxShadow: '0 0 12px rgba(66,184,131,0.3)' }
                    : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <Icon size={11} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div id="fresher-projects-grid" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-16 space-y-2">
              <p className="font-space font-bold text-sm" style={{ color: 'rgba(240,240,248,0.3)' }}>No matching projects found</p>
              <p className="text-xs" style={{ color: 'rgba(240,240,248,0.2)' }}>Try a different search or category filter</p>
            </div>
          ) : (
            filtered.map(p => (
              <ProjectCard key={p.id} project={p} onDemo={setDemoProject} />
            ))
          )}
        </div>
      </div>

      {/* Demo Modal */}
      {demoProject && <DemoModal project={demoProject} onClose={() => setDemoProject(null)} />}
    </>
  );
}