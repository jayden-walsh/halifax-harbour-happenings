export const EVENT_CATEGORIES = [
  "All",
  "Music",
  "Film",
  "Food",
  "Art",
  "Fitness",
  "Comedy",
  "Books",
  "Shopping",
] as const;

export type EventCategory = Exclude<(typeof EVENT_CATEGORIES)[number], "All">;
export type EventSort = "distance" | "date" | "price";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface EventLocation extends Coordinates {
  label: string;
}

export interface CityEvent {
  id: string;
  title: string;
  shortTitle: string;
  category: EventCategory;
  date: string;
  endDate: string;
  venue: string;
  neighborhood: string;
  address: string;
  coordinates: Coordinates;
  price: number;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  duration: string;
  featured?: boolean;
}

export const DEFAULT_LOCATION: EventLocation = {
  lat: 44.6475,
  lng: -63.5706,
  label: "Downtown Halifax",
};

export const LOCATION_PRESETS: EventLocation[] = [
  DEFAULT_LOCATION,
  { lat: 44.6568, lng: -63.5808, label: "North End Halifax" },
  { lat: 44.6656, lng: -63.5687, label: "Downtown Dartmouth" },
  { lat: 44.6284, lng: -63.6066, label: "Armdale" },
];

export const EVENTS: CityEvent[] = [
  {
    id: "waterfront-cinema-winter-nights",
    title: "Waterfront Cinema: Winter Nights",
    shortTitle: "Waterfront Cinema",
    category: "Film",
    date: "2026-12-16T19:30:00-04:00",
    endDate: "2026-12-16T22:00:00-04:00",
    venue: "The Lantern Terrace",
    neighborhood: "Halifax Waterfront",
    address: "1709 Lower Water St, Halifax, NS",
    coordinates: { lat: 44.6439, lng: -63.5667 },
    price: 18,
    image: "/images/halifax-waterfront-cinema.jpg",
    imageAlt: "Moviegoers in winter coats watching a rooftop screening above Halifax Harbour",
    description:
      "A cozy heated-terrace screening above the Halifax lights. Bring a layer, settle into a canvas chair, and watch a crowd-pleasing winter classic with the harbour as the backdrop.",
    highlights: [
      "Blankets and hot cider included",
      "Doors open 45 minutes early",
      "Screening moves indoors for poor weather",
    ],
    duration: "2 hr 30 min",
    featured: true,
  },
  {
    id: "blue-hour-jazz-session",
    title: "Blue Hour Jazz Session",
    shortTitle: "Blue Hour Jazz",
    category: "Music",
    date: "2026-12-17T20:00:00-04:00",
    endDate: "2026-12-17T23:00:00-04:00",
    venue: "The Seahorse Tavern",
    neighborhood: "Downtown Halifax",
    address: "1665 Argyle St, Halifax, NS",
    coordinates: { lat: 44.6466, lng: -63.5736 },
    price: 24,
    image: "/images/jazz-listening-bar.jpg",
    imageAlt: "A saxophonist performing with a jazz trio in a warm listening bar",
    description:
      "Three sets, no distractions. An intimate night of contemporary jazz in a room built for listening, featuring a rotating Atlantic Canadian trio and a short late-night open session.",
    highlights: [
      "Two full sets plus an open session",
      "Limited seated capacity",
      "Bar snacks available",
    ],
    duration: "3 hr",
  },
  {
    id: "halifax-after-dark-market",
    title: "Halifax After Dark Market",
    shortTitle: "Halifax Night Market",
    category: "Food",
    date: "2026-12-19T17:00:00-04:00",
    endDate: "2026-12-19T23:00:00-04:00",
    venue: "Halifax Seaport Market",
    neighborhood: "South End",
    address: "1209 Marginal Rd, Halifax, NS",
    coordinates: { lat: 44.6387, lng: -63.5697 },
    price: 0,
    image: "/images/halifax-night-market.jpg",
    imageAlt: "Friends browsing colorful food stalls at a lively Halifax night market",
    description:
      "Come hungry. This one-night market gathers independent vendors serving noodles, seafood, pastries, and warming drinks under the lights at the Seaport.",
    highlights: [
      "Free entry with food sold separately",
      "Vegetarian options at most stalls",
      "Family-friendly before 8 PM",
    ],
    duration: "6 hr",
  },
  {
    id: "soft-systems-immersive-art",
    title: "Soft Systems: Immersive Art",
    shortTitle: "Soft Systems",
    category: "Art",
    date: "2026-12-18T11:00:00-04:00",
    endDate: "2026-12-18T20:00:00-04:00",
    venue: "Art Gallery of Nova Scotia",
    neighborhood: "Downtown Halifax",
    address: "1723 Hollis St, Halifax, NS",
    coordinates: { lat: 44.6444, lng: -63.5719 },
    price: 22,
    image: "/images/immersive-art.jpg",
    imageAlt: "Visitors walking beneath colorful suspended sculptures in an art gallery",
    description:
      "Walk through a room-sized composition of translucent fabric, shifting color, and soft light. This self-guided exhibition rewards slow looking and unhurried wandering.",
    highlights: [
      "Timed entry every 30 minutes",
      "Step-free gallery access",
      "Photography welcome without flash",
    ],
    duration: "45–60 min",
  },
  {
    id: "sunrise-harbour-run-club",
    title: "Sunrise Harbour Run Club",
    shortTitle: "Sunrise Run Club",
    category: "Fitness",
    date: "2026-12-20T07:30:00-04:00",
    endDate: "2026-12-20T09:00:00-04:00",
    venue: "Halifax Waterfront Boardwalk",
    neighborhood: "Halifax Waterfront",
    address: "1655 Lower Water St, Halifax, NS",
    coordinates: { lat: 44.647, lng: -63.568 },
    price: 0,
    image: "/images/halifax-run-club.jpg",
    imageAlt: "A friendly run club on the Halifax waterfront in golden sunrise light",
    description:
      "An easygoing 5K along the boardwalk and back, with pace groups for everyone. Meet by the harbour, leave your bag at the hosted check-in, and finish with coffee.",
    highlights: ["Three pace groups plus walkers", "Free bag check", "Coffee stop after the run"],
    duration: "1 hr 30 min",
  },
  {
    id: "no-notes-comedy-night",
    title: "No Notes Comedy Night",
    shortTitle: "No Notes Comedy",
    category: "Comedy",
    date: "2026-12-17T21:00:00-04:00",
    endDate: "2026-12-17T22:30:00-04:00",
    venue: "The Bus Stop Theatre",
    neighborhood: "North End",
    address: "2203 Gottingen St, Halifax, NS",
    coordinates: { lat: 44.6527, lng: -63.5828 },
    price: 12,
    image: "/images/comedy-cellar.jpg",
    imageAlt: "A comedian performing under a spotlight to a laughing intimate audience",
    description:
      "Five comics, one tiny stage, and absolutely no recycled material. A fast-moving showcase of new jokes in a close-up room where every seat feels part of the show.",
    highlights: ["Five emerging local comics", "Doors open at 8:30 PM", "18+ show"],
    duration: "1 hr 30 min",
  },
  {
    id: "after-hours-poetry",
    title: "After Hours Poetry",
    shortTitle: "After Hours Poetry",
    category: "Books",
    date: "2026-12-18T19:00:00-04:00",
    endDate: "2026-12-18T21:00:00-04:00",
    venue: "The Open Book",
    neighborhood: "Downtown Halifax",
    address: "1546 Barrington St, Halifax, NS",
    coordinates: { lat: 44.6457, lng: -63.5736 },
    price: 8,
    image: "/images/bookstore-poetry.jpg",
    imageAlt: "A poet reading to a small audience inside a warm independent bookstore",
    description:
      "An evening of new work between the bookshelves. Three featured local poets read first, followed by a friendly open mic for anyone with a page to share.",
    highlights: [
      "Open mic sign-up at the door",
      "Featured readers begin at 7:30 PM",
      "Ticket includes tea or coffee",
    ],
    duration: "2 hr",
  },
  {
    id: "alderney-design-market",
    title: "Alderney Design Market",
    shortTitle: "Alderney Design Market",
    category: "Shopping",
    date: "2026-12-20T11:00:00-04:00",
    endDate: "2026-12-20T18:00:00-04:00",
    venue: "Alderney Landing",
    neighborhood: "Downtown Dartmouth",
    address: "2 Ochterloney St, Dartmouth, NS",
    coordinates: { lat: 44.6656, lng: -63.5687 },
    price: 0,
    image: "/images/design-market.jpg",
    imageAlt: "Shoppers browsing ceramics and textiles at a bright local design market",
    description:
      "Meet the people behind the objects. A bright harbour-side market full of independent Nova Scotian ceramists, textile artists, printmakers, and small-batch homeware brands.",
    highlights: [
      "More than 40 independent makers",
      "Free gift-wrapping station",
      "Step-free entrance",
    ],
    duration: "7 hr",
  },
];

