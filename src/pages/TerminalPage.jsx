import { useState, useRef, useEffect } from 'react';
import { TERMINAL_COMMANDS, JOKES, PORTFOLIO } from '../data/portfolio';

function renderSkillBar(label, pct) {
  const filled = Math.round(pct / 5);
  const empty  = 20 - filled;
  return (
    <div key={label} className="font-mono text-[10px]" style={{ color: '#42b883' }}>
      {label} [<span style={{ color: '#86efac' }}>{'='.repeat(filled)}</span>
      {'·'.repeat(empty)}] {pct}%
    </div>
  );
}

function renderCommandOutput(cmd) {
  const data = TERMINAL_COMMANDS[cmd];
  if (!data) return null;

  return (
    <div className="mt-1 space-y-1.5">
      {data.lines.map((line, i) => {
        if (line.type === 'label') return (
          <p key={i} style={{ color: '#42b883' }}>{line.text}</p>
        );
        if (line.type === 'highlight') return (
          <p key={i} className="font-bold" style={{ color: '#86efac' }}>{line.text}</p>
        );
        if (line.type === 'cmd') return (
          <p key={i} style={{ color: 'rgba(240,240,248,0.75)' }}>
            <span className="font-bold" style={{ color: '#42b883' }}>{line.cmd}</span>
            {line.desc}
          </p>
        );
        if (line.type === 'skill') return renderSkillBar(line.label, line.bar);
        return <p key={i} style={{ color: 'rgba(240,240,248,0.7)' }}>{line.text}</p>;
      })}
    </div>
  );
}

export default function TerminalPage() {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [history]);

  // Auto-focus on mount
  useEffect(() => { inputRef.current?.focus(); }, []);

  const handleKeyDown = (e) => {
    if (e.key !== 'Enter') return;
    const cmd = input.trim().toLowerCase();
    setInput('');

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let output = null;

    if (TERMINAL_COMMANDS[cmd]) {
      output = renderCommandOutput(cmd);
    } else if (cmd === 'joke') {
      const joke = JOKES[Math.floor(Math.random() * JOKES.length)];
      output = <p style={{ color: '#fbbf24' }}>😄 {joke}</p>;
    } else if (cmd === '') {
      return;
    } else {
      output = (
        <p style={{ color: '#f87171' }}>
          Command not found: <span className="font-bold">{cmd}</span>.
          Type <span style={{ color: '#42b883' }}>help</span> to view all commands.
        </p>
      );
    }

    setHistory(prev => [...prev, { cmd, output }]);
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-up">
      <div className="rounded-2xl overflow-hidden flex flex-col min-h-[520px] terminal-glow"
        style={{ background: '#07070e', border: '1px solid rgba(66,184,131,0.2)' }}>

        {/* Mac bar */}
        <div className="px-5 py-3 flex items-center justify-between shrink-0"
          style={{ background: '#0f0f1c', borderBottom: '1px solid rgba(66,184,131,0.1)' }}>
          <div className="flex items-center gap-2">
            <div className="mac-dot-red" />
            <div className="mac-dot-yellow" />
            <div className="mac-dot-green" />
            <span className="font-mono text-[10px] ml-3" style={{ color: 'rgba(240,240,248,0.45)' }}>
              guest@alex-dev:~ (ssh)
            </span>
          </div>
          <span className="font-mono text-[9px] font-semibold" style={{ color: '#42b883' }}>
            interactive connection established
          </span>
        </div>

        {/* Body */}
        <div ref={bodyRef} className="p-5 font-mono text-[11px] flex-grow overflow-y-auto max-h-[400px] text-left leading-relaxed space-y-4 cursor-text"
          onClick={() => inputRef.current?.focus()}>
          {/* Welcome */}
          <div>
            <p className="font-bold" style={{ color: '#42b883' }}>Welcome to Alex's Developer Shell & Interactive Resume!</p>
            <p style={{ color: 'rgba(240,240,248,0.5)' }}>
              Type <span className="font-bold" style={{ color: '#42b883' }}>help</span> to list available commands.
            </p>
          </div>

          {/* History */}
          {history.map((entry, i) => (
            <div key={i} className="space-y-1.5">
              <div style={{ color: 'rgba(240,240,248,0.5)' }}>
                <span style={{ color: '#42b883' }}>guest@alex-dev:~$</span>{' '}
                <span style={{ color: '#f0f0f8' }}>{entry.cmd}</span>
              </div>
              <div>{entry.output}</div>
            </div>
          ))}

          {/* Cursor line — always rendered */}
          <div className="flex items-center gap-2">
            <span style={{ color: '#42b883' }}>guest@alex-dev:~$</span>
            <span style={{ color: '#42b883', minWidth: 4 }}>
              {input}
            </span>
            <span className="animate-blink-cur" style={{ color: '#42b883' }}>▊</span>
          </div>
        </div>

        {/* Input */}
        <div className="px-5 py-3 flex items-center gap-2 shrink-0"
          style={{ background: '#0f0f1c', borderTop: '1px solid rgba(66,184,131,0.1)' }}>
          <span className="font-mono text-xs shrink-0" style={{ color: '#42b883' }}>guest@alex-dev:~$</span>
          <input
            ref={inputRef}
            id="terminal-input"
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type help and press Enter..."
            autoComplete="off"
            spellCheck={false}
            className="flex-grow bg-transparent border-none outline-none text-xs font-mono"
            style={{ color: '#42b883' }}
          />
        </div>
      </div>

      {/* Quick command chips */}
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {['help', 'about', 'skills', 'projects', 'contact', 'joke', 'clear'].map(cmd => (
          <button
            key={cmd}
            onClick={() => {
              if (cmd === 'clear') { setHistory([]); return; }
              const joke = cmd === 'joke' ? JOKES[Math.floor(Math.random() * JOKES.length)] : null;
              const output = joke
                ? <p style={{ color: '#fbbf24' }}>😄 {joke}</p>
                : renderCommandOutput(cmd);
              if (output) setHistory(prev => [...prev, { cmd, output }]);
            }}
            className="font-mono text-[9px] px-3 py-1 rounded-full uppercase tracking-wider transition-all"
            style={{ background: 'rgba(66,184,131,0.08)', color: '#42b883', border: '1px solid rgba(66,184,131,0.2)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(66,184,131,0.18)'; e.currentTarget.style.boxShadow = '0 0 10px rgba(66,184,131,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(66,184,131,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}>
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
