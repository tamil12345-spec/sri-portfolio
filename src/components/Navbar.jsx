import { Terminal } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home',       label: 'Overview' },
  { id: 'projects',   label: 'Academic Projects' },
  { id: 'playground', label: 'Developer Terminal' },
  { id: 'quiz',       label: 'Skill Challenge' },
];

export default function Navbar({ activePage, onNavigate }) {
  return (
    <header className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b border-white/[0.06]"
      style={{ background: 'rgba(13, 13, 26, 0.92)', backdropFilter: 'blur(16px)' }}>

      {/* ── Logo ── */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #42b883, #35a472)', boxShadow: '0 0 18px rgba(66,184,131,0.35)' }}>
          <Terminal size={16} color="#0d0d1a" strokeWidth={2.5} />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="font-space font-extrabold text-sm tracking-widest uppercase"
            style={{ color: '#f0f0f8' }}>Alex.Dev</span>
          <span className="font-mono text-[9px] tracking-widest uppercase"
            style={{ color: '#42b883' }}>Portfolio v2.0</span>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="hidden md:flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            id={`btn-${item.id}`}
            onClick={() => onNavigate(item.id)}
            className={`px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-200 ${
              activePage === item.id
                ? 'nav-active'
                : 'text-white/40 hover:text-white/80 hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* ── Mobile Nav ── */}
      <div className="flex md:hidden items-center gap-2 overflow-x-auto">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`px-2.5 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
              activePage === item.id
                ? 'nav-active'
                : 'text-white/40 hover:text-white/80'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* ── CTA ── */}
      <button
        id="btn-hire"
        onClick={() => onNavigate('quiz')}
        className="btn-vue hidden sm:block px-4 py-2 rounded-xl text-[11px] uppercase tracking-wider ml-4"
      >
        Hire Alex
      </button>
    </header>
  );
}
