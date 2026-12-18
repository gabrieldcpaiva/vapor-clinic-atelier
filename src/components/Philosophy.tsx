import { useEffect, useRef } from "react";
import gsap from "gsap";
import textureImg from "../assets/texture";
import { Eyebrow } from "./ui";

type Part = { t: string; cls?: string; strike?: boolean };

function Words({ parts, className }: { parts: Part[]; className: string }) {
  return (
    <p className={className}>
      {parts.flatMap((p, pi) =>
        p.t
          .split(" ")
          .filter(Boolean)
          .map((w, wi) => (
            <span key={`${pi}-${wi}`} className="word relative mr-[0.24em] inline-block">
              <span className={p.cls}>{w}</span>
              {p.strike && (
                <span className="strike-bar absolute -inset-x-1 top-[56%] h-[3px] origin-left scale-x-0 rounded-full bg-[#7B61FF]" />
              )}
            </span>
          ))
      )}
    </p>
  );
}

export default function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Organic texture parallax
      gsap.fromTo(
        ".mani-img",
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
      // Slow breathing on the texture
      gsap.to(".mani-img", { scale: 1.08, duration: 14, ease: "power2.inOut", yoyo: true, repeat: -1 });

      // Word-by-word reveal
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".mani-copy", start: "top 72%" },
      });
      tl.from(".mani-label", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out" })
        .from(".mani-a .word", { y: 36, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }, "-=0.4")
        .to(".strike-bar", { scaleX: 1, duration: 0.9, ease: "power2.inOut", stagger: 0.08 }, "-=0.2")
        .from(".mani-b .word", { y: 90, opacity: 0, duration: 1.3, ease: "power3.out", stagger: 0.08 }, "+=0.1")
        .from(".mani-c", { y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.5");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="manifesto"
      className="relative flex min-h-[110dvh] items-center overflow-hidden bg-[#0A0A14] px-6 py-32 md:px-16"
    >
      <img
        src={textureImg}
        alt=""
        aria-hidden
        className="mani-img absolute -top-[15%] left-0 h-[130%] w-full object-cover opacity-30 mix-blend-screen"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A14] via-transparent to-[#0A0A14]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(10,10,20,0.85),transparent_70%)]" />

      <div className="mani-copy relative z-10 mx-auto w-full max-w-[1280px]">
        <div className="mani-label">
          <Eyebrow light>02 — Manifesto</Eyebrow>
        </div>

        <Words
          className="mani-a mt-10 max-w-3xl font-heading text-xl font-medium leading-snug tracking-[-0.03em] text-[#F0EFF4]/55 md:text-[2.1rem]"
          parts={[
            { t: "Most software focuses on:" },
            { t: "being great.", cls: "text-[#F0EFF4]/80", strike: true },
          ]}
        />

        <Words
          className="mani-b mt-10 font-drama text-[clamp(3.6rem,11.5vw,11rem)] italic leading-[0.9] tracking-[-0.025em] text-[#F0EFF4]"
          parts={[
            { t: "We focus on:" },
            { t: "fantastic.", cls: "text-[#7B61FF]" },
          ]}
        />

        <div className="mani-c mt-12 flex max-w-xl items-start gap-5 text-[15px] leading-relaxed text-[#F0EFF4]/60 md:text-base">
          <span className="mt-2.5 h-px w-14 shrink-0 bg-[#7B61FF]" />
          <p>Great is where everyone else stops. Hermes starts there. Human and machine, in perfect harmony, at breakneck speed.</p>
        </div>
      </div>
    </section>
  );
}
