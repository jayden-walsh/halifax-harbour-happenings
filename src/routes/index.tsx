import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  LocateFixed,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { z } from "zod";

import { EventCard } from "@/components/event-card";
import { LocationDialog } from "@/components/location-dialog";
import { Logo } from "@/components/logo";
import { SiteHeader } from "@/components/site-header";
import { useEventLocation } from "@/hooks/use-event-location";
import {
  EVENT_CATEGORIES,
  EVENTS,
  filterAndSortEvents,
  formatEventDate,
  formatEventTime,
  type EventSort,
} from "@/lib/events";

const eventSearchSchema = z.object({
  q: z.string().default("").catch(""),
  category: z.string().default("All").catch("All"),
  sort: z.string().default("distance").catch("distance"),
});

export const Route = createFileRoute("/")({
  validateSearch: eventSearchSchema,
  head: () => ({
    meta: [
      { title: "Happen — Good plans, right around the corner" },
      {
        name: "description",
        content:
          "Find concerts, markets, screenings, and more around Halifax, sorted by what is closest to you.",
      },
      { property: "og:title", content: "Happen — Good plans, right around the corner" },
      {
        property: "og:description",
        content: "A curated guide to what is happening around Halifax, ranked by distance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { q, category, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [locationOpen, setLocationOpen] = useState(false);
  const { origin, status, error, selectLocation, requestCurrentLocation } = useEventLocation();

  const safeCategory = EVENT_CATEGORIES.some((value) => value === category) ? category : "All";
  const safeSort: EventSort = ["distance", "date", "price"].includes(sort)
    ? (sort as EventSort)
    : "distance";
  const filteredEvents = useMemo(
    () => filterAndSortEvents(EVENTS, origin, { query: q, category: safeCategory, sort: safeSort }),
    [origin, q, safeCategory, safeSort],
  );
  const featuredEvent = EVENTS.find((event) => event.featured) ?? EVENTS[0]!;
  const freeEventCount = EVENTS.filter((event) => event.price === 0).length;
  const neighborhoodCount = new Set(EVENTS.map((event) => event.neighborhood)).size;
  const hasFilters = q !== "" || safeCategory !== "All";

  const updateSearch = (updates: { q?: string; category?: string; sort?: string }) => {
    navigate({ to: ".", replace: true, search: (previous) => ({ ...previous, ...updates }) });
  };

  const scrollToEvents = () => {
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="overflow-clip bg-background text-foreground">
      <section className="relative min-h-svh">
        <SiteHeader locationLabel={origin.label} onLocationClick={() => setLocationOpen(true)} />

        <div className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-[1440px] items-center gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-12 lg:pb-16 lg:pt-0">
          <div className="relative z-10 max-w-3xl">
            <div className="hero-enter hero-delay-1 mb-7 flex items-center gap-3 text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-muted-foreground">
              <span className="size-2 rounded-full bg-accent-foreground" />
              Halifax, there’s plenty on
            </div>

            <h1 className="font-display text-[clamp(4rem,8.1vw,8rem)] font-extrabold leading-[0.84] tracking-[-0.085em]">
              <span className="hero-line hero-delay-2 block">Good plans.</span>
              <span className="hero-line hero-delay-3 block">Right around</span>
              <span className="hero-line hero-delay-4 block font-serif font-normal italic tracking-[-0.045em] text-accent-foreground">
                the corner.
              </span>
            </h1>

            <p className="hero-enter hero-delay-4 mt-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              A sharply curated list of what’s on in Halifax, sorted by what’s closest to you. Less
              scrolling. More going out.
            </p>

            <form
              className="hero-enter hero-delay-5 mt-8 flex max-w-xl items-center gap-2 rounded-[1.4rem] border border-border bg-card p-2 shadow-elegant sm:rounded-full"
              onSubmit={(event) => {
                event.preventDefault();
                scrollToEvents();
              }}
            >
              <Search className="ml-3 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={q}
                onChange={(event) => updateSearch({ q: event.target.value })}
                placeholder="What are you in the mood for?"
                aria-label="Search events"
                className="min-h-11 min-w-0 flex-1 bg-transparent text-sm font-medium outline-hidden placeholder:text-muted-foreground sm:text-base"
              />
              <button
                type="submit"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background transition-transform hover:-translate-y-0.5 sm:px-6"
              >
                <span className="hidden sm:inline">Find events</span>
                <span className="sm:hidden">Go</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </form>

            <button
              type="button"
              onClick={() => requestCurrentLocation(scrollToEvents)}
              className="hero-enter hero-delay-5 mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-muted-foreground transition-colors hover:text-foreground"
            >
              <LocateFixed
                className={status === "locating" ? "size-4 animate-spin" : "size-4"}
                aria-hidden="true"
              />
              {status === "locating" ? "Finding your location…" : "Or use my current location"}
            </button>

            <dl className="hero-enter hero-delay-5 mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-6 sm:gap-x-12">
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Curated events</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold">{EVENTS.length}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Neighbourhoods</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold">{neighborhoodCount}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Free to enter</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold">{freeEventCount}</dd>
              </div>
            </dl>
          </div>

          <div className="hero-media-wrap relative mx-auto w-full max-w-[540px] lg:mx-0 lg:justify-self-end">
            <div className="hero-enter hero-delay-3 absolute -left-5 -top-5 z-20 grid size-20 rotate-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg sm:-left-8 sm:size-24">
              <svg viewBox="0 0 32 32" className="size-9" aria-hidden="true">
                <path
                  d="M16 2c1.4 7.9 6.1 12.6 14 14-7.9 1.4-12.6 6.1-14 14-1.4-7.9-6.1-12.6-14-14C9.9 14.6 14.6 9.9 16 2Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="hero-image-reveal relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-secondary shadow-media sm:rounded-[2.75rem]">
              <img
                src={featuredEvent.image}
                alt={featuredEvent.imageAlt}
                width={1152}
                height={1440}
                fetchPriority="high"
                className="hero-image size-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/85 via-foreground/5 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full bg-card/90 px-4 py-2 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-card-foreground backdrop-blur-sm sm:left-7 sm:top-7">
                Featured this week
              </div>
              <Link
                to="/events/$eventId"
                params={{ eventId: featuredEvent.id }}
                className="group absolute inset-x-5 bottom-5 rounded-2xl text-background outline-offset-4 sm:inset-x-7 sm:bottom-7"
              >
                <p className="text-xs font-bold text-background/75">
                  {formatEventDate(featuredEvent.date)} · {formatEventTime(featuredEvent.date)}
                </p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <h2 className="max-w-sm font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.05em] sm:text-4xl">
                    {featuredEvent.title}
                  </h2>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
                    <ArrowRight className="size-5 -rotate-45" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-background/80">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {featuredEvent.venue} · ${featuredEvent.price}
                </p>
              </Link>
            </div>
          </div>
        </div>

        <Link
          to="/"
          hash="events"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-muted-foreground lg:flex"
          aria-label="Scroll to all events"
        >
          See what’s on
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
        </Link>
      </section>

      <div className="bg-foreground py-5 text-background">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-[0.68rem] font-extrabold uppercase tracking-[0.2em] sm:justify-between sm:px-8 lg:px-12">
          {EVENT_CATEGORIES.slice(1).map((item) => (
            <span key={item} className="flex items-center gap-3">
              <span className="size-1.5 rounded-full bg-primary" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <main id="events" className="scroll-mt-8">
        <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-accent-foreground">
                The full lineup
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-5xl font-extrabold leading-[0.94] tracking-[-0.065em] sm:text-7xl">
                All events.
                <br />
                <span className="font-serif font-normal italic tracking-[-0.035em]">
                  Nearest first.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground lg:pb-2 lg:text-right">
              Your starting point shapes the list. Change it anytime and watch the closest plans
              move to the top.
            </p>
          </div>

          <div className="mt-12 rounded-3xl border border-border bg-card p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setLocationOpen(true)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-4 py-2 text-left text-sm font-bold transition-colors hover:bg-muted"
              >
                <MapPin className="size-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">Near {origin.label}</span>
                <span className="text-xs font-semibold text-muted-foreground">Change</span>
              </button>
              <label className="flex min-h-12 items-center gap-3 rounded-full border border-border px-4 py-2 text-sm font-bold">
                <SlidersHorizontal className="size-4 text-muted-foreground" aria-hidden="true" />
                <span className="sr-only">Sort events</span>
                <select
                  value={safeSort}
                  onChange={(event) => updateSearch({ sort: event.target.value })}
                  className="min-w-0 flex-1 cursor-pointer bg-transparent outline-hidden"
                  aria-label="Sort events"
                >
                  <option value="distance">Closest first</option>
                  <option value="date">Soonest first</option>
                  <option value="price">Lowest price first</option>
                </select>
              </label>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-1" aria-label="Filter by category">
              {EVENT_CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={safeCategory === item}
                  onClick={() => updateSearch({ category: item })}
                  className={`min-h-10 shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    safeCategory === item
                      ? "bg-foreground text-background"
                      : "bg-background text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-2 mt-8 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
              {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
              {safeSort === "distance"
                ? ", closest first"
                : safeSort === "date"
                  ? ", soonest first"
                  : ", by price"}
            </p>
            {hasFilters ? (
              <button
                type="button"
                onClick={() => updateSearch({ q: "", category: "All" })}
                className="inline-flex items-center gap-1.5 rounded-sm text-sm font-bold hover:text-muted-foreground"
              >
                <X className="size-4" aria-hidden="true" />
                Clear filters
              </button>
            ) : null}
          </div>

          {filteredEvents.length > 0 ? (
            <div className="border-b border-border">
              {filteredEvents.map((event, index) => (
                <EventCard key={event.id} event={event} origin={origin} index={index} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-20 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-secondary">
                <Search className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight">
                Nothing matches that plan.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                Try a different search or clear the category filter to see the full Halifax lineup.
              </p>
              <button
                type="button"
                onClick={() => updateSearch({ q: "", category: "All" })}
                className="mt-6 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-background"
              >
                Show all events
              </button>
            </div>
          )}
        </section>

        <section id="how-it-works" className="scroll-mt-0 bg-foreground text-background">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-primary">
                  No endless scrolling
                </p>
                <h2 className="mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] sm:text-6xl">
                  From “maybe”
                  <br />
                  to <span className="font-serif font-normal italic text-primary">out there.</span>
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  [
                    "01",
                    "Pick your spot",
                    "Use your current location or choose a Halifax neighbourhood.",
                  ],
                  [
                    "02",
                    "Find your kind of night",
                    "Search, filter by category, and put the closest plans first.",
                  ],
                  [
                    "03",
                    "Go do something",
                    "Open an event for the full time, address, price, and details.",
                  ],
                ].map(([number, title, copy]) => (
                  <article
                    key={number}
                    className="step-card rounded-3xl border border-background/15 bg-background/5 p-6"
                  >
                    <span className="font-display text-5xl font-extrabold tracking-[-0.07em] text-primary">
                      {number}
                    </span>
                    <h3 className="mt-10 font-display text-xl font-extrabold tracking-tight">
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-background/65">{copy}</p>
                  </article>
                ))}
              </div>
            </div>
            <Link
              to="/"
              hash="events"
              className="mt-12 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground transition-transform hover:-translate-y-1"
            >
              Find your next plan
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 border-t border-background/15 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <Logo onDark />
          <p className="max-w-md text-xs leading-5 text-background/55">
            A sample city guide for Halifax. Event names, schedules, and admission details are
            illustrative.
          </p>
          <p className="text-xs font-semibold text-background/55">Made for getting out more.</p>
        </div>
      </footer>

      <LocationDialog
        open={locationOpen}
        onOpenChange={setLocationOpen}
        origin={origin}
        status={status}
        error={error}
        onSelect={selectLocation}
        onUseCurrent={requestCurrentLocation}
      />
    </div>
  );
}
