"use client";

// Efeitos dos cards de projeto:
// 1) a prévia LIVE rola sozinha pelo site (efeito "GIF"), só enquanto o card está na tela; o mouse em cima pausa;
// 2) inclinação 3D leve da moldura seguindo o mouse (só com mouse de verdade e sem "reduzir movimento").
import { useEffect } from "react";

export default function ProjectEffects() {
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>(".project-card")];
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // quanto a prévia precisa rolar = altura do iframe já reduzido - altura da janelinha
    const medir = () => {
      cards.forEach((card) => {
        const vp = card.querySelector<HTMLElement>(".preview-viewport");
        const iframe = card.querySelector<HTMLIFrameElement>(".preview-viewport iframe");
        if (!vp || !iframe) return;
        // o site (1280px de largura) é reduzido para preencher exatamente a largura da moldura
        const escala = vp.clientWidth / (iframe.offsetWidth || 1280);
        iframe.style.transform = `scale(${escala})`;
        // para ~320px antes do fim do iframe: a borda de baixo do site em miniatura ainda está "surgindo"
        const rolagem = Math.max(0, (iframe.offsetHeight - 320) * escala - vp.clientHeight);
        card.style.setProperty("--rolagem", `${-Math.round(rolagem)}px`);
      });
    };
    medir();
    window.addEventListener("resize", medir);
    // a moldura muda de tamanho entre breakpoints sem "resize" da janela em alguns casos
    const roMoldura = new ResizeObserver(medir);
    cards.forEach((c) => { const vp = c.querySelector(".preview-viewport"); if (vp) roMoldura.observe(vp); });

    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.target.classList.toggle("ao-vivo", e.isIntersecting && !reduzir)),
      { threshold: 0.25 },
    );
    cards.forEach((c) => io.observe(c));

    // inclinação 3D
    const finoPonteiro = window.matchMedia("(pointer: fine)").matches;
    const tiraTudo: Array<() => void> = [];
    if (finoPonteiro && !reduzir) {
      cards.forEach((card) => {
        const moldura = card.querySelector<HTMLElement>(".project-preview");
        if (!moldura) return;
        const mover = (e: PointerEvent) => {
          const r = moldura.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          moldura.style.setProperty("--inclina-x", `${(-y * 5).toFixed(2)}deg`);
          moldura.style.setProperty("--inclina-y", `${(x * 7).toFixed(2)}deg`);
          moldura.style.setProperty("--brilho-x", `${((x + 0.5) * 100).toFixed(1)}%`);
          moldura.style.setProperty("--brilho-y", `${((y + 0.5) * 100).toFixed(1)}%`);
        };
        const sair = () => {
          moldura.style.setProperty("--inclina-x", "0deg");
          moldura.style.setProperty("--inclina-y", "0deg");
        };
        moldura.addEventListener("pointermove", mover);
        moldura.addEventListener("pointerleave", sair);
        tiraTudo.push(() => {
          moldura.removeEventListener("pointermove", mover);
          moldura.removeEventListener("pointerleave", sair);
        });
      });
    }

    return () => {
      window.removeEventListener("resize", medir);
      roMoldura.disconnect();
      io.disconnect();
      tiraTudo.forEach((f) => f());
    };
  }, []);

  return null;
}
