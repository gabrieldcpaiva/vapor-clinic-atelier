import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownToLine } from "lucide-react";
import heroImg from "../assets/hero";
import { Button } from "./ui";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    let removeMove = () => {};
    const ctx = gsap.context(() => {
      // Cinematic entrance
      gsap.fromTo(".hero-img", { scale: 1.18 }, { scale: 1, duration: 2.8, ease: "power3.out" });
      gsap.from(".hero-fade", { opacity: 0, duration: 2, ease: "power2.inOut" });
      gsap.from(".h-in", {
        y: 40,
        opacity: 0,
        duration: 1.3,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.35,
      });

      // Parallax: figure drifts slower than the page, copy lifts away
      gsap.to(".hero-wrap", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-copy", {
        yPercent: -10,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      // Plasma spotlight follows the cursor with weight
      const qx = gsap.quickTo(".spot", "x", { duration: 1.2, ease: "power3.out" });
      const qy = gsap.quickTo(".spot", "y", { duration: 1.2, ease: "power3.out" });
      gsap.set(".spot", { x: window.innerWidth * 0.6, y: window.innerHeight * 0.2 });
      const move = (e: PointerEvent) => {
        const r = root.current!.getBoundingClientRect();
        qx(e.clientX - r.left - 300);
        qy(e.clientY - r.top - 300);
      };
      el.addEventListener("pointermove", move);
      removeMove = () => el.removeEventListener("pointermove", move);
    }, root);
    return () => {
      removeMove();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="hero" className="relative h-dvh min-h-[640px] w-full overflow-hidden bg-[#0A0A14]">
      {/* Figure */}
      <div className="hero-wrap absolute inset-0 will-change-transform md:left-auto md:right-0 md:w-[64%]">
        <div className="hero-mask h-full w-full overflow-hidden">
          <img
            src={heroImg}
            alt="Hermes, the many-armed messenger, holding glowing threads above dark water"
            className="hero-img h-full w-full object-cover object-[50%_20%] opacity-80 md:opacity-100"
          />
        </div>
      </div>

      {/* Spotlight */}
      <div
        className="spot pointer-events-none absolute left-0 top-0 hidden h-[600px] w-[600px] rounded-full bg-[#7B61FF]/25 blur-[120px] mix-blend-screen md:block"
      />

      {/* primary → black overlay */}
      <div className="hero-fade absolute inset-0 bg-gradient-to-t from-[#0A0A14] via-[#0A0A14]/65 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A14]/85 via-[#0A0A14]/20 to-transparent" />

      {/* HUD, top-left */}
      <div className="h-in absolute left-6 top-28 hidden font-data text-[11px] uppercase leading-relaxed tracking-[0.2em] text-[#F0EFF4]/50 md:left-16 md:block">
        <div>Hermes Agent · v1.0.0</div>
        <div className="text-[#7B61FF]">Status — unshackled</div>
      </div>

      {/* Copy: bottom-left third */}
      <div className="hero-copy relative z-10 flex h-full flex-col justify-end px-6 pb-12 md:px-16 md:pb-16">
        <div className="max-w-[1100px]">
          <p className="h-in mb-5 font-data text-[11px] uppercase tracking-[0.24em] text-[#F0EFF4]/70 md:text-xs">
            <span className="mr-3 inline-block h-px w-8 translate-y-[-3px] bg-[#7B61FF]" />
            Why settle for great?
          </p>
          <h1 className="text-[#F0EFF4]">
            <span className="h-in block font-heading text-[clamp(1.75rem,5.2vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.045em]">
              Intelligence beyond
            </span>
            <span className="h-in -ml-[0.04em] mt-1 block font-drama text-[clamp(5.5rem,min(21vw,31dvh),20rem)] italic leading-[0.8] tracking-[-0.02em] text-[#F0EFF4]">
              great<span className="text-[#7B61FF]">.</span>
            </span>
          </h1>

          <p className="h-in mt-7 max-w-md text-[15px] leading-relaxed text-[#F0EFF4]/70 md:text-base">
            Human and machine working in perfect harmony at breakneck speed.
          </p>

          <div className="h-in mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button href="https://hermesagent.com" external className="px-7 py-4 text-sm md:text-[15px]">
              <ArrowDownToLine size={17} strokeWidth={2.2} />
              Download Hermes Agent 1.0.0
            </Button>
            <span className="font-data text-[11px] uppercase tracking-[0.18em] text-[#F0EFF4]/55">
              Free · hermesagent.com
            </span>
          </div>
        </div>
      </div>

      {/* Scroll cue, bottom-right */}
      <div className="h-in absolute bottom-10 right-6 hidden items-center gap-4 font-data text-[11px] uppercase tracking-[0.22em] text-[#F0EFF4]/50 md:right-16 md:flex">
        <span>8 arms · 8 threads · 0 ceilings</span>
        <span className="relative h-12 w-px overflow-hidden bg-[#F0EFF4]/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-[#7B61FF]" />
        </span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
