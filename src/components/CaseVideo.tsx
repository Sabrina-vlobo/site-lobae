"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@phosphor-icons/react";

// Vídeo do case: só toca quando está na tela (economiza bateria e dados).
// Com "reduzir movimento", fica parado no primeiro quadro (poster).
// O botão de pausa atende quem precisa parar o movimento (WCAG 2.2.2).
// "position" troca o enquadramento quando o card corta o vídeo (padrão: canto superior esquerdo).
export function CaseVideo({ src, poster, label, position }: { src: string; poster: string; label: string; position?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) userPaused.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    userPaused.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        className="case-video"
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
        style={position ? { objectPosition: position } : undefined}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={`${src}.webm`} type="video/webm" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <button type="button" className="video-toggle" onClick={toggle} aria-label={playing ? "Pausar vídeo" : "Tocar vídeo"}>
        {playing ? <Pause size={16} weight="fill" aria-hidden="true" /> : <Play size={16} weight="fill" aria-hidden="true" />}
      </button>
    </>
  );
}
