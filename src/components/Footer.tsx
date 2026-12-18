import { scrollToId } from "../lib/scroll";

const NAV = [
  { id: "instruments", label: "Instruments" },
  { id: "manifesto", label: "Manifesto" },
  { id: "protocol", label: "Protocol" },
  { id: "download", label: "Get it" },
];

const linkCls =
  "inline-block text-sm text-[#F0EFF4]/60 transition-[color,translate] duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-px hover:text-[#F0EFF4]";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[4rem] bg-[#0A0A14] px-6 pb-10 pt-20 text-[#F0EFF4] md:px-16 md:pt-28">
      <div className="mx-auto grid max-w-[1280px] gap-14 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <div className="text-2xl font-bold tracking-tighter">
            HERMES<span className="ml-1.5 font-drama text-[1.7rem] font-normal italic tracking-normal">Agent</span>
          </div>
          <p className="mt-4 max-w-xs font-drama text-2xl italic leading-snug text-[#F0EFF4]/70">Why settle for great?</p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#F0EFF4]/10 bg-[#F0EFF4]/[0.04] px-4 py-2.5 font-data text-[11px] uppercase tracking-[0.18em] text-[#F0EFF4]/70">
            <span className="relative flex h-2.5 w-2.5">
              <span className="ping-soft absolute inset-0 rounded-full bg-[#4ADE80]" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#4ADE80]" />
            </span>
            System operational
          </div>
        </div>

        <div>
          <h4 className="font-data text-[11px] uppercase tracking-[0.22em] text-[#7B61FF]">Navigate</h4>
          <ul className="mt-5 space-y-3">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(n.id);
                  }}
                  className={linkCls}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-data text-[11px] uppercase tracking-[0.22em] text-[#7B61FF]">Get it</h4>
          <ul className="mt-5 space-y-3">
            <li>
              <a href="https://hermesagent.com" target="_blank" rel="noopener noreferrer" className={linkCls}>
                Download 1.0.0
              </a>
            </li>
            <li>
              <a href="https://hermesagent.com" target="_blank" rel="noopener noreferrer" className={linkCls}>
                hermesagent.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-data text-[11px] uppercase tracking-[0.22em] text-[#7B61FF]">Legal</h4>
          <ul className="mt-5 space-y-3">
            {["Privacy", "Terms", "Licence"].map((l) => (
              <li key={l}>
                <a href="https://hermesagent.com" target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none mt-20 select-none text-center font-drama text-[clamp(4rem,17vw,16rem)] italic leading-[0.85] tracking-[-0.03em] text-[#F0EFF4]/[0.05]"
      >
        beyond great.
      </div>

      <div className="mx-auto mt-8 flex max-w-[1280px] flex-col items-start justify-between gap-3 border-t border-[#F0EFF4]/10 pt-6 font-data text-[11px] uppercase tracking-[0.16em] text-[#F0EFF4]/40 md:flex-row md:items-center">
        <span>© 2026 Hermes Agent · v1.0.0</span>
        <span>Human × Machine · Breakneck speed</span>
      </div>
    </footer>
  );
}
