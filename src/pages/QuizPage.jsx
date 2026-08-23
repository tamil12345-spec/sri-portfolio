import { useState } from 'react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS } from '../data/quiz';

export default function QuizPage() {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null); // index of selected option
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[idx];
  const isAnswered = selected !== null;

  const handleSelect = (optIdx) => {
    if (isAnswered) return;
    setSelected(optIdx);
    if (optIdx === current.correct) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#42b883', '#35a472', '#86efac', '#f0f0f8'] });
    } else {
      setIdx(i => i + 1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setIdx(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  const getOptionStyle = (optIdx) => {
    if (!isAnswered) return {};
    if (optIdx === current.correct) return { borderColor: '#42b883', background: 'rgba(66,184,131,0.1)', color: '#86efac' };
    if (optIdx === selected && selected !== current.correct) return { borderColor: '#f87171', background: 'rgba(248,113,113,0.1)', color: '#fca5a5' };
    return { opacity: 0.4 };
  };

  const scorePercent = Math.round((score / QUIZ_QUESTIONS.length) * 100);

  return (
    <div className="max-w-xl mx-auto animate-fade-up">
      <div className="glass-card rounded-2xl overflow-hidden p-7 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-1.5">
          <span className="section-badge">Hiring Manager Toolkit</span>
          <h2 className="font-space font-extrabold text-xl mt-3" style={{ color: '#f0f0f8' }}>
            Developer Interview Quiz
          </h2>
          <p className="text-xs" style={{ color: 'rgba(240,240,248,0.5)' }}>
            Test my expertise! Answer {QUIZ_QUESTIONS.length} curated technical questions based on standard engineering interviews.
          </p>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[9px] font-mono font-bold uppercase tracking-wider"
            style={{ color: 'rgba(240,240,248,0.4)' }}>
            <span>Question {finished ? QUIZ_QUESTIONS.length : idx + 1} of {QUIZ_QUESTIONS.length}</span>
            <span style={{ color: '#42b883' }}>Score: {score}/{finished ? QUIZ_QUESTIONS.length : idx}</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${finished ? 100 : ((idx) / QUIZ_QUESTIONS.length) * 100}%`,
                background: 'linear-gradient(90deg, #35a472, #42b883, #86efac)',
                boxShadow: '0 0 8px rgba(66,184,131,0.4)',
              }}
            />
          </div>
        </div>

        {finished ? (
          /* ── Finished State ── */
          <div className="text-center space-y-5 py-4">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
              style={{
                background: score === QUIZ_QUESTIONS.length ? 'rgba(66,184,131,0.15)' : 'rgba(255,255,255,0.05)',
                border: `2px solid ${score === QUIZ_QUESTIONS.length ? '#42b883' : 'rgba(255,255,255,0.15)'}`,
                boxShadow: score === QUIZ_QUESTIONS.length ? '0 0 30px rgba(66,184,131,0.3)' : 'none',
              }}>
              <span className="font-space font-extrabold text-2xl" style={{ color: '#42b883' }}>
                {scorePercent}%
              </span>
            </div>
            <div className="space-y-1">
              <h3 className="font-space font-extrabold text-lg" style={{ color: '#f0f0f8' }}>
                {score === QUIZ_QUESTIONS.length ? '🎉 Perfect Score!' : score >= 3 ? '⭐ Great Job!' : '📖 Keep Practicing!'}
              </h3>
              <p className="text-sm" style={{ color: 'rgba(240,240,248,0.6)' }}>
                You scored <span style={{ color: '#42b883', fontWeight: 700 }}>{score}</span> out of{' '}
                <span style={{ fontWeight: 700 }}>{QUIZ_QUESTIONS.length}</span> questions correctly.
              </p>
            </div>
            <button id="btn-retake-quiz" onClick={handleReset}
              className="btn-vue px-8 py-2.5 rounded-xl text-xs uppercase tracking-wider">
              Retake Quiz
            </button>
          </div>
        ) : (
          /* ── Question State ── */
          <div className="space-y-5">
            {/* Question */}
            <div className="p-4 rounded-xl" style={{ background: 'rgba(66,184,131,0.05)', border: '1px solid rgba(66,184,131,0.15)' }}>
              <p id="quiz-question-text" className="font-space font-bold text-sm leading-relaxed text-left" style={{ color: '#f0f0f8' }}>
                {current.q}
              </p>
            </div>

            {/* Options */}
            <div id="quiz-options-container" className="flex flex-col gap-2.5">
              {current.options.map((opt, optIdx) => (
                <button
                  key={optIdx}
                  id={`quiz-opt-${optIdx}`}
                  onClick={() => handleSelect(optIdx)}
                  disabled={isAnswered}
                  className="w-full text-left p-3.5 rounded-xl text-xs font-medium flex justify-between items-center transition-all duration-200"
                  style={{
                    background: !isAnswered ? 'rgba(255,255,255,0.04)' : undefined,
                    border: `1px solid ${!isAnswered ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.08)'}`,
                    color: !isAnswered ? '#f0f0f8' : undefined,
                    cursor: isAnswered ? 'default' : 'pointer',
                    ...getOptionStyle(optIdx),
                  }}
                  onMouseEnter={e => { if (!isAnswered) { e.currentTarget.style.borderColor = 'rgba(66,184,131,0.4)'; e.currentTarget.style.background = 'rgba(66,184,131,0.07)'; } }}
                  onMouseLeave={e => { if (!isAnswered) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; } }}
                >
                  <span>{opt}</span>
                  <span className="w-5 h-5 rounded-full flex items-center justify-center font-mono text-[9px] font-bold shrink-0"
                    style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(240,240,248,0.4)' }}>
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                </button>
              ))}
            </div>

            {/* Feedback */}
            {isAnswered && (
              <div
                id="quiz-feedback-container"
                className="p-4 rounded-xl text-center space-y-2.5 animate-fade-in"
                style={{
                  background: selected === current.correct ? 'rgba(66,184,131,0.08)' : 'rgba(248,113,113,0.08)',
                  border: `1px solid ${selected === current.correct ? 'rgba(66,184,131,0.25)' : 'rgba(248,113,113,0.25)'}`,
                }}>
                <p className="font-space font-bold text-xs" style={{ color: selected === current.correct ? '#42b883' : '#f87171' }}>
                  {selected === current.correct ? '✓ Correct answer!' : '✗ Incorrect option!'}
                </p>
                <p className="text-[11px] leading-relaxed" style={{ color: 'rgba(240,240,248,0.65)' }}>
                  {current.explanation}
                </p>
                <button
                  id="btn-next-question"
                  onClick={handleNext}
                  className="btn-vue px-5 py-1.5 rounded-lg text-[9px] uppercase tracking-wider mt-1">
                  {idx + 1 >= QUIZ_QUESTIONS.length ? 'View Results' : 'Next Question →'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
