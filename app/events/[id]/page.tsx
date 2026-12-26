
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import EventImageSlider from "./EventImageSlider";

export const dynamic = "force-dynamic";

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: event, error } = await supabase
    .from("events")
    .select("*, event_images(*)")
    .eq("id", id)
    .single();

  if (error || !event) notFound();

  const images = [...(event.event_images ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order
  );

  const endDate = event.end_date ?? event.start_date;

  return (
    <main className="font-serif [&_*]:font-serif min-h-screen bg-gradient-to-b from-[#f9d48f] to-[#ffffff]">

      {/* Event Header */}
      <section className="px-4 pb-8 pt-8 text-center sm:pt-16 ">
        <div className="mx-auto max-w-4xl">

          {/* <Link
            href="/events"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#6B1E2E]/30 px-5 py-2 text-sm font-semibold text-[#6B1E2E] transition-all duration-200 hover:bg-[#6B1E2E]/10 active:scale-95 active:bg-[#6B1E2E] active:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1E2E]"          >
            ← Back to Events
          </Link> */}

          {/* <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#9A672A]">
            ISKCON • Events & Festivals
          </p> */}

          <h1 className="font-serif text-3xl font-bold text-[#6B1E2E] sm:text-4xl sm:pb-3 md:text-5xl">
            {event.name}
          </h1>

          <div className="  mb-2 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B58A45]" />
            <span className="text-[#B58A45]">✦</span>
            <span className="h-px w-12 bg-[#B58A45]" />
          </div>

          <p className="text-md  sm:pt-4 sm:pb-6 lining-nums font-mono font-bold text-[#49372D] md:text-2xl">
            {formatDate(event.start_date)}
            {endDate !== event.start_date &&
              ` - ${formatDate(endDate)}`}
          </p>

        </div>
      </section>

      {/* Main Content: 60% Slider + 40% Description */}
      <section className="mx-auto max-w-[1440px] px-4 pb-16  lg:px-8">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-10">

          {/* Left: Image Slider */}
          {images.length > 0 && (
            <div className="min-w-0">
              <EventImageSlider
                images={images}
                eventName={event.name}
              />
            </div>
          )}

          {/* Right: Complete Markdown Description */}
          {event.description && (
            <div className="min-w-0 lg:sticky lg:top-24">

              <article
                className="
                  prose prose-lg max-w-none
                  prose-headings:font-serif
                  prose-headings:text-[#6B1E2E]
                  prose-headings:font-bold
                  prose-p:text-[#49372D]
                  prose-p:leading-8
                  prose-p:my-4
                  prose-strong:text-[#6B1E2E]
                  prose-li:text-[#49372D]
                  prose-li:my-1
                  prose-a:text-[#9A672A]
                  prose-a:underline
                  prose-ul:my-4
                  prose-ol:my-4
                  prose-blockquote:border-[#B58A45]
                  prose-blockquote:text-[#49372D]
                  prose-table:text-[#49372D]
                "
              >
<div className="text-[17px] leading-8 text-[#49372D] sm:text-[23px] sm:leading-9 [&_strong]:text-[18px] [&_strong]:font-semibold [&_strong]:text-[#6B1E2E] sm:[&_strong]:text-[23px]">  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {event.description}
  </ReactMarkdown>
</div>
              </article>

            </div>
          )}

        </div>

      </section>

      {/* Back Navigation */}
      <div className="pb-16 text-center sm:text-2xl">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 rounded-full bg-[#6B1E2E] px-7 py-2 font-semibold text-white transition-all duration-200 hover:bg-[#541522] active:scale-95 active:bg-[#6B1E2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1E2E]"        >
          ← Explore More
        </Link>
      </div>

    </main>
  );
}
