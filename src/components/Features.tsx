import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { Eyebrow } from "./ui";

/* ───────────────────────── Shell ───────────────────────── */

function Shell({
  index,
  tag,
  title,
  desc,
  children,
}: {
  index: string;
  tag: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <article className="feature-card flex flex-col rounded-[2rem] border border-[#18181B]/10 bg-[#F0EFF4] p-5 shadow-[0_40px_80px_-40px_rgba(10,10,20,0.45)] md:p-6">
      <div className="mb-4 flex items-center justify-between px-1 font-data text-[11px] uppercase tracking-[0.18em] text-[#18181B]/50">
        <span>{index}</span>
        <span>{tag}</span>
      </div>
      <div className="relative h-72 overflow-hidden rounded-[1.5rem]">{children}</div>
      <h3 className="mt-7 px-1 font-heading text-[1.65rem] font-bold leading-[1.05] tracking-[-0.04em] text-[#0A0A14]">
        {title}
      </h3>
      <p className="mt-3 px-1 text-[15px] leading-relaxed text-[#18181B]/65">{desc}</p>
    </article>
  );
}

/* ───────────────────────── 1 · Diagnostic Shuffler ───────────────────────── */

const TIERS = [
  { id: 0, tag: "GOOD", name: "good enough.", score: 62, verdict: "REJECTED" },
  { id: 1, tag: "GREAT", name: "great.", score: 88, verdict: "REJECTED" },
  { id: 2, tag: "FANTASTIC", name: "fantastic.", score: 100, verdict: "ACCEPTED" },
];

const POS = [
  { t: "translateY(0px) scale(1)", o: 1, z: 30 },
  { t: "translateY(-30px) scale(0.94)", o: 0.78, z: 20 },
  { t: "translateY(-58px) scale(0.88)", o: 0.45, z: 10 },
];

