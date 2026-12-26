'use client';

import { useState } from 'react';

// Ferma e fa ripartire l'animazione dell'apertura (WCAG 2.2.2). Con
// prefers-reduced-motion la scena è già ferma e il bottone non compare (CSS).
export default function PauseButton({ pause, play }) {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      aria-label={paused ? play : pause}
      onClick={(event) => {
        event.currentTarget.closest('.v2-hero')?.toggleAttribute('data-paused', !paused);
        setPaused(!paused);
      }}
      className="v2-pause v2-focus-dark h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-agria-ink/50 text-agria-white transition-colors hover:bg-agria-ink"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
      </svg>
    </button>
  );
}
