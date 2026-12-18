import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eyebrow } from "./ui";

/* ───────────── Canvas stage driven by gsap.ticker ───────────── */

type Draw = (g: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

function CanvasStage({ draw }: { draw: Draw }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext("2d")!;
    let w = 0;
    let h = 0;
    let visible = true;
    const resize = () => {
      const r = c.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      c.width = Math.max(1, Math.floor(w * d));
      c.height = Math.max(1, Math.floor(h * d));
      g.setTransform(d, 0, 0, d, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(c);

    const tick = (time: number) => {
      if (!visible) return;
      g.clearRect(0, 0, w, h);
      draw(g, w, h, time);
    };
    const ctx = gsap.context(() => {
      gsap.ticker.add(tick);
    });
    return () => {
      gsap.ticker.remove(tick);
      ctx.revert();
      ro.disconnect();
      io.disconnect();
    };
  }, [draw]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

/* ───────────── 01 · Double helix (human strand + machine strand) ───────────── */

const drawHelix: Draw = (g, w, h, t) => {
  const N = 46;
  const top = h * 0.1;
  const span = h * 0.8;
  const cx = w / 2;
  const R = Math.min(w * 0.26, 150);
  const pts: { x1: number; x2: number; y: number; z: number }[] = [];
  for (let i = 0; i < N; i++) {
    const y = top + (i / (N - 1)) * span;
    const ph = i * 0.3 + t * 0.8;
    pts.push({ x1: cx + Math.cos(ph) * R, x2: cx - Math.cos(ph) * R, y, z: Math.sin(ph) });
  }
  // rungs
  pts.forEach((p) => {
    g.strokeStyle = `rgba(240,239,244,${0.07 + (p.z + 1) * 0.08})`;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(p.x1, p.y);
    g.lineTo(p.x2, p.y);
    g.stroke();
  });
  // strand ribbons
  (["x1", "x2"] as const).forEach((k, s) => {
    g.beginPath();
    pts.forEach((p, i) => (i ? g.lineTo(p[k], p.y) : g.moveTo(p[k], p.y)));
    g.strokeStyle = s === 0 ? "rgba(123,97,255,0.55)" : "rgba(240,239,244,0.4)";
    g.lineWidth = 1.5;
    g.stroke();
  });
  // nodes, back to front
  [-1, 1].forEach((side) => {
    pts.forEach((p) => {
      (["x1", "x2"] as const).forEach((k, s) => {
        const z = s === 0 ? p.z : -p.z;
        if ((z < 0 ? -1 : 1) !== side) return;
        const r = 3.2 + z * 2.2;
        g.beginPath();
        g.arc(p[k], p.y, r, 0, Math.PI * 2);
        if (s === 0) {
          g.fillStyle = `rgba(123,97,255,${0.55 + z * 0.4})`;
          g.shadowColor = "#7B61FF";
          g.shadowBlur = z > 0 ? 16 : 0;
        } else {
          g.fillStyle = `rgba(240,239,244,${0.5 + z * 0.4})`;
          g.shadowColor = "#F0EFF4";
          g.shadowBlur = z > 0 ? 10 : 0;
        }
        g.fill();
        g.shadowBlur = 0;
      });
    });
  });
  g.font = "500 10px 'Fira Code', monospace";
  g.fillStyle = "rgba(123,97,255,0.9)";
  g.textAlign = "right";
  g.fillText("MACHINE", cx + R + 56, top - 14);
  g.fillStyle = "rgba(240,239,244,0.6)";
  g.textAlign = "left";
  g.fillText("HUMAN", cx - R - 56, top - 14);
};

/* ───────────── 02 · Laser sweeping a dot grid ───────────── */

const drawGrid: Draw = (g, w, h, t) => {
  const gap = 22;
  const cols = Math.floor(w / gap);
  const rows = Math.floor(h / gap);
  const ox = (w - (cols - 1) * gap) / 2;
  const oy = (h - (rows - 1) * gap) / 2;
  const period = 4.2;
  const prog = (t % period) / period;
  const ly = oy - 30 + prog * ((rows - 1) * gap + 60);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = ox + c * gap;
      const y = oy + r * gap;
      const d = ly - y; // >0 means already scanned
      let a = 0.16;
      let rad = 1.1;
      let plasma = 0;
      if (d >= 0) {
        const trail = Math.exp(-d / 150);
        // a cell "found" by the laser: stable pseudo-random hits
        const hit = Math.abs(Math.sin(c * 12.9898 + r * 78.233) * 43758.5453) % 1 > 0.86;
        a += trail * 0.35 + (hit ? trail * 0.6 : 0);
        rad += trail * 0.9 + (hit ? trail * 1.8 : 0);
        plasma = hit ? trail : 0;
      }
      if (Math.abs(d) < 40) {
        const k = 1 - Math.abs(d) / 40;
        a += k * 0.7;
        rad += k * 1.6;
        plasma = Math.max(plasma, k);
      }
      g.beginPath();
      g.arc(x, y, rad, 0, Math.PI * 2);
      g.fillStyle = plasma > 0.15 ? `rgba(123,97,255,${Math.min(1, a + 0.2)})` : `rgba(240,239,244,${Math.min(1, a)})`;
      g.fill();
    }
  }
  // laser line + bloom
  const grad = g.createLinearGradient(0, ly - 46, 0, ly + 46);
  grad.addColorStop(0, "rgba(123,97,255,0)");
  grad.addColorStop(0.5, "rgba(123,97,255,0.22)");
  grad.addColorStop(1, "rgba(123,97,255,0)");
  g.fillStyle = grad;
  g.fillRect(ox - 20, ly - 46, w - ox * 2 + 40, 92);
  g.shadowColor = "#7B61FF";
  g.shadowBlur = 18;
  g.strokeStyle = "#7B61FF";
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(ox - 20, ly);
  g.lineTo(w - ox + 20, ly);
  g.stroke();
  g.shadowBlur = 0;
};

/* ───────────── 03 · EKG pulse via stroke-dashoffset ───────────── */

function complex(x0: number) {
  const b = 150;
  return `L${x0 + 20} ${b} L${x0 + 36} ${b - 12} L${x0 + 52} ${b} L${x0 + 78} ${b} L${x0 + 88} ${b + 18} L${x0 + 104} ${b - 118} L${x0 + 120} ${b + 62} L${x0 + 132} ${b} L${x0 + 160} ${b} L${x0 + 184} ${b - 26} L${x0 + 208} ${b} `;
}
const EKG = `M0 150 ${complex(0)}${complex(250)}${complex(500)}L800 150`;

function Pulse() {
  const bright = useRef<SVGPathElement>(null);
  const [bpm, setBpm] = useState(142);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bright.current,
        { strokeDashoffset: 0 },
        { strokeDashoffset: -1000, duration: 2.6, ease: "none", repeat: -1 }
      );
    });
    const id = setInterval(() => setBpm(138 + Math.round(Math.random() * 9)), 900);
    return () => {
      clearInterval(id);
      ctx.revert();
    };
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-8">
      <svg viewBox="0 0 800 300" className="w-full" preserveAspectRatio="xMidYMid meet" fill="none">
        <defs>
          <pattern id="ekgGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" stroke="#F0EFF4" strokeOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="800" height="300" fill="url(#ekgGrid)" />
        <path d={EKG} pathLength={1000} stroke="#F0EFF4" strokeOpacity="0.14" strokeWidth="1.5" strokeLinejoin="round" />
        <path
          ref={bright}
          d={EKG}
          pathLength={1000}
          stroke="#7B61FF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="150 850"
          style={{ filter: "drop-shadow(0 0 8px #7B61FF) drop-shadow(0 0 22px #7B61FF)" }}
        />
      </svg>
      <div className="mt-2 flex items-baseline gap-3 font-data text-[#F0EFF4]/60">
        <span className="text-4xl font-medium text-[#F0EFF4] md:text-5xl">{bpm}</span>
        <span className="text-[11px] uppercase tracking-[0.22em]">tasks / min · in rhythm with you</span>
      </div>
    </div>
  );
}

