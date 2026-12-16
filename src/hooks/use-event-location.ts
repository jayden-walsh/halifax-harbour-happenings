import { useCallback, useState } from "react";

import { DEFAULT_LOCATION, type EventLocation } from "@/lib/events";

type LocationStatus = "idle" | "locating" | "ready" | "error";

export function useEventLocation() {
  const [origin, setOrigin] = useState<EventLocation>(DEFAULT_LOCATION);
  const [status, setStatus] = useState<LocationStatus>("idle");
  const [error, setError] = useState("");

  const selectLocation = useCallback((location: EventLocation) => {
    setOrigin(location);
    setStatus("ready");
    setError("");
  }, []);

  const requestCurrentLocation = useCallback((onSuccess?: () => void) => {
    if (!("geolocation" in navigator)) {
      setStatus("error");
      setError("This browser cannot find your location. Choose a neighborhood instead.");
      return;
    }

    setStatus("locating");
    setError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setOrigin({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          label: "Your current location",
        });
        setStatus("ready");
        onSuccess?.();
      },
      () => {
        setStatus("error");
        setError(
          "We could not access your location. Allow location access or choose a neighborhood.",
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, []);

  return { origin, status, error, selectLocation, requestCurrentLocation };
}
