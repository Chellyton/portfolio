"use client";

// "Núcleo de dados" 3D atrás do retrato: icosaedro em wireframe, núcleo de pontos,
// anéis orbitando e um campo de partículas — tudo gerado por código (Three.js), sem modelo externo.
// Carrega o Three só no navegador, depois que a página aparece; pausa fora da tela;
// com "reduzir movimento" desenha um quadro estático.
import { useEffect, useRef } from "react";

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelado = false;
    let limpar = () => {};

    const iniciar = async () => {
      const THREE = await import("three");
      if (cancelado) return;

      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const celular = window.matchMedia("(max-width: 759px)").matches;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, celular ? 1.5 : 1.75));
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 11.5);

      const roxo = new THREE.Color("#bd7dff");
      const magenta = new THREE.Color("#f054d9");

      const grupo = new THREE.Group();
      scene.add(grupo);

      // casca: icosaedro em arestas
      const ico = new THREE.IcosahedronGeometry(2.6, 1);
      const casca = new THREE.LineSegments(
        new THREE.EdgesGeometry(ico),
        new THREE.LineBasicMaterial({ color: roxo, transparent: true, opacity: 0.55 }),
      );
      grupo.add(casca);

      // núcleo: pontos nos vértices de uma esfera densa
      const nucleoGeo = new THREE.IcosahedronGeometry(1.25, 4);
      const nucleo = new THREE.Points(
        nucleoGeo,
        new THREE.PointsMaterial({ color: magenta, size: 0.035, transparent: true, opacity: 0.85, depthWrite: false }),
      );
      grupo.add(nucleo);

      // anéis orbitais (elipses finas, inclinadas)
      const aneis: InstanceType<typeof THREE.Mesh>[] = [];
      const anelMat = (cor: InstanceType<typeof THREE.Color>, op: number) =>
        new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false });
      [
        { r: 2.75, rot: [1.15, 0.2, 0], cor: roxo, op: 0.6, vel: 0.12 },
        { r: 3.15, rot: [1.4, -0.55, 0.3], cor: magenta, op: 0.45, vel: -0.08 },
        { r: 3.55, rot: [0.9, 0.7, -0.2], cor: roxo, op: 0.3, vel: 0.05 },
      ].forEach(({ r, rot, cor, op, vel }) => {
        const anel = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 6, 200), anelMat(cor, op));
        anel.rotation.set(rot[0], rot[1], rot[2]);
        anel.userData.vel = vel;
        grupo.add(anel);
        aneis.push(anel);
        // "satélite" que percorre o anel
        const sat = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), new THREE.MeshBasicMaterial({ color: cor }));
        sat.userData = { anel, r, fase: Math.random() * Math.PI * 2, vel: vel * 4 };
        grupo.add(sat);
        aneis.push(sat);
      });

      // campo de partículas ao redor
      const qtd = celular ? 260 : 620;
      const pos = new Float32Array(qtd * 3);
      for (let i = 0; i < qtd; i++) {
        const raio = 4.5 + Math.random() * 4.5;
        const t = Math.random() * Math.PI * 2;
        const f = Math.acos(2 * Math.random() - 1);
        pos[i * 3] = raio * Math.sin(f) * Math.cos(t);
        pos[i * 3 + 1] = raio * Math.sin(f) * Math.sin(t) * 0.75;
        pos[i * 3 + 2] = raio * Math.cos(f) - 2;
      }
      const poeiraGeo = new THREE.BufferGeometry();
      poeiraGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const poeira = new THREE.Points(
        poeiraGeo,
        new THREE.PointsMaterial({ color: roxo, size: 0.028, transparent: true, opacity: 0.5, depthWrite: false }),
      );
      scene.add(poeira);

      // tamanho acompanha o container
      const ajustar = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(ajustar);
      ro.observe(host);
      ajustar();

      // mouse: parallax suave
      const alvo = { x: 0, y: 0 };
      const aoMover = (e: PointerEvent) => {
        alvo.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
        alvo.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };
      window.addEventListener("pointermove", aoMover, { passive: true });

      const relogio = new THREE.Clock();
      const desenhar = () => {
        const t = relogio.getElapsedTime();
        casca.rotation.y = t * 0.12;
        casca.rotation.x = t * 0.05;
        nucleo.rotation.y = -t * 0.2;
        const pulso = 1 + Math.sin(t * 1.6) * 0.035;
        nucleo.scale.setScalar(pulso);
        aneis.forEach((obj) => {
          const d = obj.userData as { vel?: number; anel?: InstanceType<typeof THREE.Mesh>; r?: number; fase?: number };
          if (d.anel && d.r !== undefined && d.fase !== undefined && d.vel !== undefined) {
            const a = d.fase + t * d.vel;
            const p = new THREE.Vector3(Math.cos(a) * d.r, Math.sin(a) * d.r, 0).applyEuler(d.anel.rotation);
            obj.position.copy(p);
          } else if (d.vel !== undefined) {
            obj.rotation.z += d.vel * 0.016;
          }
        });
        poeira.rotation.y = t * 0.015;
        grupo.rotation.y += (alvo.x - grupo.rotation.y) * 0.04;
        grupo.rotation.x += (alvo.y - grupo.rotation.x) * 0.04;
        renderer.render(scene, camera);
      };

      let rodando = false;
      let quadro = 0;
      const loop = () => {
        desenhar();
        quadro = requestAnimationFrame(loop);
      };
      const ligar = (sim: boolean) => {
        if (reduzir) return;
        if (sim && !rodando) { rodando = true; relogio.start(); loop(); }
        if (!sim && rodando) { rodando = false; cancelAnimationFrame(quadro); }
      };
      const io = new IntersectionObserver(([e]) => ligar(e.isIntersecting), { threshold: 0.01 });
      io.observe(host);
      const aoVisibilidade = () => ligar(!document.hidden);
      document.addEventListener("visibilitychange", aoVisibilidade);

      if (reduzir) desenhar();
      host.classList.add("hero-scene-pronta");

      limpar = () => {
        ligar(false);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", aoMover);
        document.removeEventListener("visibilitychange", aoVisibilidade);
        scene.traverse((o) => {
          const m = o as { geometry?: { dispose: () => void }; material?: { dispose: () => void } };
          m.geometry?.dispose();
          m.material?.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // espera a página ficar ociosa para não atrasar o carregamento do retrato e do texto
    const agendar = (cb: () => void) =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 600);
    agendar(() => { void iniciar(); });

    return () => {
      cancelado = true;
      limpar();
    };
  }, []);

  return <div ref={hostRef} className="hero-scene" aria-hidden="true" />;
}