/* ───────────── Cards ───────────── */

const STEPS = [
  {
    n: "01",
    title: "Sync",
    tag: "Human ⇄ Machine",
    desc: "Human and machine, wound into one strand. Hermes learns how you work before it asks you to change a thing.",
    bg: "bg-[#18181B]",
  },
  {
    n: "02",
    title: "Sweep",
    tag: "Full-field scan",
    desc: "Hermes scans every corner of your work at once and finds the leverage you walked past. Nothing is out of reach.",
    bg: "bg-[#0A0A14]",
  },
  {
    n: "03",
    title: "Surge",
    tag: "Breakneck speed",
    desc: "Execution at full tilt with your hand on the pulse. You decide, Hermes delivers. Nothing settles.",
    bg: "bg-[#18181B]",
  },
];

export default function Protocol() {
  const root = useRef<HTMLElement>(null);
  const helix = useCallback<Draw>((g, w, h, t) => drawHelix(g, w, h, t), []);
  const grid = useCallback<Draw>((g, w, h, t) => drawGrid(g, w, h, t), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".proto-head > *", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".proto-head", start: "top 82%" },
      });

      const cards = gsap.utils.toArray<HTMLElement>(".p-card");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          end: () => `+=${window.innerHeight}`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
        // the card beneath recedes as the next one arrives
        gsap.to(card.querySelector(".p-inner"), {
          scale: 0.9,
          filter: "blur(20px)",
          opacity: 0.5,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="protocol" className="relative bg-[#0A0A14]">
      <div className="proto-head mx-auto max-w-[1280px] px-6 pb-20 pt-10 md:px-16 md:pb-28">
        <Eyebrow light>03 — Protocol</Eyebrow>
        <h2 className="mt-6 font-heading text-[clamp(2.4rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[#F0EFF4]">
          Three moves.
          <br />
          <span className="font-drama font-normal italic text-[#7B61FF]">Zero</span> ceilings.
        </h2>
      </div>

      {STEPS.map((s, i) => (
        <div key={s.n} className="p-card relative h-dvh min-h-[600px] p-3 md:p-6">
          <div
            className={`p-inner relative flex h-full flex-col overflow-hidden rounded-[2.5rem] border border-[#F0EFF4]/10 md:grid md:grid-cols-2 md:rounded-[3rem] ${s.bg} shadow-[0_-30px_80px_-30px_rgba(123,97,255,0.25)] will-change-transform`}
          >
            <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#7B61FF]/15 blur-[110px]" />

            {/* Visual */}
            <div className="relative order-1 h-[42%] md:order-2 md:h-full">
              {i === 0 && <CanvasStage draw={helix} />}
              {i === 1 && <CanvasStage draw={grid} />}
              {i === 2 && <Pulse />}
            </div>

            {/* Copy */}
            <div className="relative order-2 flex flex-1 flex-col justify-between p-7 md:order-1 md:p-16">
              <div className="flex items-center justify-between font-data text-[11px] uppercase tracking-[0.22em] text-[#F0EFF4]/55">
                <span>
                  Step <span className="text-[#7B61FF]">{s.n}</span> / 03
                </span>
                <span className="hidden sm:inline">{s.tag}</span>
              </div>
              <div>
                <div className="font-data text-sm text-[#7B61FF]">[{s.n}]</div>
                <h3 className="mt-3 font-heading text-[clamp(3.6rem,10vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.06em] text-[#F0EFF4]">
                  {s.title}
                  <span className="font-drama font-normal italic text-[#7B61FF]">.</span>
                </h3>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#F0EFF4]/65 md:mt-7 md:text-base">{s.desc}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
