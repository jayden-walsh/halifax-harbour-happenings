import { describe, expect, it } from "vitest";

import {
  DEFAULT_LOCATION,
  EVENTS,
  distanceInKilometers,
  filterAndSortEvents,
  formatDistance,
} from "@/lib/events";

describe("event discovery", () => {
  it("puts the closest event first for the selected location", () => {
    const target = EVENTS.find((event) => event.id === "halifax-after-dark-market")!;
    const result = filterAndSortEvents(EVENTS, target.coordinates, {
      query: "",
      category: "All",
      sort: "distance",
    });

    expect(result[0]?.id).toBe(target.id);
    expect(result[0] && distanceInKilometers(target.coordinates, result[0].coordinates)).toBe(0);
  });

  it("keeps every distance in ascending order when sorting by closest", () => {
    const result = filterAndSortEvents(EVENTS, DEFAULT_LOCATION, {
      query: "",
      category: "All",
      sort: "distance",
    });
    const distances = result.map((event) =>
      distanceInKilometers(DEFAULT_LOCATION, event.coordinates),
    );

    expect(distances).toEqual([...distances].sort((a, b) => a - b));
  });

  it("filters the complete list by category and search text", () => {
    const result = filterAndSortEvents(EVENTS, DEFAULT_LOCATION, {
      query: "seaport",
      category: "Food",
      sort: "distance",
    });

    expect(result.map((event) => event.id)).toEqual(["halifax-after-dark-market"]);
  });

  it("puts free events before paid events when sorting by price", () => {
    const result = filterAndSortEvents(EVENTS, DEFAULT_LOCATION, {
      query: "",
      category: "All",
      sort: "price",
    });

    expect(result[0]?.price).toBe(0);
    expect(result.at(-1)?.price).toBe(Math.max(...EVENTS.map((event) => event.price)));
  });

  it("formats short distances with one decimal place", () => {
    expect(formatDistance(1.26)).toBe("1.3 km");
    expect(formatDistance(0.02)).toBe("Very close");
  });
});
