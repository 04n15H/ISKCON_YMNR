
"use client";

import Link from "next/link";
import { Charm } from "next/font/google";

const charm = Charm({
    subsets: ["latin"],
    weight: ["400", "700"],
    variable: "--font-tangerine",
});

// Reusable SVG Mandala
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

const schedule = [
    { name: "Mangala Aarti", time: "04:30 am" },
    { name: "Tulsi Aarti", time: "05:00 am" },
    { name: "Sringar Aarti", time: "07:30 am" },
    { name: "Guru Puja", time: "07:35 am" },
    { name: "Srimad Bhagavatam Class", time: "08:00 am" },
    { name: "Raj Bhog Aarti", time: "12:30 pm" },
    { name: "Temple Closes", time: "01–04 pm" },
    { name: "Uthan Aarti", time: "04:30 pm" },
    { name: "Sandhya Aarti", time: "06:30 pm" },
    { name: "Temple Close", time: "08:30 pm" },
];

export default function TempleInfoSection() {
    return (
        <section
            id="temple-information"
            className="relative w-full overflow-hidden bg-transparent py-14 sm:py-20"
        >
            <div className="
                relative mx-auto grid w-full max-w-7xl
                grid-cols-1 gap-10 px-5
                sm:px-8
                lg:grid-cols-[minmax(0,7fr)_minmax(280px,3fr)]
                lg:gap-14
            ">

                {/* LEFT: ABOUT THE TEMPLE */}
                <div className="relative isolate">

                    {/* Top Left Mandala */}
                    <MandalaDecoration
                        className="
                            absolute -left-28 -top-28
                            -z-10 h-[300px] w-[300px]
                            opacity-70
                            sm:h-[400px] sm:w-[400px]
                        "
                    />

                    <div className="relative z-10">
                        <h2 className={`${charm.className}
                            mt-3 text-4xl font-bold
                            text-[#702438]
                            sm:text-5xl lg:text-5xl
                        `}>
                            About the Temple
                        </h2>

                        <div className="mt-4 flex items-center gap-2">
                            <span className="h-[3px] w-12 rounded-full bg-[#C69B45]" />
                            <span className="h-[3px] w-3 rounded-full bg-[#D9B66E]" />
                        </div>

                        <div className={`${charm.className}
                            mt-3 max-w-3xl space-y-5
                            text-[19px] leading-8 sm:leading-10
                            text-[#49372D] sm:text-2xl font-bold [word-spacing:0.4rem]
                        `}>
                            <p>
                                Sri Sri Radha Kunj Bihari Mandir is a
                                place of devotion, prayer and spiritual
                                connection. Dedicated to the divine
                                presence of Sri Sri Radha Kunj Bihari,
                                the Mandir welcomes devotees to come
                                together in an atmosphere of faith,
                                peace and devotion.
                            </p>

                            <p>
                                Through daily Aartis, devotional
                                gatherings, spiritual discourses and
                                various religious activities, the
                                Mandir provides an opportunity to
                                deepen one's spiritual understanding
                                and strengthen the connection with
                                Krishna.
                            </p>

                            <p>
                                Whether you come for Darshan, to
                                participate in an Aarti, attend a
                                spiritual programme or simply spend
                                some peaceful moments in prayer,
                                you are warmly welcome.
                            </p>
                        </div>

                        {/* Explore More */}
                        <div className="sm:mt-8">
                            <Link
                                href="#top"
                                className={`
                                    group inline-flex items-center gap-3
                                    border-b-2 border-[#C69B45]
                                    py-2 text-xl font-semibold
                                    ${charm.className}
                                    text-[#702438]
                                    transition-colors duration-300
                                    hover:text-[#A77932]
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-[#C69B45]
                                `}
                            >
                                Explore More
                                <span className="
                                    transition-transform duration-300
                                    group-hover:translate-x-1
                                ">
                                    →
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* RIGHT: TEMPLE SCHEDULE */}
                <div className="relative">

                    {/* Bottom Right Mandala */}
                    <MandalaDecoration
                        className="
                            absolute -right-35 -bottom-20
                            z-0 h-[250px] w-[250px]
                            sm:h-[350px] sm:w-[350px]
                        "
                    />

                    <div className="relative z-10">
                        <div className="mb-2">
                            <h2 className={`${charm.className}
                                mt-2 text-3xl font-bold
                                text-[#702438] sm:text-5xl
                            `}>
                                Temple Schedule
                            </h2>

                            <div className="
                                mt-4 h-[3px] w-12
                                rounded-full bg-[#C69B45]
                            " />
                        </div>

                        {/* Complete Schedule */}
                        <div>
                            {schedule.map((item) => (
                                <div
                                    key={item.name}
                                    className="
                                        grid grid-cols-[minmax(0,1fr)_auto]
                                        items-center gap-2
                                        border-b border-[#C69B45]/30
                                        py-3
                                    "
                                >
                                    <span className={`
                                        text-[17px] font-semibold
                                        ${charm.className}
                                        leading-5 text-[#702438]
                                        text-[19px] sm:text-[21px]
                                    `}>
                                        {item.name}
                                    </span>

                                    <span className={`${charm.className}
                                        whitespace-nowrap text-right
                                        text-[17px] font-semibold
                                        tabular-nums text-[#49372D]
                                        sm:text-xl
                                    `}>
                                        {item.time}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
