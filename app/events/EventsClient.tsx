
"use client";

import { useMemo, useState, useEffect, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";

type Event = {
  id: string;
  name: string;
  description?: string | null;
  start_date: string;
  end_date?: string | null;
  event_images?: {
    id: string;
    url: string;
    sort_order: number;
  }[];
};

type Category = "live" | "upcoming" | "past";

const STORAGE_KEY = "iskcon-events-mobile-state";

function getToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getEventSearchText(event: Event) {
  const dates = [
    event.start_date,
    event.end_date,
    formatDate(event.start_date),
    formatDate(event.end_date ?? event.start_date),
  ];

  return dates.join(" ").toLowerCase();
}

function getDescription(description?: string | null) {
  return (description ?? "")
    .replace(/[#*`_~>\[\]()!]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function MandalaDecoration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Golden aura */}
      <div className="animate-aura-drift absolute inset-[16%] rounded-full bg-[#C69B45]/30 blur-3xl" />

      {/* Outer mandala */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute inset-0 h-full w-full text-[#C69B45]/25 animate-mandala-reverse"
      >
        <circle cx="200" cy="200" r="196" stroke="currentColor" strokeWidth="1" strokeDasharray="4 7" />
        <circle cx="200" cy="200" r="186" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="122" stroke="currentColor" strokeWidth="1.2" />

        <defs>
          <path
            id="outer-petal"
            d="M 200 16 C 227 48 232 73 200 100 C 168 73 173 48 200 16 Z"
          />
        </defs>

        {Array.from({ length: 16 }).map((_, i) => (
          <g
            key={i}
            transform={`rotate(${i * 22.5} 200 200)`}
          >
            <use
              href="#outer-petal"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="currentColor"
              strokeWidth="1.35"
            />
            <line
              x1="200"
              y1="30"
              x2="200"
              y2="72"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </g>
        ))}

        <circle cx="200" cy="200" r="66" stroke="currentColor" strokeWidth="1.25" />

        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * Math.PI) / 8;
          return (
            <circle
              key={i}
              cx={200 + 58 * Math.cos(angle)}
              cy={200 + 58 * Math.sin(angle)}
              r="1.8"
              fill="currentColor"
            />
          );
        })}

        <circle cx="200" cy="200" r="18" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="200" cy="200" r="5" fill="currentColor" />
      </svg>

      {/* Inner mandala */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute inset-0 h-full w-full text-[#702438]/15 animate-mandala-slow"
      >
        <circle cx="200" cy="200" r="116" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 6" />

        <defs>
          <path
            id="inner-petal"
            d="M 200 86 C 224 112 224 135 200 155 C 176 135 176 112 200 86 Z"
          />
        </defs>

        {Array.from({ length: 12 }).map((_, i) => (
          <g
            key={i}
            transform={`rotate(${i * 30} 200 200)`}
          >
            <use
              href="#inner-petal"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </g>
        ))}

        <circle cx="200" cy="200" r="66" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="200" cy="200" r="5" fill="currentColor" />
      </svg>
    </div>
  );
}


// --------------------------------------------------
// Event Card
// --------------------------------------------------

function EventCard({
  event,
  live = false,
  onOpen,
  selected = false,
}: {
  event: Event;
  live?: boolean;
  onOpen?: () => void;
  selected?: boolean;
}) {
  const images = [...(event.event_images ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order
  );

  const cover = images[0];
  const endDate = event.end_date ?? event.start_date;

  return (
    <Link
      href={`/events/${event.id}`}
      id={`event-card-${event.id}`}
      onClick={onOpen}
      className={`group block overflow-hidden rounded-xl border bg-white/80 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl active:scale-[1.02] ${selected
        ? "border-b-2 border-t-0 border-l-0 border-r-0 border-[#6B1E2E]  shadow-xl "
        : "border-[#6B1E2E]/15"
        }`}
    >
      <div className="relative h-38 overflow-hidden bg-[#f9d48f]/40 sm:h-60 lg:h-64 ">
        {cover ? (
          <>
            <Image
              src={cover.url}
              alt=""
              fill
              unoptimized
              aria-hidden="true"
              className="scale-110 object-cover blur-xl opacity-60"
            />

            <Image
              src={cover.url}
              alt={event.name}
              fill
              unoptimized
              className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[#6B1E2E]/50">
            Hare Krishna
          </div>
        )}

        {live && (
          <span className="absolute left-2 top-2 rounded-full bg-[#6B1E2E] px-2 py-1 text-[10px] font-semibold text-white sm:left-3 sm:top-3 sm:text-xs">
            ● LIVE NOW
          </span>
        )}
      </div>

      <div className="px-3 py-2 sm:p-5">
        <p className="mb-1.5 sm:mb-2 text-md font-bold text-[#9A672A] sm:text-xl lining-nums">
          {formatDate(event.start_date)}
          {endDate !== event.start_date && ` - ${formatDate(endDate)}`}
        </p>

        <h3 className="sm:mb-1 line-clamp-2 text-lg font-semibold text-[#6B1E2E] transition-colors group-hover:text-[#9A672A] sm:text-2xl">
          {event.name}
        </h3>

        <p className="line-clamp-2 text-sm leading-5 text-[#49372D]/80 sm:text-lg sm:leading-6">
          {getDescription(event.description) ||
            "Explore the details of this special event."}
        </p>
      </div>
    </Link>
  );
}

// --------------------------------------------------
// Desktop / Tablet Event Section
// --------------------------------------------------

function EventSection({
  title,
  events,
  live = false,
  selectedEventId,
  onOpenEvent,
}: {
  title: string;
  events: Event[];
  live?: boolean;
  selectedEventId: string | null;
  onOpenEvent: (eventId: string) => void;
}) {
  const [visibleCount, setVisibleCount] = useState(6);

  if (!events.length) return null;

  const displayed = events.slice(0, visibleCount);

  return (
    <section className="mb-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-[#6B1E2E] md:text-3xl font-serif">
            {title}
          </h2>

          <div className="mt-2 h-1 w-16 rounded-full bg-[#B58A45]" />
        </div>

        <span className="text-lg font-medium text-[#6B1E2E]/70 lining-nums"  >
          {events.length} {events.length === 1 ? "Event" : "Events"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-6">
        {displayed.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            live={live}
            selected={selectedEventId === event.id}
            onOpen={() => onOpenEvent(event.id)}
          />
        ))}
      </div>

      {events.length > 6 && (
        <div className="mt-8 flex justify-center gap-3">
          {visibleCount < events.length && (
            <button
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + 6, events.length)
                )
              }
              className="rounded-full border border-[#6B1E2E] px-8 py-3 text-sm sm:text-lg font-semibold text-[#6B1E2E] transition-all hover:bg-[#6B1E2E] hover:text-white"
            >
              See More ({events.length - visibleCount} remaining) ↓
            </button>
          )}

          {visibleCount > 6 && (
            <button
              onClick={() => setVisibleCount(6)}
              className="rounded-full border border-[#6B1E2E]/40 px-8 py-3 text-sm sm:text-lg font-semibold text-[#6B1E2E] transition-all hover:bg-[#6B1E2E] hover:text-white"
            >
              Show Less ↑
            </button>
          )}
        </div>
      )}
    </section>
  );
}

