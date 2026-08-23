export default function Footer() {
  return (
    <footer className="mt-16 border-t shrink-0 px-6 py-8"
      style={{ background: 'rgba(10, 10, 20, 0.95)', borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="font-space font-extrabold text-sm uppercase tracking-widest"
            style={{ color: '#f0f0f8' }}>ALEX.DEV</span>
          <span className="font-mono text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider"
            style={{ background: 'rgba(66,184,131,0.1)', color: '#42b883', border: '1px solid rgba(66,184,131,0.2)' }}>
            v2.0.0
          </span>
        </div>
        <div className="text-center space-y-0.5">
          <p className="text-[10px]" style={{ color: 'rgba(240,240,248,0.35)' }}>
            © 2026 Alex.Dev. Built with React, Vite & Vue.js aesthetic.
          </p>
          <p className="text-[10px]" style={{ color: 'rgba(66,184,131,0.6)' }}>
            Graduating to build next-generation software.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a href="mailto:alex.dev.graduate@gmail.com"
            className="text-[10px] uppercase tracking-wider font-bold transition-colors"
            style={{ color: 'rgba(240,240,248,0.4)' }}
            onMouseEnter={e => e.target.style.color = '#42b883'}
            onMouseLeave={e => e.target.style.color = 'rgba(240,240,248,0.4)'}>
            Email
          </a>
          <a href="https://github.com/alex-dev-graduate" target="_blank" rel="noreferrer"
            className="text-[10px] uppercase tracking-wider font-bold transition-colors"
            style={{ color: 'rgba(240,240,248,0.4)' }}
            onMouseEnter={e => e.target.style.color = '#42b883'}
            onMouseLeave={e => e.target.style.color = 'rgba(240,240,248,0.4)'}>
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
