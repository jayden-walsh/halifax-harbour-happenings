import { Ticket } from "lucide-react";

export function BuyButton() {
  return (
    <button
      type="button"
      disabled
      aria-describedby="purchase-status"
      className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-primary-foreground opacity-70"
    >
      <Ticket className="size-4" aria-hidden="true" />
      Buy
    </button>
  );
}
