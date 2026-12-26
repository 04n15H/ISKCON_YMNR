
import { supabase } from "@/lib/supabase";
import EventsClient from "./EventsClient";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const { data: events, error } = await supabase
    .from("events")
    .select("*, event_images(*)")
    .order("start_date", { ascending: true });

  if (error) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#f9d48f] to-[#ffffff] p-6">
        <p className="text-[#6B1E2E]">{error.message}</p>
      </main>
    );
  }

  return <EventsClient events={events ?? []} />;
}
