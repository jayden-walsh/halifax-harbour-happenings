import * as Dialog from "@radix-ui/react-dialog";
import { Check, LocateFixed, MapPin, X } from "lucide-react";

import { LOCATION_PRESETS, type EventLocation } from "@/lib/events";

interface LocationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  origin: EventLocation;
  status: "idle" | "locating" | "ready" | "error";
  error: string;
  onSelect: (location: EventLocation) => void;
  onUseCurrent: (onSuccess?: () => void) => void;
}

export function LocationDialog({
  open,
  onOpenChange,
  origin,
  status,
  error,
  onSelect,
  onUseCurrent,
}: LocationDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/45 backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-card p-6 shadow-2xl outline-none data-[state=open]:animate-in data-[state=open]:zoom-in-95 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-display text-2xl font-extrabold tracking-tight">
                Where should we look?
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
                Pick a starting point and we’ll put the closest plans first.
              </Dialog.Description>
            </div>
            <Dialog.Close
              className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary transition-colors hover:bg-muted"
              aria-label="Close location picker"
            >
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <button
            type="button"
            onClick={() => onUseCurrent(() => onOpenChange(false))}
            disabled={status === "locating"}
            className="mt-6 flex w-full items-center gap-3 rounded-2xl bg-foreground p-4 text-left text-background transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <LocateFixed
                className={status === "locating" ? "size-5 animate-spin" : "size-5"}
                aria-hidden="true"
              />
            </span>
            <span>
              <span className="block text-sm font-bold">
                {status === "locating" ? "Finding you…" : "Use my current location"}
              </span>
              <span className="mt-0.5 block text-xs text-background/70">
                Your location is only used in this browser.
              </span>
            </span>
          </button>

          {error ? (
            <p className="mt-3 text-sm font-medium text-destructive" role="alert">
              {error}
            </p>
          ) : null}

          <div className="my-5 flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            Or choose a neighborhood
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="space-y-2">
            {LOCATION_PRESETS.map((location) => {
              const selected = origin.label === location.label;
              return (
                <button
                  type="button"
                  key={location.label}
                  onClick={() => {
                    onSelect(location);
                    onOpenChange(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-left text-sm font-semibold transition-colors hover:border-border hover:bg-secondary"
                >
                  <MapPin className="size-4 text-muted-foreground" aria-hidden="true" />
                  <span className="flex-1">{location.label}</span>
                  {selected ? <Check className="size-4" aria-label="Selected" /> : null}
                </button>
              );
            })}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
