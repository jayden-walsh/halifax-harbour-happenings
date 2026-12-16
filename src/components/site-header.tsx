import { Link } from "@tanstack/react-router";
import { ChevronDown, MapPin } from "lucide-react";

import { Logo } from "@/components/logo";

interface SiteHeaderProps {
  locationLabel?: string;
  onLocationClick?: () => void;
}

export function SiteHeader({ locationLabel, onLocationClick }: SiteHeaderProps) {
  return (
    <header className="relative z-40 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
      <Logo />
      <nav
        className="hidden items-center gap-8 text-sm font-semibold md:flex"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          hash="events"
          className="rounded-sm transition-colors hover:text-muted-foreground"
        >
          Browse events
        </Link>
        <Link
          to="/"
          hash="how-it-works"
          className="rounded-sm transition-colors hover:text-muted-foreground"
        >
          How it works
        </Link>
      </nav>
      {locationLabel && onLocationClick ? (
        <button
          type="button"
          onClick={onLocationClick}
          className="inline-flex min-h-10 max-w-[12rem] items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-bold shadow-xs transition-colors hover:bg-secondary sm:max-w-none sm:px-4 sm:text-sm"
        >
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{locationLabel}</span>
          <ChevronDown className="size-3.5 shrink-0" aria-hidden="true" />
        </button>
      ) : (
        <Link
          to="/"
          hash="events"
          className="inline-flex min-h-10 items-center rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background transition-transform hover:-translate-y-0.5"
        >
          Find an event
        </Link>
      )}
    </header>
  );
}
