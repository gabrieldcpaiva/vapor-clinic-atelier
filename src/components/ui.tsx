import type { MouseEventHandler, ReactNode } from "react";

type Variant = "plasma" | "void" | "outline";

const EASE = "ease-[cubic-bezier(0.25,0.46,0.45,0.94)]";

const styles: Record<Variant, { base: string; slide: string }> = {
  plasma: {
    base: "bg-[#7B61FF] text-[#F0EFF4] hover:text-[#0A0A14]",
    slide: "bg-[#F0EFF4]",
  },
  void: {
    base: "bg-[#0A0A14] text-[#F0EFF4]",
    slide: "bg-[#7B61FF]",
  },
  outline: {
    base: "border border-[#F0EFF4]/25 text-[#F0EFF4] hover:text-[#0A0A14]",
    slide: "bg-[#F0EFF4]",
  },
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  variant?: Variant;
  className?: string;
  external?: boolean;
};

/** Magnetic button: scale(1.03) + 1px lift on hover, sliding colour layer, overflow-hidden. */
export function Button({ children, href, onClick, variant = "plasma", className = "", external }: ButtonProps) {
  const s = styles[variant];
  const cls = `group relative inline-flex items-center justify-center overflow-hidden rounded-full font-heading font-semibold tracking-tight transition-[scale,translate,color,box-shadow] duration-500 ${EASE} hover:scale-[1.03] hover:-translate-y-px ${s.base} ${className}`;
  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ${EASE} group-hover:translate-y-0 ${s.slide}`}
      />
      <span className="relative z-10 inline-flex items-center gap-3">{children}</span>
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 font-data text-[11px] uppercase tracking-[0.22em] ${
        light ? "text-[#F0EFF4]/60" : "text-[#18181B]/55"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#7B61FF]" />
      {children}
    </span>
  );
}

/** Lift-on-hover text link */
export function NavLink({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href: string }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`inline-block text-[13px] font-medium tracking-tight opacity-75 transition-[opacity,translate] duration-300 ${EASE} hover:-translate-y-px hover:opacity-100`}
    >
      {children}
    </a>
  );
}