function Shuffler() {
  const [order, setOrder] = useState([0, 1, 2]);

  useEffect(() => {
    const id = setInterval(() => {
      setOrder((prev) => {
        const next = [...prev];
        next.unshift(next.pop()!); // back card springs to the front
        return next;
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 border border-[#18181B]/10 bg-[#18181B]/[0.035]">
      <div className="absolute left-4 top-4 flex items-center gap-2 font-data text-[10px] uppercase tracking-[0.2em] text-[#18181B]/45">
        <span className="h-1.5 w-1.5 rounded-full bg-[#7B61FF]" /> Settle-o-meter
      </div>
      {TIERS.map((c) => {
        const pos = order.indexOf(c.id);
        const p = POS[pos];
        const front = pos === 0;
        return (
          <div
            key={c.id}
            className={`absolute inset-x-5 bottom-5 flex h-[138px] flex-col justify-between rounded-[1.5rem] border bg-[#0A0A14] p-4 text-[#F0EFF4] shadow-[0_18px_40px_-18px_rgba(10,10,20,0.7)] ${
              c.id === 2 ? "border-[#7B61FF]/70" : "border-[#F0EFF4]/10"
            }`}
            style={{
              transform: p.t,
              opacity: p.o,
              zIndex: p.z,
              transition: "transform 900ms cubic-bezier(0.34,1.56,0.64,1), opacity 600ms ease",
            }}
          >
            <div className="flex items-center justify-between font-data text-[10px] uppercase tracking-[0.18em]">
              <span className="text-[#F0EFF4]/60">
                0{c.id + 1} · {c.tag}
              </span>
              <span className={c.id === 2 ? "text-[#7B61FF]" : "text-[#F0EFF4]/40"}>
                {c.score}% · {c.verdict}
              </span>
            </div>
            <div className="font-drama text-[2.5rem] italic leading-none">{c.name}</div>
            <div className="h-1.5 overflow-hidden rounded-full bg-[#F0EFF4]/10">
              <div
                className="h-full rounded-full bg-[#7B61FF] transition-[width] duration-[1200ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                style={{ width: front ? `${c.score}%` : `${c.score * 0.6}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ───────────────────────── 2 · Telemetry Typewriter ───────────────────────── */

const SCRIPT = [
  "> territory.scan(inbox, calendar, backlog)",
  "  214 open loops located",
  "> hermes.delegate(threads: 38)",
  "  running in parallel. you stay in command.",
  "> awaiting your call: approve | redirect | override",
  "  nothing is blocked. it's all yours.",
  "> conquer --now",
  "  done. next?",
];

function Typewriter() {
  const [lines, setLines] = useState<string[]>([]);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    let cancel = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      while (!cancel) {
        setLines([]);
        for (const L of SCRIPT) {
          const cmd = L.startsWith(">");
          for (let i = 1; i <= L.length; i++) {
            if (cancel) return;
            setTyping(L.slice(0, i));
            await sleep(cmd ? 32 : 15);
          }
          if (cancel) return;
          setLines((p) => [...p, L].slice(-7));
          setTyping("");
          await sleep(cmd ? 380 : 700);
        }
        await sleep(2600);
      }
    })();
    return () => {
      cancel = true;
    };
  }, []);

  const color = (l: string) => (l.startsWith(">") ? "text-[#F0EFF4]" : "text-[#F0EFF4]/45");

  return (
    <div className="absolute inset-0 flex flex-col bg-[#0A0A14] p-4 font-data text-[12px] leading-[1.7] md:text-[12.5px]">
      <div className="mb-3 flex items-center justify-between border-b border-[#F0EFF4]/10 pb-3 text-[10px] uppercase tracking-[0.2em] text-[#F0EFF4]/55">
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="ping-soft absolute inset-0 rounded-full bg-[#7B61FF]" />
            <span className="relative h-2 w-2 rounded-full bg-[#7B61FF]" />
          </span>
          Live feed
        </span>
        <span>hermes://conquer</span>
      </div>
      <div className="flex flex-1 flex-col justify-end overflow-hidden">
        {lines.map((l, i) => (
          <div key={`${i}-${l}`} className={`whitespace-pre-wrap break-words ${color(l)}`}>
            {l.startsWith(">") ? (
              <>
                <span className="text-[#7B61FF]">&gt;</span>
                {l.slice(1)}
              </>
            ) : (
              l
            )}
          </div>
        ))}
        <div className={`whitespace-pre-wrap break-words ${color(typing || ">")}`}>
          {typing.startsWith(">") ? (
            <>
              <span className="text-[#7B61FF]">&gt;</span>
              {typing.slice(1)}
            </>
          ) : (
            typing
          )}
          <span className="cursor-blink ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[3px] bg-[#7B61FF]" />
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── 3 · Cursor Protocol Scheduler ───────────────────────── */

const DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const TARGET = 3;

function Scheduler() {
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<SVGSVGElement>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const save = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rel = (el: HTMLElement, dx = 0.5, dy = 0.5) => {
        const s = stage.current!.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        return { x: r.left - s.left + r.width * dx, y: r.top - s.top + r.height * dy };
      };
      const cell = () => cells.current[TARGET]!;

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      tl.set(cursor.current, {
        x: () => stage.current!.clientWidth + 10,
        y: () => stage.current!.clientHeight - 30,
        opacity: 0,
        scale: 1,
        transformOrigin: "3px 2px",
      })
        .add(() => {
          setActive(null);
          setSaved(false);
        })
        .to(cursor.current, { opacity: 1, duration: 0.35, ease: "power3.out" }, "+=0.6")
        .to(cursor.current, { x: () => rel(cell(), 0.55, 0.5).x, y: () => rel(cell(), 0.55, 0.5).y, duration: 1.3, ease: "power2.inOut" }, "<")
        // press
        .to(cursor.current, { scale: 0.92, duration: 0.12, ease: "power2.out" })
        .to(cell(), { scale: 0.95, duration: 0.12, ease: "power2.out" }, "<")
        .add(() => setActive(TARGET))
        .to(cursor.current, { scale: 1, duration: 0.25, ease: "back.out(3)" })
        .to(cell(), { scale: 1, duration: 0.3, ease: "back.out(3)" }, "<")
        // → Save
        .to(
          cursor.current,
          { x: () => rel(save.current!, 0.6, 0.55).x, y: () => rel(save.current!, 0.6, 0.55).y, duration: 1, ease: "power2.inOut" },
          "+=0.4"
        )
        .to(cursor.current, { scale: 0.92, duration: 0.12 })
        .to(save.current, { scale: 0.95, duration: 0.12 }, "<")
        .add(() => setSaved(true))
        .to(cursor.current, { scale: 1, duration: 0.25, ease: "back.out(3)" })
        .to(save.current, { scale: 1, duration: 0.3, ease: "back.out(3)" }, "<")
        // fade out
        .to(cursor.current, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, "+=0.7")
        .to({}, { duration: 1.4 });
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={stage} className="absolute inset-0 border border-[#18181B]/10 bg-[#F0EFF4] p-4">
      <div className="mb-4 flex items-center justify-between font-data text-[10px] uppercase tracking-[0.2em] text-[#18181B]/45">
        <span>Release protocol</span>
        <span className={active !== null ? "text-[#7B61FF]" : ""}>{active !== null ? "Armed" : "Locked"}</span>
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {DAYS.map((d, i) => (
          <button
            key={i}
            ref={(el) => {
              cells.current[i] = el;
            }}
            onClick={() => setActive((a) => (a === i ? null : i))}
            className={`flex aspect-square items-center justify-center rounded-2xl border font-data text-xs transition-[background-color,color,border-color,box-shadow] duration-300 ${
              active === i
                ? "border-[#7B61FF] bg-[#7B61FF] text-[#F0EFF4] shadow-[0_8px_24px_-6px_rgba(123,97,255,0.75)]"
                : "border-[#18181B]/10 bg-[#18181B]/[0.035] text-[#18181B]/60 hover:border-[#7B61FF]/50"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-[1.25rem] border border-[#18181B]/10 bg-[#18181B]/[0.035] p-3 font-data text-[11px] leading-relaxed text-[#18181B]/60">
        <div className="flex justify-between">
          <span>chains</span>
          <span className={active !== null ? "text-[#7B61FF]" : ""}>{active !== null ? "dropped" : "attached"}</span>
        </div>
        <div className="flex justify-between">
          <span>day</span>
          <span className="text-[#0A0A14]">{active !== null ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][active] : "—"}</span>
        </div>
      </div>

      <button
        ref={save}
        onClick={() => setSaved(true)}
        className={`absolute bottom-4 right-4 rounded-full px-5 py-2.5 font-heading text-[13px] font-semibold tracking-tight transition-colors duration-500 ${
          saved ? "bg-[#7B61FF] text-[#F0EFF4]" : "bg-[#0A0A14] text-[#F0EFF4]"
        }`}
      >
        {saved ? "Unshackled ✓" : "Unshackle"}
      </button>

      <svg
        ref={cursor}
        className="pointer-events-none absolute left-0 top-0 z-20 opacity-0"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        style={{ filter: "drop-shadow(0 5px 6px rgba(10,10,20,0.35))" }}
      >
        <path d="M3 2l7.5 19 2.6-7.9L21 10.5 3 2z" fill="#0A0A14" stroke="#F0EFF4" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/* ───────────────────────── Section ───────────────────────── */

export default function Features() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feat-head > *", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".feat-head", start: "top 82%" },
      });
      gsap.from(".feature-card", {
        y: 70,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".feat-grid", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="instruments" className="relative bg-[#F0EFF4] px-5 pb-28 pt-24 md:px-10 md:pb-40 md:pt-36">
      <div className="mx-auto max-w-[1280px]">
        <div className="feat-head mb-14 max-w-3xl md:mb-20">
          <Eyebrow>01 — Instruments</Eyebrow>
          <h2 className="mt-6 font-heading text-[clamp(2.4rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[#0A0A14]">
            Three ways to refuse
            <br />
            the <span className="font-drama font-normal italic text-[#7B61FF]">ceiling.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#18181B]/65">
            Not feature cards. Working instruments, running live, the same way Hermes runs for you.
          </p>
        </div>

        <div className="feat-grid grid gap-6 lg:grid-cols-3">
          <Shell
            index="INSTRUMENT 01"
            tag="Diagnostic"
            title="Never settle."
            desc="Good gets rejected. Great gets rejected. We think you shouldn't settle for anything less than fucking fantastic."
          >
            <Shuffler />
          </Shell>
          <Shell
            index="INSTRUMENT 02"
            tag="Telemetry"
            title="All yours to conquer."
            desc="Every thread, every task, every ceiling. With Hermes it's all yours to conquer."
          >
            <Typewriter />
          </Shell>
          <Shell
            index="INSTRUMENT 03"
            tag="Protocol"
            title="Unshackle yourself."
            desc="Pick the day, drop the chains. Hermes Agent carries the weight so you can take the lead."
          >
            <Scheduler />
          </Shell>
        </div>
      </div>
    </section>
  );
}
