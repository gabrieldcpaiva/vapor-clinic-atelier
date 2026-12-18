import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDownToLine, Check, Copy } from "lucide-react";
import textureImg from "../assets/texture";
import { Button, Eyebrow } from "./ui";

const MANIFEST = [
  { k: "Price", v: "$0.00", note: "free, properly" },
  { k: "Version", v: "1.0.0", note: "out now", hot: true },
  { k: "Ceiling", v: "None", note: "we checked" },
];

export default function Download() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".dl-card", {
        y: 80,
        opacity: 0,
        scale: 0.96,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger: ".dl-card", start: "top 85%" },
      });
      gsap.from(".dl-in", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".dl-card", start: "top 70%" },
      });
      gsap.from(".dl-tile", {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".dl-tiles", start: "top 90%" },
      });
      gsap.to(".dl-rays", { rotate: 360, duration: 160, ease: "none", repeat: -1 });
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("hermesagent.com");
    } catch {
      /* clipboard unavailable — still show feedback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section ref={root} id="download" className="relative bg-[#F0EFF4] px-3 pb-24 pt-24 md:px-6 md:pb-32 md:pt-36">
      <div className="dl-card relative mx-auto max-w-[1280px] overflow-hidden rounded-[2.5rem] bg-[#0A0A14] px-6 py-16 text-center shadow-[0_50px_120px_-40px_rgba(10,10,20,0.7)] md:rounded-[3rem] md:px-16 md:py-28">
        <img src={textureImg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-[0.16] mix-blend-screen" />
        <div className="dl-rays ray-field absolute left-1/2 top-1/2 h-[190%] w-[190%] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0A0A14_82%)]" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <div className="dl-in">
            <Eyebrow light>04 — Get started</Eyebrow>
          </div>
          <h2 className="dl-in mt-8 font-heading text-[clamp(2.2rem,6.2vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[#F0EFF4]">
            Human and machine,
            <br />
            in perfect{" "}
            <span className="font-drama font-normal italic text-[#7B61FF]">harmony.</span>
          </h2>
          <p className="dl-in mt-7 max-w-xl text-[15px] leading-relaxed text-[#F0EFF4]/65 md:text-lg">
            At breakneck speed. Download Hermes Agent 1.0.0, free, and stop settling for great.
          </p>

          <div className="dl-in mt-10">
            <Button href="https://hermesagent.com" external className="px-8 py-5 text-base md:px-12 md:py-6 md:text-lg">
              <ArrowDownToLine size={20} strokeWidth={2.2} />
              Download Hermes Agent 1.0.0
            </Button>
          </div>

          <button
            onClick={copy}
            className="dl-in group mt-6 inline-flex items-center gap-3 rounded-full border border-[#F0EFF4]/15 bg-[#F0EFF4]/5 px-5 py-2.5 font-data text-xs text-[#F0EFF4]/70 backdrop-blur transition-[translate,border-color,color] duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-px hover:border-[#7B61FF]/60 hover:text-[#F0EFF4]"
          >
            <span className="text-[#7B61FF]">$</span> free at hermesagent.com
            {copied ? <Check size={14} className="text-[#7B61FF]" /> : <Copy size={14} className="opacity-60" />}
          </button>

          <div className="dl-tiles mt-14 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3 md:mt-20">
            {MANIFEST.map((m) => (
              <div
                key={m.k}
                className={`dl-tile rounded-[2rem] border p-6 text-left backdrop-blur-md transition-[translate] duration-300 hover:-translate-y-px sm:p-7 ${
                  m.hot
                    ? "border-[#7B61FF]/60 bg-[#7B61FF]/15 sm:scale-[1.06]"
                    : "border-[#F0EFF4]/10 bg-[#F0EFF4]/[0.04]"
                }`}
              >
                <div className="font-data text-[10px] uppercase tracking-[0.22em] text-[#F0EFF4]/50">{m.k}</div>
                <div className="mt-3 font-heading text-4xl font-bold tracking-[-0.05em] text-[#F0EFF4]">{m.v}</div>
                <div className="mt-1 font-drama text-lg italic text-[#F0EFF4]/55">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
