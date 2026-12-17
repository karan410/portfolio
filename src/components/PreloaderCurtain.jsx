import React, { useEffect, useRef, useState } from 'react';

export function PreloaderCurtain({ onDone }) {
  const [percent, setPercent] = useState(0);
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPercent(100);
      setGone(true);
      onDoneRef.current?.();
      return;
    }

    let rafId;
    let t1;
    let t2;
    const start = performance.now();
    const duration = 900;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 2.2);
      setPercent(Math.round(eased * 100));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        t1 = setTimeout(() => setOpening(true), 100);
        t2 = setTimeout(() => {
          setGone(true);
          onDoneRef.current?.();
        }, 800);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleSkip = () => {
    setOpening(true);
    setTimeout(() => {
      setGone(true);
      onDoneRef.current?.();
    }, 320);
  };

  if (gone) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center overflow-hidden transition-all duration-700 ${
        opening ? 'pointer-events-none opacity-0 scale-110' : 'pointer-events-auto opacity-100 scale-100'
      }`}
      style={{
        backgroundColor: '#131010',
        transitionTimingFunction: 'cubic-bezier(0.34, 1.35, 0.64, 1)',
      }}
      aria-label="Opening intro curtain"
    >
      {/* Expanding wavy crimson/cream comic iris */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className={`absolute w-[240vmax] h-[240vmax] transition-transform duration-700 ${
          opening ? 'scale-100' : 'scale-0'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        <path
          d="M100 10C122 8 134 24 152 28C170 32 184 48 184 68C184 88 196 102 188 122C180 142 172 162 152 172C132 182 118 194 96 188C74 182 54 184 38 168C22 152 12 134 16 112C20 90 10 68 24 48C38 28 54 18 74 14C86 12 92 10 100 10Z"
          fill="#EAE6DF"
        />
      </svg>

      {/* Center Circular Ring Loader inspired by about.senbuzy.com */}
      <div
        className={`relative z-10 flex flex-col items-center gap-4 text-center px-6 transition-all duration-400 ${
          opening ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(245,184,130,0.18)" strokeWidth="4" />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#F5B882"
              strokeWidth="4.5"
              strokeLinecap="round"
              className="preloader-ring-arc"
            />
          </svg>
          <span className="absolute font-[family-name:var(--font-goofy)] text-2xl text-[#F6F3EC]">
            {percent}%
          </span>
        </div>

        <p className="font-[family-name:var(--font-scribble)] text-2xl text-[#F5B882] tracking-wide">
          Karan Kumar
        </p>

        <button
          type="button"
          onClick={handleSkip}
          className="rounded-full bg-white/10 text-[#F6F3EC]/80 px-4 py-1 text-xs font-[family-name:var(--font-body)] hover:bg-white/20 transition-colors cursor-pointer"
        >
          skip
        </button>
      </div>
    </div>
  );
}