export function getEventById(id: string) {
  return EVENTS.find((event) => event.id === id);
}

export function distanceInKilometers(from: Coordinates, to: Coordinates): number {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const earthRadiusKilometers = 6371;
  const latDelta = toRadians(to.lat - from.lat);
  const lngDelta = toRadians(to.lng - from.lng);
  const fromLat = toRadians(from.lat);
  const toLat = toRadians(to.lat);

  const a =
    Math.sin(latDelta / 2) ** 2 + Math.cos(fromLat) * Math.cos(toLat) * Math.sin(lngDelta / 2) ** 2;

  return 2 * earthRadiusKilometers * Math.asin(Math.sqrt(a));
}

export function formatDistance(distance: number): string {
  if (distance < 0.1) return "Very close";
  if (distance < 10) return `${distance.toFixed(1)} km`;
  return `${Math.round(distance)} km`;
}

interface FilterOptions {
  query: string;
  category: string;
  sort: EventSort;
}

export function filterAndSortEvents(
  events: CityEvent[],
  origin: Coordinates,
  { query, category, sort }: FilterOptions,
): CityEvent[] {
  const normalizedQuery = query.trim().toLowerCase();

  return events
    .filter((event) => {
      const matchesCategory = category === "All" || event.category === category;
      const searchableText =
        `${event.title} ${event.venue} ${event.neighborhood} ${event.category}`.toLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    })
    .sort((a, b) => {
      if (sort === "date") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sort === "price")
        return a.price - b.price || new Date(a.date).getTime() - new Date(b.date).getTime();
      return (
        distanceInKilometers(origin, a.coordinates) - distanceInKilometers(origin, b.coordinates) ||
        new Date(a.date).getTime() - new Date(b.date).getTime()
      );
    });
}

const eventDateFormatter = new Intl.DateTimeFormat("en-CA", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "America/Halifax",
});

const eventTimeFormatter = new Intl.DateTimeFormat("en-CA", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Halifax",
});

export function formatEventDate(date: string) {
  return eventDateFormatter.format(new Date(date));
}

export function formatEventTime(date: string) {
  return eventTimeFormatter.format(new Date(date));
}

export function getEventDateParts(date: string) {
  const value = new Date(date);
  return {
    month: new Intl.DateTimeFormat("en-CA", { month: "short", timeZone: "America/Halifax" }).format(
      value,
    ),
    day: new Intl.DateTimeFormat("en-CA", { day: "2-digit", timeZone: "America/Halifax" }).format(
      value,
    ),
    weekday: new Intl.DateTimeFormat("en-CA", {
      weekday: "short",
      timeZone: "America/Halifax",
    }).format(value),
  };
}
