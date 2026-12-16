import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";

import {
  distanceInKilometers,
  formatDistance,
  formatEventTime,
  getEventDateParts,
  type CityEvent,
  type Coordinates,
} from "@/lib/events";

interface EventCardProps {
  event: CityEvent;
  origin: Coordinates;
  index: number;
}

export function EventCard({ event, origin, index }: EventCardProps) {
  const date = getEventDateParts(event.date);
  const distance = distanceInKilometers(origin, event.coordinates);

  return (
    <article
      className="event-row group rounded-3xl border border-border bg-card p-5 shadow-xs transition-colors duration-300 hover:border-foreground/30 sm:p-6"
      style={{ "--row-index": index } as React.CSSProperties}
      data-testid={`event-card-${event.id}`}
    >
      <Link
        to="/events/$eventId"
        params={{ eventId: event.id }}
        className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 gap-y-5 rounded-xl outline-offset-8 sm:grid-cols-[7rem_12rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6 lg:grid-cols-[8rem_15rem_minmax(0,1fr)_auto]"
      >
        <div className="flex flex-col items-center self-start rounded-2xl bg-secondary px-3 py-4 sm:self-center">
          <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
            {date.weekday}
          </span>
          <span className="mt-1 font-display text-4xl font-extrabold leading-none tracking-[-0.07em] sm:text-5xl">
            {date.day}
          </span>
          <span className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground">
            {date.month}
          </span>
        </div>

        <div className="relative col-start-2 aspect-[3/2] overflow-hidden rounded-2xl bg-secondary sm:col-start-2 sm:aspect-[4/3] lg:aspect-[3/2]">
          <img
            src={event.image}
            alt={event.imageAlt}
            width={1536}
            height={1024}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-card-foreground backdrop-blur-sm">
            {event.category}
          </span>
        </div>

        <div className="col-span-2 col-start-1 row-start-2 min-w-0 sm:col-span-1 sm:col-start-3 sm:row-start-1">
          <p className="text-xs font-bold text-muted-foreground">
            {formatEventTime(event.date)} · {event.duration}
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold leading-[1.05] tracking-[-0.045em] transition-colors group-hover:text-muted-foreground sm:text-3xl">
            {event.title}
          </h3>
          <p className="mt-3 flex items-start gap-1.5 text-sm leading-5 text-muted-foreground">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>
              {event.venue} · {event.neighborhood}
            </span>
          </p>
        </div>

        <div className="col-span-2 col-start-1 row-start-3 flex items-end justify-between gap-4 sm:col-span-1 sm:col-start-4 sm:row-start-1 sm:min-w-28 sm:flex-col sm:items-end sm:justify-center">
          <div className="sm:text-right">
            <p
              className="inline-flex rounded-full bg-secondary px-3 py-1 font-display text-sm font-extrabold"
              data-testid="event-distance"
            >
              {formatDistance(distance)}
            </p>
            <p className="mt-1 text-xs font-semibold text-muted-foreground">
              {event.price === 0 ? "Free entry" : `$${event.price} ticket`}
            </p>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
