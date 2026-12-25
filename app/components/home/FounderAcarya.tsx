
"use client";

import { useEffect, useRef, useState } from "react";
import {Unna} from 'next/font/google'
const unna=Unna({
    subsets:['latin'],
    weight:['400'],
    variable:'--font-tangerine',
})


export default function FounderAcarya() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold:0.6 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative isolate w-full overflow-hidden
        bg-[radial-gradient(ellipse_at_center,#500909_0%,#350505_48%,#200303_100%)]
        px-5 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-14
      "
    >
      {/* Inset golden dotted border */}
      <div
        className="
          pointer-events-none absolute inset-[14px] z-0
          rounded-[28px] border-[3px] border-dotted
          border-amber-400/70
        "
      />

      <div className="relative z-10 mx-auto w-full max-w-[1450px]">

        {/* Heading */}
        <h2
          className={`
            mb-5 text-center
            text-2xl font-extrabold leading-snug tracking-wide
            text-[#F3D99B]
            sm:mb-6 sm:text-2xl
            lg:text-5xl
            ${unna.className}
          `}
        >
          FOUNDER ACARYA: HDG A. C. BHAKTIVEDANTA
          <span className="block">
            SWAMI SRILA PRABHUPADA
          </span>
        </h2>

        {/* Main Content */}
        <div
          className="
            grid grid-cols-1 items-center
            gap-5 sm:gap-7
            lg:grid-cols-2 lg:gap-12
          "
        >

          {/* Founder Image */}
          <div
            className={`
              flex items-center justify-center
              transition-all duration-[3000ms]
              ease-[cubic-bezier(0.22,1,0.36,1)]
              ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-28 opacity-0"
              }
            `}
          >
            <img
              src="/images/srila-prabhupada-no-bg.png"
              alt="HDG A. C. Bhaktivedanta Swami Srila Prabhupada"
              className="
                h-[320px] w-full max-w-[450px]
                object-contain object-center
                sm:h-[400px]
                lg:h-[480px]
              "
            />
          </div>

          {/* Description */}
          <div className="flex flex-col justify-center px-3 sm:px-6">

            <p
              className={`
                text-center text-xl leading-8 text-white
                sm:text-2xl sm:leading-9
                lg:text-left lg:text-3xl
                ${unna.className}
                font-extrabold
              `}
            >
              Simply propagate this chanting, dancing, feasting and
              following the regulative principles. These are the
              four pillars of our success.
            </p>

            {/* Reference */}
            <div
              className={`
                mt-7 border-y border-dotted
                border-white/40 px-3 py-4
                text-center text-lg text-[#F3D99B]
                sm:mt-9 sm:text-2xl ${unna.className}
                font-extrabold
              `}
            >
              Letter to Krsna das, December 25, 1969
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
