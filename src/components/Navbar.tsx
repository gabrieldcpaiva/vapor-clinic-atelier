import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownToLine } from "lucide-react";
import { Button, NavLink } from "./ui";
import { scrollToId } from "../lib/scroll";

const LINKS = [
  { id: "instruments", label: "Instruments" },
  { id: "manifesto", label: "Manifesto" },
  { id: "protocol", label: "Protocol" },
  { id: "download", label: "Get it" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-pill", { y: -60, opacity: 0, duration: 1.3, ease: "power3.out", delay: 0.5 });
      ScrollTrigger.create({
        trigger: "#hero",
        start: "bottom top+=90",
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3">
      <nav
        className={`nav-pill pointer-events-auto flex items-center gap-3 rounded-full border py-2 pl-5 pr-2 transition-[background-color,color,border-color,box-shadow,backdrop-filter] duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] md:gap-9 ${
          scrolled
            ? "border-[#18181B]/10 bg-[#F0EFF4]/60 text-[#0A0A14] shadow-[0_18px_50px_-20px_rgba(10,10,20,0.35)] backdrop-blur-xl"
            : "border-[#F0EFF4]/10 bg-[#0A0A14]/0 text-[#F0EFF4] backdrop-blur-[2px]"
        }`}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("hero");
          }}
          className="flex items-center gap-2 text-[15px] font-bold tracking-tighter"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="ping-soft absolute inset-0 rounded-full bg-[#7B61FF]" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-[#7B61FF]" />
          </span>
          <span>
            HERMES<span className="ml-1 font-drama text-[19px] font-normal italic tracking-normal">Agent</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <NavLink key={l.id} href={`#${l.id}`} onClick={() => scrollToId(l.id)}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <Button href="https://hermesagent.com" external className="px-4 py-2.5 text-[13px] md:px-5">
          <ArrowDownToLine size={14} strokeWidth={2.2} />
          Download
        </Button>
      </nav>
    </div>
  );
}
