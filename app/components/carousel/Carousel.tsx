"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent, KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import data from "./carouselList.json";

type Slide = {
    image: string;
    buttonText?: string;
    buttonLink?: string;
};

const slides: Slide[] = data;

const INTERVAL = 4000;
const SWIPE_THRESHOLD = 55;

export default function Carousel() {
    const [index, setIndex] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [dragging, setDragging] = useState(false);

    const startX = useRef(0);
    const currentX = useRef(0);

    const count = slides.length;

    const goTo = useCallback(
        (i: number) => {
            setIndex((i + count) % count);
        },
        [count],
    );

    const next = useCallback(() => {
        goTo(index + 1);
    }, [goTo, index]);

    const previous = useCallback(() => {
        goTo(index - 1);
    }, [goTo, index]);

    // Automatic slideshow
    useEffect(() => {
        if (count < 2 || hovered || focused || dragging) return;

        const timer = window.setTimeout(next, INTERVAL);

        return () => window.clearTimeout(timer);
    }, [index, count, hovered, focused, dragging, next]);

    // Keyboard navigation
    const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            next();
        }

        if (e.key === "ArrowLeft") {
            e.preventDefault();
            previous();
        }
    };

    // Swipe and drag support
    const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
        if (count < 2 || e.button !== 0) return;
        if ((e.target as HTMLElement).closest("a, button")) return;

        startX.current = e.clientX;
        currentX.current = 0;

        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (!dragging) return;

        currentX.current = e.clientX - startX.current;
    };

    const handlePointerUp = () => {
        if (!dragging) return;

        if (currentX.current < -SWIPE_THRESHOLD) {
            next();
        } else if (currentX.current > SWIPE_THRESHOLD) {
            previous();
        }

        currentX.current = 0;
        setDragging(false);
    };

    const handlePointerCancel = () => {
        currentX.current = 0;
        setDragging(false);
    };

    if (!count) return null;

    return (
        <section
            aria-label="Temple highlights"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setFocused(false);
                }
            }}
            className="
        relative isolate w-full overflow-hidden
        bg-[#2C160A] py-2 sm:py-3
        outline-none
      "
        >
            {/* Outer decorative golden frame */}
            <div
                className="
          relative mx-auto w-[98%] overflow-hidden
          border border-[#C69B45]/70
          bg-[#2C160A]
          p-3px
          shadow-[0_12px_50px_rgba(0,0,0,0.45)]
          sm:w-[97%] sm:p-2
          lg:w-[96%]
        "
            >
                {/* Inner frame */}
                <div
                    className="
            relative overflow-hidden
            border border-[#D6B66F]/60
            bg-[#F2E5C5]
          "
                >
                    {/* Decorative corner ornaments */}
                    <div className="pointer-events-none absolute inset-2 z-30 border border-[#E8C879]/50 sm:inset-3" />

                    <div className="pointer-events-none absolute left-2 top-2 z-30 h-8 w-8 border-l-2 border-t-2 border-[#E7C36C] sm:left-3 sm:top-3" />

                    <div className="pointer-events-none absolute right-2 top-2 z-30 h-8 w-8 border-r-2 border-t-2 border-[#E7C36C] sm:right-3 sm:top-3" />

                    <div className="pointer-events-none absolute bottom-2 left-2 z-30 h-8 w-8 border-b-2 border-l-2 border-[#E7C36C] sm:bottom-3 sm:left-3" />

                    <div className="pointer-events-none absolute bottom-2 right-2 z-30 h-8 w-8 border-b-2 border-r-2 border-[#E7C36C] sm:bottom-3 sm:right-3" />

                    {/* Carousel stage */}
                    <div
                        className="
              relative w-full overflow-hidden
              h-[clamp(300px,48vw,650px)]
              bg-[#3A2113]
            "
                        style={{ touchAction: "pan-y" }}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerCancel}
                        onLostPointerCapture={handlePointerCancel}
                    >
                        {/* Soft blurred background */}
                        {slides.map((slide, i) => (
                            <div
                                key={`bg-${i}`}
                                aria-hidden="true"
                                className={`
      absolute inset-0
      transition-opacity duration-1000
      ${i === index ? "opacity-100" : "opacity-0"}
    `}
                            >
                                <Image
                                    src={slide.image}
                                    alt=""
                                    fill
                                    sizes="100vw"
                                    priority={i === 0}
                                    className="
        scale-125
        object-cover
        blur-[35px]
        opacity-60
      "
                                />

                                {/* Darken background */}
                                <div
                                    className="
      absolute inset-0
      bg-[#321909]/40
    "
                                />

                                {/* Soft feathered edges */}
                                <div
                                    className="
      absolute inset-0
      bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(44,22,10,0.35)_65%,#2C160A_100%)]
    "
                                />
                            </div>
                        ))}

                        {/* Warm background overlay */}
                        <div
                            className="
                absolute inset-0
                bg-linear-to-b
                from-[#321909]/35
                via-transparent
                to-[#321909]/55
              "
                        />

                        {/* Golden ambient glow */}
                        <div
                            className="
                pointer-events-none absolute inset-0
                bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(47,23,7,0.45)_100%)]
              "
                        />

                        {/* Main slides */}
                        {slides.map((slide, i) => (
                            <div
                                key={`${slide.image}-${i}`}
                                aria-hidden={i !== index}
                                className={`
      absolute inset-0 z-10
      flex items-center justify-center
      transition-opacity duration-1000 ease-in-out
      ${i === index ? "opacity-100" : "opacity-0 pointer-events-none"}
    `}
                            >
                                {/* Feathered image container */}
                                <div
                                    className="
        relative h-full w-full
        overflow-hidden
        mask-[radial-gradient(ellipse_75%_78%_at_50%_50%,black_48%,rgba(0,0,0,0.95)_62%,transparent_100%)]
        [-webkit-mask-image:radial-gradient(ellipse_75%_78%_at_50%_50%,black_48%,rgba(0,0,0,0.95)_62%,transparent_100%)]
      "
                                >
                                    <Image
                                        src={slide.image}
                                        alt={`Temple highlight ${i + 1}`}
                                        fill
                                        sizes="100vw"
                                        priority={i === 0}
                                        className="
  object-contain
  temple-breathing
  drop-shadow-[0_0_25px_rgba(255,210,130,0.25)]
"
                                        draggable={false}
                                    />
                                </div>

                                {/* Optional CTA */}
                                {slide.buttonText && slide.buttonLink && (
                                    <div
                                        className="
        absolute bottom-[clamp(48px,6vw,72px)]
        left-[clamp(24px,5vw,64px)]
        z-20
      "
                                    >
                                        {/* Keep your existing responsive Link button here */}
                                    </div>
                                )}
                            </div>
                        ))}
                        {/* Breathing golden glow overlay */}
                        <div
                            aria-hidden="true"
                            className="
    temple-glow
    pointer-events-none
    absolute inset-0 z-20
    bg-[radial-gradient(ellipse_at_center,rgba(255,205,110,0.2),transparent_65%)]
  "
                        />
                        {/* Navigation arrows */}
                        {count > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={previous}
                                    aria-label="Previous slide"
                                    className="
                    absolute left-3 top-1/2 z-30
                    h-[clamp(34px,4vw,48px)]
                    w-[clamp(34px,4vw,48px)]
                    -translate-y-1/2
                    items-center justify-center
                    rounded-full
                    border border-[#E8C879]/70
                    bg-[#351B0D]/65
                    text-[clamp(24px,3vw,32px)]
                    text-[#FFE5A0]
                    shadow-lg backdrop-blur-md
                    transition-all duration-300
                    hover:scale-110 hover:bg-[#A66C19]
                    sm:left-6
                    hidden md:flex

                  "
                                >
                                    ‹
                                </button>

                                <button
                                    type="button"
                                    onClick={next}
                                    aria-label="Next slide"
                                    className="
                    absolute right-3 top-1/2 z-30
                    hidden md:flex
                    h-[clamp(34px,4vw,48px)]
                    w-[clamp(34px,4vw,48px)]
                    -translate-y-1/2
                    items-center justify-center
                    rounded-full
                    border border-[#E8C879]/70
                    bg-[#351B0D]/65
                    text-[clamp(24px,3vw,32px)]
                    text-[#FFE5A0]
                    shadow-lg backdrop-blur-md
                    transition-all duration-300
                    hover:scale-110 hover:bg-[#A66C19]
                    sm:right-6
                  "
                                >
                                    ›
                                </button>
                            </>
                        )}

                        {/* Responsive pagination dots */}
                        {count > 1 && (
                            <div
                                className="
                  absolute bottom-[clamp(10px,1.5vw,20px)]
                  left-1/2 z-30
                  flex -translate-x-1/2 items-center

                  gap-[clamp(6px,0.8vw,12px)]

                  rounded-full
                  border border-[#E8C879]/40
                  bg-[#351B0D]/75

                  px-[clamp(10px,1.5vw,20px)]
                  py-[clamp(7px,0.8vw,11px)]

                  shadow-lg backdrop-blur-lg
                "
                            >
                                {slides.map((_, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => goTo(i)}
                                        aria-label={`Go to slide ${i + 1}`}
                                        aria-current={i === index ? "true" : undefined}
                                        className={`
                      h-[clamp(6px,0.65vw,9px)]
                      rounded-full
                      transition-all duration-500
                      ${i === index
                                                ? "w-[clamp(20px,2.2vw,32px)] bg-[#F7D78C]"
                                                : "w-[clamp(6px,0.65vw,9px)] bg-[#E8C879]/50 hover:bg-[#F7D78C]"
                                            }
                    `}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
