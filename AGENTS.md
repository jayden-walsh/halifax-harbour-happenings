<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Event discovery architecture

- Keep the curated event catalog in `src/lib/events.ts` as the single source for list and detail views, so dates, venues, and coordinates cannot drift apart.
- Keep event search, category, and sort state in the index route's validated URL search parameters, so filtered lineups are shareable and survive navigation.
- Calculate distance in kilometers with the shared haversine helpers in `src/lib/events.ts`; browser geolocation stays behind user actions in `use-event-location.ts` to preserve SSR compatibility.
- Treat event names, schedules, venues, and prices as illustrative sample content unless a real event-data source is connected.
- Keep the event purchase control in `src/components/buy-button.tsx` as a native disabled button with no payment handlers until activation is requested, so visual ticket UI cannot initiate a purchase.