// --------------------------------------------------
// Mobile Category Button
// --------------------------------------------------

function CategoryButton({
  title,
  count,
  active,
  onClick,
}: {
  title: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-w-0 flex-col items-center justify-center rounded-xl border px-2 py-3 transition-all duration-1000 ${active
          ? "border-[#6B1E2E] bg-[#6B1E2E] text-white shadow-md"
          : "border-[#6B1E2E]/15 bg-white/70 text-[#6B1E2E] hover:border-[#6B1E2E]/50"
        }`}
    >
      <span className="text-lg font-bold sm:text-xl font-serif">
        {count}
      </span>

      <span className="text-xs font-semibold sm:text-sm font-serif">
        {title}
      </span>
    </button>
  );
}

// --------------------------------------------------
// Main Events Page
// --------------------------------------------------

export default function EventsClient({
  events,
}: {
  events: Event[];
}) {
  const today = getToday();
  const [isRestoring, setIsRestoring] = useState(true);

  // Choose the default mobile category from available events.
  function getDefaultCategory(): Category {
    const hasLive = events.some((event) => {
      const end = event.end_date ?? event.start_date;
      return event.start_date <= today && end >= today;
    });

    if (hasLive) return "live";

    const hasUpcoming = events.some(
      (event) => event.start_date > today
    );

    if (hasUpcoming) return "upcoming";

    return "past";
  }

  const [search, setSearch] = useState("");

  const [selectedEventId, setSelectedEventId] =
    useState<string | null>(null);

  const [activeCategory, setActiveCategory] =
    useState<Category>(getDefaultCategory);

  const [mobileVisibleCount, setMobileVisibleCount] = useState(6);

  // Restore mobile state and scroll position after returning.
  useLayoutEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);

    if (!saved) {
      setIsRestoring(false);
      return;
    }

    try {
      const state = JSON.parse(saved);

      if (["live", "upcoming", "past"].includes(state.category)) {
        setActiveCategory(state.category);
      }

      if (
        Number.isFinite(state.visibleCount) &&
        state.visibleCount >= 6
      ) {
        setMobileVisibleCount(state.visibleCount);
      }

      setSelectedEventId(state.selectedEventId ?? null);

      setIsRestoring(false);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const selectedCard = state.selectedEventId
            ? document.getElementById(`event-card-${state.selectedEventId}`)
            : null;

          if (selectedCard) {
            const cardTop = selectedCard.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
              top: Math.max(0, cardTop - 120),
              behavior: "instant",
            });
          } else {
            window.scrollTo({
              top: Math.max(0, state.scrollY || 0),
              behavior: "instant",
            });
          }

          sessionStorage.removeItem(STORAGE_KEY);
        });
      });
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
      setIsRestoring(false);
    }
  }, []);

  const { live, upcoming, past } = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = events.filter((event) => {
      if (!query) return true;

      const nameMatches = event.name.toLowerCase().includes(query);

      const dateMatches = getEventSearchText(event).includes(query);

      return nameMatches || dateMatches;
    });

    const live = filtered.filter((event) => {
      const end = event.end_date ?? event.start_date;

      return event.start_date <= today && end >= today;
    });

    const upcoming = filtered
      .filter((event) => event.start_date > today)
      .sort((a, b) => a.start_date.localeCompare(b.start_date));

    const past = filtered
      .filter(
        (event) => (event.end_date ?? event.start_date) < today
      )
      .sort((a, b) => b.start_date.localeCompare(a.start_date));

    return { live, upcoming, past };
  }, [events, search, today]);

  const categories = [
    {
      id: "live" as Category,
      title: "Live",
      events: live,
    },
    {
      id: "upcoming" as Category,
      title: "Upcoming",
      events: upcoming,
    },
    {
      id: "past" as Category,
      title: "Past",
      events: past,
    },
  ].filter((category) => category.events.length > 0);

  // If the selected category becomes empty after searching,
  // automatically switch to the best available category.
  useEffect(() => {
    if (categories.length === 0) return;

    if (!categories.some((category) => category.id === activeCategory)) {
      const defaultCategory =
        categories.find((category) => category.id === "live") ??
        categories.find((category) => category.id === "upcoming") ??
        categories[0];

      setActiveCategory(defaultCategory.id);
      setMobileVisibleCount(6);
    }
  }, [live.length, upcoming.length, past.length, activeCategory]);

  const selectedEvents =
    activeCategory === "live"
      ? live
      : activeCategory === "upcoming"
        ? upcoming
        : past;

  const selectedTitle =
    activeCategory === "live"
      ? "Live Events"
      : activeCategory === "upcoming"
        ? "Upcoming Events"
        : "Past Events";

  const noResults =
    live.length === 0 &&
    upcoming.length === 0 &&
    past.length === 0;

  function saveEventPosition(eventId: string) {
    setSelectedEventId(eventId);

    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        category: activeCategory,
        visibleCount: mobileVisibleCount,
        scrollY: window.scrollY,
        selectedEventId: eventId,
      })
    );
  }

  function changeCategory(category: Category) {
    setActiveCategory(category);
    setMobileVisibleCount(6);
  }

  return (
    <main className="font-serif relative overflow-x-clip [&_*]:font-serif min-h-screen bg-gradient-to-b from-[#f9d48f] to-[#ffffff]">

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-10 text-center md:pb-8 md:pt-20">
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full border border-[#6B1E2E]/10" />

        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full border border-[#6B1E2E]/10" />

        <div className="relative mx-auto max-w-3xl">
          <h1 className="font-serif text-4xl font-bold tracking-wide text-[#6B1E2E] sm:text-5xl md:text-6xl">
            Events & Festivals
          </h1>

          <div className="mx-auto mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B58A45]" />
            <span className="text-xl text-[#B58A45]">✦</span>
            <span className="h-px w-12 bg-[#B58A45]" />
          </div>
        </div>
      </section>

      {/* Shared container for Search and Events */}
      <div className="mx-auto max-w-6xl px-2 sm:px-4">

        {/* Search */}
        <section className="mb-8 w-full max-w-2xl pt-1 pb-5">
          <div className="flex gap-2 rounded-full border border-[#6B1E2E]/25 bg-white/80 px-5 py-3 shadow-sm focus-within:border-[#6B1E2E] focus-within:ring-2 focus-within:ring-[#6B1E2E]/10">
            <svg
              className="h-5 w-5 shrink-0 text-[#6B1E2E]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" strokeWidth="2" />
              <path
                d="m16 16 4 4"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setMobileVisibleCount(6);
              }}
              placeholder="Search by name or date..."
              className="w-full bg-transparent text-sm sm:text-lg text-[#6B1E2E] outline-none placeholder:text-[#6B1E2E]/50"
            />

            {search && (
              <button
                onClick={() => {
                  setSearch("");
                  setMobileVisibleCount(6);
                }}
                aria-label="Clear search"
                className="text-xl text-[#6B1E2E]/60 hover:text-[#6B1E2E]"
              >
                ×
              </button>
            )}
          </div>
        </section>

        {/* Mobile Layout */}

        {!isRestoring && (
          <section className="pb-16 md:hidden">

              {/* Category Navigation */}
              {!noResults && (
                <div className="mb-7 grid grid-cols-3 gap-2">
                  {categories.map((category) => (
                    <CategoryButton
                      key={category.id}
                      title={category.title}
                      count={category.events.length}
                      active={activeCategory === category.id}
                      onClick={() => changeCategory(category.id)}
                    />
                  ))}
                </div>
              )}

              {/* Selected Category */}
              {!noResults && (
                <>
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-[#6B1E2E]">
                        {selectedTitle}
                      </h2>

                      <div className="mt-2 h-1 w-14 rounded-full bg-[#B58A45]" />
                    </div>

                    <span className="text-xs font-medium text-[#6B1E2E]/70">
                      {selectedEvents.length}{" "}
                      {selectedEvents.length === 1 ? "Event" : "Events"}
                    </span>
                  </div>

                  {/* Two cards per row */}
                  <div className="grid grid-cols-2 gap-3">
                    {selectedEvents
                      .slice(0, mobileVisibleCount)
                      .map((event) => (
                        <EventCard
                          key={event.id}
                          event={event}
                          live={activeCategory === "live"}
                          selected={selectedEventId === event.id}
                          onOpen={() => saveEventPosition(event.id)}
                        />
                      ))}
                  </div>

                  {/* See More / Show Less */}
                  {selectedEvents.length > 6 && (
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      {mobileVisibleCount < selectedEvents.length && (
                        <button
                          onClick={() =>
                            setMobileVisibleCount((prev) =>
                              Math.min(prev + 6, selectedEvents.length)
                            )
                          }
                          className="rounded-full border border-[#6B1E2E] px-6 py-3 text-sm font-semibold text-[#6B1E2E] transition hover:bg-[#6B1E2E] hover:text-white"
                        >
                          See More ({selectedEvents.length - mobileVisibleCount} remaining) ↓
                        </button>
                      )}

                      {mobileVisibleCount > 6 && (
                        <button
                          onClick={() => setMobileVisibleCount(6)}
                          className="rounded-full border border-[#6B1E2E]/40 px-6 py-3 text-sm font-semibold text-[#6B1E2E] transition hover:bg-[#6B1E2E] hover:text-white"
                        >
                          Show Less ↑
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* No Results */}
              {noResults && (
                <div className="py-16 text-center">
                  <h2 className="mb-3 font-serif text-2xl font-bold text-[#6B1E2E]">
                    No Events Found
                  </h2>

                  <p className="text-sm text-[#49372D]/75">
                    {search
                      ? "Try searching with another event name or date."
                      : "There are no events to display at the moment."}
                  </p>

                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="mt-5 font-semibold text-[#6B1E2E] underline"
                    >
                      Clear Search
                    </button>
                  )}
                </div>
              )}
          </section>
        )}


        {/* Desktop and Tablet Layout */}
        <div className="hidden pb-16 md:block">
          {live.length > 0 && (
            <EventSection
              title="Live Events"
              events={live}
              live
              selectedEventId={selectedEventId}
              onOpenEvent={saveEventPosition}
            />
          )}

          <EventSection
            title="Upcoming Events"
            events={upcoming}
            selectedEventId={selectedEventId}
            onOpenEvent={saveEventPosition}
          />

          <EventSection
            title="Past Events"
            events={past}
            selectedEventId={selectedEventId}
            onOpenEvent={saveEventPosition}
          />

          {noResults && (
            <div className="py-16 text-center">
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#6B1E2E]">
                No Events Found
              </h2>

              <p className="text-[#49372D]/75">
                {search
                  ? "Try searching with another event name or date."
                  : "There are no events to display at the moment."}
              </p>

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="mt-5 font-semibold text-[#6B1E2E] underline"
                >
                  Clear Search
                </button>
              )}
            </div>
          )}
        </div>

      </div>
      {/* Bottom-right Mandala Decoration */}
      <div className="pointer-events-none absolute -bottom-1 -right-16 z-0 h-64 w-64 opacity-70 sm:h-80 sm:w-80">
        <MandalaDecoration className="absolute inset-0 h-full w-full" />
      </div>
    </main>
  );
}
