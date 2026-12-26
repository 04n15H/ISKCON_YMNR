
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type EventImage = {
  id: string;
  url: string;
  sort_order: number;
};

export default function EventImageSlider({
  images,
  eventName,
}: {
  images: EventImage[];
  eventName: string;
}) {
  const [active, setActive] = useState(0);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Desktop keyboard navigation
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;

      // Avoid interfering with inputs and editable elements
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setActive((current) =>
          current === 0 ? images.length - 1 : current - 1
        );
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setActive((current) =>
          current === images.length - 1 ? 0 : current + 1
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length]);

  // Mobile swipe navigation
  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];

    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function handleTouchEnd(e: React.TouchEvent<HTMLDivElement>) {
    if (!touchStart.current) return;

    const touch = e.changedTouches[0];

    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;

    touchStart.current = null;

    // Ignore vertical scrolling gestures
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) < Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      // Swipe left: next image
      setActive((current) =>
        current === images.length - 1 ? 0 : current + 1
      );
    } else {
      // Swipe right: previous image
      setActive((current) =>
        current === 0 ? images.length - 1 : current - 1
      );
    }
  }

  if (!images.length) return null;

  return (
    <div className="w-full">
      {/* Main Slider */}
      <div
        className="relative h-[250px] overflow-hidden rounded-xl bg-[#6B1E2E]/5 touch-pan-y sm:h-[400px] md:h-[480px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          key={images[active].id}
          src={images[active].url}
          alt={`${eventName} - Image ${active + 1}`}
          fill
          unoptimized
          priority
          draggable={false}
          className="object-contain transition-shadow duration-300 "
        />
      </div>

      {/* Thumbnails */}
      <div className="mt-5 flex gap-3 overflow-x-auto pb-3">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => setActive(index)}
            aria-label={`View image ${index + 1}`}
            aria-current={active === index ? "true" : undefined}
            className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-24 sm:w-36 ${
              active === index
                ? "border-[#6B1E2E] opacity-100"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={image.url}
              alt={`${eventName} thumbnail ${index + 1}`}
              fill
              unoptimized
              draggable={false}
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
