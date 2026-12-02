"use client";

import { useEffect, useRef, useState } from "react";
import { ConceptPreview } from "@/components/ConceptPreview";

// Hero: os trabalhos da LOBAE passando em sequência, empilhados.
// Troca a cada 5s, pausa com o mouse em cima, fora da tela ou com a aba escondida.
// Com "reduzir movimento", fica parado no primeiro trabalho.
type Work = { id: string; nome: string; tipo: string; video?: string; poster?: string };
const WORKS: Work[] = [
  { id: "glauber", nome: "Teacher Glauber", tipo: "Site no ar", video: "/cases/glauber", poster: "/cases/glauber-poster.jpg" },
  { id: "cota", nome: "COTA Arquitetura", tipo: "Projeto-conceito", video: "/cases/cota", poster: "/cases/cota-poster.jpg" },
  { id: "volta", nome: "Volta", tipo: "Site no ar", video: "/cases/volta", poster: "/cases/volta-poster.jpg" },
];

export function HeroWork() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const paused = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!visible || paused.current || document.hidden) return;
      setActive((a) => (a + 1) % WORKS.length);
    }, 5000);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, []);

  // Só o vídeo do card da frente toca; os de trás ficam parados no quadro atual
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !reduce) v.play().catch(() => {});
      else v.pause();
    });
  }, [active]);

  return (
    <div
      ref={root}
      className="hero-work"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="hw-stack" aria-hidden="true">
        {WORKS.map((w, i) => {
          const pos = (i - active + WORKS.length) % WORKS.length;
          return (
            <div key={w.id} className="hw-card" data-pos={pos}>
              {w.video ? (
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  muted
                  loop
                  playsInline
                  preload={i === 0 ? "auto" : "metadata"}
                  poster={w.poster}
                >
                  <source src={`${w.video}.webm`} type="video/webm" />
                  <source src={`${w.video}.mp4`} type="video/mp4" />
                </video>
              ) : (
                <ConceptPreview />
              )}
            </div>
          );
        })}
      </div>
      <div className="hw-caption">
        <p aria-live="polite">
          <strong>{WORKS[active].nome}</strong>
          <span>{WORKS[active].tipo}</span>
        </p>
        <div className="hw-dots" role="tablist" aria-label="Trabalhos em destaque">
          {WORKS.map((w, i) => (
            <button
              key={w.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Ver ${w.nome}`}
              onClick={() => setActive(i)}
            >
              <i />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
