import { Link } from "@tanstack/react-router";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 rounded-sm font-display text-[1.65rem] font-extrabold tracking-[-0.075em] text-foreground outline-offset-4"
      aria-label="Happen home"
    >
      <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
        <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
          <path
            d="M16 2c1.4 7.9 6.1 12.6 14 14-7.9 1.4-12.6 6.1-14 14-1.4-7.9-6.1-12.6-14-14C9.9 14.6 14.6 9.9 16 2Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className={onDark ? "text-background" : "text-foreground"}>happen</span>
    </Link>
  );
}
