const ITEMS = [
  "Why settle for great?",
  "Download 1.0.0",
  "Free forever",
  "Human × Machine",
  "Breakneck speed",
  "Unshackled",
  "All yours to conquer",
];

export default function Marquee() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-[#0A0A14]/20 bg-[#7B61FF] py-4 text-[#0A0A14]">
      <div className="animate-marquee flex w-max items-center whitespace-nowrap">
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex items-center" aria-hidden={k > 0}>
            {ITEMS.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className="px-8 font-data text-xs font-medium uppercase tracking-[0.22em] md:text-[13px]">{t}</span>
                <span className="font-drama text-xl italic leading-none">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
