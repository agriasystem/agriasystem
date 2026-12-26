'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import Icon from './Icon';
import { cx } from './ui';

// Video ospitato sul sito, senza audio. Il file si scarica solo quando il
// riquadro sta per entrare nello schermo, parte da sé quando è in vista e si
// ferma quando esce. Con meno movimento o con il risparmio dati resta la
// copertina, e parte solo se lo chiede il visitatore.
// film: { name, src, tall, poster, posterTall, alt } — tall: versione verticale
// per il telefono. loop: gira di continuo (modello 3D).
export default function Film({ film, loop = false, className = '', ratio = 'aspect-[4/5] sm:aspect-[16/9]', replay = 'Rivedete il video', play = 'Guardate il video', event }) {
  const video = useRef(null);
  const [source, setSource] = useState(null);
  const [state, setState] = useState('attesa'); // attesa, gira, finito, fermo

  useEffect(() => {
    const node = video.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
    if (calm || !('IntersectionObserver' in window)) {
      setState('fermo');
      return undefined;
    }
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSource(window.matchMedia('(max-width: 639px)').matches ? film.tall : film.src);
        near.disconnect();
      },
      { rootMargin: '300px 0px' }
    );
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !node.ended) node.play().catch(() => setState((now) => (now === 'gira' ? now : 'fermo')));
        else node.pause();
      },
      { threshold: 0.35 }
    );
    near.observe(node);
    seen.observe(node);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, [film.src, film.tall]);

  // il file è appena stato scelto: se il riquadro è già in vista, parte
  useEffect(() => {
    const node = video.current;
    if (!source) return;
    node.load();
    const box = node.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.75 && box.bottom > window.innerHeight * 0.25) node.play().catch(() => setState('fermo'));
  }, [source]);

  const start = () => {
    const node = video.current;
    if (!source) {
      setSource(window.matchMedia('(max-width: 639px)').matches ? film.tall : film.src);
      return;
    }
    node.currentTime = 0;
    node.play().catch(() => {});
  };

  return (
    <div className={cx('v2-ritaglio relative rounded-v2-panel bg-agria-ink', ratio, className)}>
      <picture>
        <source media="(max-width: 639px)" srcSet={film.posterTall} />
        <img src={film.poster} width={film.width || 1600} height={film.height || 900} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <video
        ref={video}
        muted
        playsInline
        loop={loop}
        preload="none"
        aria-label={film.alt}
        onPlaying={() => {
          setState('gira');
          if (event && !video.current.dataset.contato) {
            video.current.dataset.contato = '1';
            track('video_visto', { video: event });
          }
        }}
        onEnded={() => setState('finito')}
        className={cx('absolute inset-0 h-full w-full object-cover transition-opacity duration-300', state === 'gira' || state === 'finito' ? 'opacity-100' : 'opacity-0')}
      >
        {source && <source src={`${source}.webm`} type="video/webm" />}
        {source && <source src={`${source}.mp4`} type="video/mp4" />}
      </video>
      {/* finito: solo un segno discreto nell'angolo; fermo: il visitatore ha chiesto meno movimento */}
      {state === 'finito' && (
        <button type="button" onClick={start} aria-label={replay} className="v2-focus-dark v2-press absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-agria-ink/60 text-agria-white hover:border-white/60 sm:bottom-5 sm:right-5">
          <Icon name="replay" size={20} />
        </button>
      )}
      {state === 'fermo' && (
        <button type="button" onClick={start} className="v2-focus-dark v2-press absolute bottom-4 left-1/2 inline-flex min-h-[44px] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-v2-btn border border-white/30 bg-agria-ink/75 px-4 text-[0.9375rem] font-medium text-agria-white hover:border-white/60 sm:bottom-6">
          <Icon name="play" size={18} /> {play}
        </button>
      )}
    </div>
  );
}
