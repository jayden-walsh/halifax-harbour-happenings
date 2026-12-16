import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  MapPin,
  Ticket,
} from "lucide-react";
import { useState } from "react";

import { BuyButton } from "@/components/buy-button";
import { SiteHeader } from "@/components/site-header";
import { formatEventDate, formatEventTime, getEventById } from "@/lib/events";

export const Route = createFileRoute("/events/$eventId")({
  loader: ({ params }) => {
    const event = getEventById(params.eventId);
    if (!event) throw notFound();
    return event;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} | Happen` : "Event not found | Happen" },
      {
        name: "description",
        content: loaderData?.description ?? "Find your next event in Halifax with Happen.",
      },
      {
        property: "og:title",
        content: loaderData ? `${loaderData.title} | Happen` : "Event not found | Happen",
      },
      {
        property: "og:description",
        content: loaderData?.description ?? "Find your next event in Halifax with Happen.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventDetail,
  notFoundComponent: EventNotFound,
  errorComponent: EventError,
});

function EventDetail() {
  const event = Route.useLoaderData();
  const [shareState, setShareState] = useState<"idle" | "copied" | "error">("idle");

  const copyEventLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareState("copied");
    } catch {
      setShareState("error");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-6 sm:px-8 lg:px-12">
          <Link
            to="/"
            hash="events"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to all events
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border bg-secondary shadow-media lg:sticky lg:top-8">
              <img
                src={event.image}
                alt={event.imageAlt}
                width={event.featured ? 1152 : 1536}
                height={event.featured ? 1440 : 1024}
                fetchPriority="high"
                className="size-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-primary px-4 py-2 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-primary-foreground sm:left-7 sm:top-7">
                {event.category}
              </span>
            </div>

            <div className="py-2 lg:py-8">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-accent-foreground">
                {event.neighborhood} · Halifax guide
              </p>
              <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                {event.title}
              </h1>
              <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                {event.description}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-4">
                  <CalendarDays className="size-5 text-accent-foreground" aria-hidden="true" />
                  <p className="mt-4 text-xs font-semibold text-muted-foreground">Date</p>
                  <p className="mt-1 text-sm font-extrabold">{formatEventDate(event.date)}, 2026</p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4">
                  <Clock3 className="size-5 text-accent-foreground" aria-hidden="true" />
                  <p className="mt-4 text-xs font-semibold text-muted-foreground">Time</p>
                  <p className="mt-1 text-sm font-extrabold">
                    {formatEventTime(event.date)}–{formatEventTime(event.endDate)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4 sm:col-span-2">
                  <MapPin className="size-5 text-accent-foreground" aria-hidden="true" />
                  <p className="mt-4 text-xs font-semibold text-muted-foreground">{event.venue}</p>
                  <p className="mt-1 text-sm font-extrabold">{event.address}</p>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-border bg-card p-5 shadow-elegant sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-full bg-secondary">
                      <Ticket className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground">Admission</p>
                      <p className="mt-0.5 font-display text-xl font-extrabold">
                        {event.price === 0 ? "Free entry" : `$${event.price} per person`}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-muted-foreground">{event.duration}</span>
                </div>
                <div className="mt-5 border-t border-dashed border-border pt-5">
                  <BuyButton />
                  <p
                    id="purchase-status"
                    className="mt-3 text-center text-xs font-semibold text-muted-foreground"
                  >
                    Ticket purchasing is not available yet.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={copyEventLink}
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-extrabold text-foreground transition-colors hover:bg-secondary"
              >
                {shareState === "copied" ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
                {shareState === "copied"
                  ? "Event link copied"
                  : shareState === "error"
                    ? "Could not copy link — try again"
                    : "Share this event"}
              </button>
            </div>
          </div>

          <section className="mt-16 grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-accent-foreground">
                Before you go
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.05em]">
                The useful details.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {event.highlights.map((highlight, index) => (
                <div key={highlight} className="rounded-2xl border border-border bg-card p-5">
                  <span className="font-display text-3xl font-extrabold text-accent-foreground">
                    0{index + 1}
                  </span>
                  <p className="mt-5 text-sm font-semibold leading-6">{highlight}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-foreground p-8 text-background sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-xs font-bold text-background/60">Not quite your scene?</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
                There’s more happening nearby.
              </h2>
            </div>
            <Link
              to="/"
              hash="events"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Browse the lineup
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function EventNotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-5 text-center">
      <div>
        <p className="font-display text-8xl font-extrabold tracking-[-0.08em] text-primary">404</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight">
          That event has left the calendar.
        </h1>
        <p className="mt-4 text-muted-foreground">
          The link may be old, but there are plenty more plans to find.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background"
        >
          Browse all events
        </Link>
      </div>
    </div>
  );
}

function EventError({ error, reset }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="grid min-h-screen place-items-center bg-background px-5 text-center">
      <div>
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          This event didn’t load.
        </h1>
        <p className="mt-4 text-muted-foreground">
          Try loading it again or return to the full lineup.
        </p>
        <button
          onClick={reset}
          className="mt-8 rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
