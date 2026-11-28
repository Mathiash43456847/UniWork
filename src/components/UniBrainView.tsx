import React from 'react';

export default function UniBrainView() {
  // Locked typography + layout settings (from preview)
  const fontFamily = "'Open Sauce One', 'Inter', sans-serif";
  const fontWeight = 600;
  const fontSize = '58px';
  const letterSpacing = '-3px';
  const lineHeight = 1.15;
  const sharedGradient = 'linear-gradient(130deg, #FF28AF 0%, #9B2DFF 50%, #00EBFF 100%)';

  return (
    <div
      className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 bg-slate-50 dark:bg-[#070A11] text-slate-800 dark:text-slate-100 select-none overflow-y-auto"
      id="larkcal-unibrain-view"
    >
      {/* gap-0 = locked 0px gap */}
      <div className="flex items-center gap-0 p-10 rounded-3xl bg-white/60 dark:bg-[#0F172A]/60 border border-slate-200/80 dark:border-slate-800/80 shadow-xl backdrop-blur-md">
        {/* Icon: locked 76px */}
        <svg
          className="w-[76px] h-[76px] shrink-0 drop-shadow-sm"
          viewBox="0 0 24 24"
          fill="none"
        >
          <defs>
            <linearGradient id="consistentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF28AF" />
              <stop offset="50%" stopColor="#9B2DFF" />
              <stop offset="100%" stopColor="#00EBFF" />
            </linearGradient>
            <mask id="tablerBrainMask">
              <rect width="24" height="24" fill="black" />
              <g fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8" />
                <path d="M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8" />
                <path d="M17.5 16a3.5 3.5 0 0 0 0 -7h-.5" />
                <path d="M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0" />
                <path d="M6.5 16a3.5 3.5 0 0 1 0 -7h.5" />
                <path d="M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10" />
              </g>
            </mask>
          </defs>
          <rect width="24" height="24" fill="url(#consistentGradient)" mask="url(#tablerBrainMask)" />
        </svg>

        {/* Wordmark: locked font spec */}
        <h1
          className="bg-clip-text text-transparent transition-all"
          style={{
            fontFamily,
            fontWeight,
            fontSize,
            letterSpacing,
            lineHeight,
            backgroundImage: sharedGradient,
          }}
        >
          UniBrain
        </h1>
      </div>
    </div>
  );
}