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

const INTERVAL = 4500;
const SWIPE_THRESHOLD = 55;

export default function Carousel() {
    const [index, setIndex] = useState(0);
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

    // Automatic slideshow: does not pause on mouse hover
    // Automatic slideshow: never pauses on hover or focus
    useEffect(() => {
        if (count < 2 || dragging) return;

        const timer = window.setTimeout(next, INTERVAL);

        return () => window.clearTimeout(timer);
    }, [index, count, dragging, next]);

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

    return (<>
        <section
            aria-label="Temple highlights"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={handleKeyDown}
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
                            h-[clamp(420px,48vw,650px)]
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
                                <div className="absolute inset-0 bg-[#321909]/40" />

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
                                    transition-all duration-1000
                                    ease-in-out motion-reduce:transition-none
                                    ${i === index
                                        ? "scale-100 opacity-100"
                                        : "scale-[1.025] opacity-0 pointer-events-none"
                                    }
                                `}
                            >
                                {/* Main image with breathing animation */}
                                <Image
                                    src={slide.image}
                                    alt={`Temple highlight ${i + 1}`}
                                    fill
                                    sizes="100vw"
                                    priority={i === 0}
                                    className="
        object-contain
        max-md:object-cover
        temple-breathing
        drop-shadow-[0_0_12px_rgba(255,210,130,0.25)]
    "
                                    draggable={false}
                                />

                                {/* Animated golden glow */}
                                <div
                                    className="
                                        pointer-events-none
                                        absolute inset-0
                                        z-10
                                        temple-glow
                                        bg-[radial-gradient(ellipse_at_center,rgba(255,210,130,0.35)_0%,transparent_65%)]
                                    "
                                />

                                {/* Optional CTA button */}
                                {slide.buttonText && slide.buttonLink && (
                                    <div
                                        className="
                                            absolute bottom-[clamp(48px,6vw,72px)]
                                            left-[clamp(24px,5vw,64px)]
                                            z-20
                                        "
                                    >
                                        <Link
                                            href={slide.buttonLink}
                                            tabIndex={i === index ? 0 : -1}
                                            className="
                                                group relative inline-flex items-center justify-center
                                                gap-2 overflow-hidden whitespace-nowrap

                                                rounded-md
                                                border border-[#FFE7A0]
                                                bg-linear-to-b
                                                from-[#FFE6A0] via-[#D6A13E] to-[#A66C19]

                                                px-[clamp(14px,2.5vw,36px)]
                                                py-[clamp(9px,1.2vw,16px)]

                                                text-[clamp(11px,1.1vw,16px)]
                                                font-bold uppercase tracking-[0.08em]
                                                text-[#40230D]

                                                shadow-[0_5px_20px_rgba(0,0,0,0.4)]

                                                transition-all duration-200 ease-out

                                                hover:-translate-y-1
                                                hover:shadow-[0_8px_28px_rgba(234,183,75,0.4)]

                                                active:translate-y-0.5
                                                active:scale-[0.97]
                                                active:shadow-[0_2px_8px_rgba(0,0,0,0.35)]
                                                active:from-[#C58A2B]
                                                active:via-[#A66C19]
                                                active:to-[#75400F]

                                                focus-visible:outline-none
                                                focus-visible:ring-4
                                                focus-visible:ring-[#FFE6A0]/60

                                                cursor-pointer
                                                select-none"
                                        >
                                            <span
                                                className="
                                                absolute inset-0 -translate-x-full
                                                bg-linear-to-r
                                                from-transparent via-white/30 to-transparent
                                                transition-transform duration-700
                                                group-hover:translate-x-full
                                            "
                                            />

                                            <span className="relative">{slide.buttonText}</span>

                                            <span className="relative text-[clamp(14px,1.5vw,21px)]">
                                                ›
                                            </span>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ))}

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
                    <div><Image
            src="/images/10484-Photoroom.png"
            alt="design"
            fill
            className="object-cover"></Image></div>
                </div>
                
            </div>
{/* Bottom gradient transition */}
<div
    className="
        pointer-events-none
        absolute bottom-0 left-0 z-40
         sm:h-20
        w-full
        bg-linear-to-b
        from-transparent
        via-[#2C160A]/40
        to-[#f9db8e]
    "
/>
            
        </section>
        
        </>
    );
}
