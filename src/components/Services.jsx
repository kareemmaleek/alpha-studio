"use client";

import { useRef, useState } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { toRoman } from "@/utils/utils";

const SERVICES = [
  {
    name: "brand identity",
    description:
      "Positioning · Visual Systems · Custom Typography · Brand Guidelines",
  },
  {
    name: "digital experience",
    description:
      "Product UX · Design Systems · Interactive Prototyping · Motion Direction",
  },
  {
    name: "web design",
    description:
      "Editorial Flagship Sites · Next.js & Tailwind Craft · CMS Architecture",
  },
  {
    name: "creative direction",
    description:
      "Art Direction · Launch Campaigns · Photography Direction · Editorial Film",
  },
];

export default function Services() {
  const root = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-services-intro]",
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: root.current,
              start: "top 80%",
              once: true,
            },
          },
        );

        gsap.utils.toArray("[data-service-row]").forEach((row, index) => {
          const divider = row.querySelector("[data-service-divider]");
          const title = row.querySelector("[data-service-title]");
          const meta = row.querySelectorAll("[data-service-meta]");

          const rowTl = gsap.timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              once: true,
            },
          });

          if (divider) {
            rowTl.fromTo(
              divider,
              { scaleX: 0 },
              { scaleX: 1, duration: 1.1, ease: "power4.out" },
              index * 0.04,
            );
          }

          rowTl
            .fromTo(
              title,
              { yPercent: 115, autoAlpha: 1 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 1.1,
                clearProps: "transform",
              },
              0.08,
            )
            .fromTo(
              meta,
              { autoAlpha: 0, y: 12 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.85,
                stagger: 0.06,
                clearProps: "transform",
              },
              0.18,
            );
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="w-full flex flex-col lg:flex-row py-16 md:py-24 px-5 md:px-10 lg:px-16 gap-10 lg:gap-16"
    >
      <div className="flex flex-col w-full lg:w-[30%] lg:sticky lg:top-24 lg:self-start">
        <span
          data-services-intro
          className="text-xs text-accentPrimary font-medium font-mono tracking-[1px] uppercase"
        >
          services
        </span>
        <h3
          data-services-intro
          className="font-dm-sans font-medium text-2xl py-2"
        >
          Focused disciplines built for clarity and cultural impact.
        </h3>
        <p
          data-services-intro
          className="font-dm-sans text-textMuted text-sm"
        >
          No bloated retainer menus. Four tightly integrated capabilities that
          take a company from raw positioning to an unforgettable digital
          launch.
        </p>
      </div>

      <div
        className="flex-1"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {SERVICES.map((item, i) => {
          const isHovered = hoveredIndex === i;
          const isDimmed = hoveredIndex !== null && hoveredIndex !== i;

          return (
            <div
              key={item.name}
              data-service-row
              onMouseEnter={() => setHoveredIndex(i)}
              className={`group relative w-full py-6 flex cursor-pointer transition-opacity duration-500 ease-out ${
                isDimmed ? "opacity-35" : "opacity-100"
              }`}
            >
              {/* Animated architectural hairline + active accent sweep */}
              {i < SERVICES.length - 1 && (
                <div
                  data-service-divider
                  className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gray-300 origin-left"
                />
              )}
              <div
                className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-accentPrimary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isHovered
                    ? "scale-x-100 origin-left"
                    : "scale-x-0 origin-right"
                }`}
              />

              <span
                data-service-meta
                className={`font-mono text-xs pr-5 pt-2 transition-[translate,color] duration-500 ease-out ${
                  isHovered
                    ? "text-accentPrimary -translate-y-0.5"
                    : "text-textMuted"
                }`}
              >
                {toRoman(i + 1)}
              </span>

              <div className="w-full flex justify-between items-center gap-4">
                <div className="flex flex-col gap-2">
                  <div className="overflow-hidden">
                    <h2
                      data-service-title
                      className={`font-sans font-bold text-2xl md:text-4xl uppercase transition-[translate,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isHovered
                          ? "translate-x-3 text-accentPrimary"
                          : "translate-x-0 text-textPrimary"
                      }`}
                    >
                      {item.name}
                    </h2>
                  </div>
                  <p
                    data-service-meta
                    className={`text-sm font-dm-sans transition-[translate,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered
                        ? "translate-x-3 text-textPrimary"
                        : "translate-x-0 text-textMuted"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Dual-arrow portal swap */}
                <div
                  data-service-meta
                  className={`relative w-10 h-10 shrink-0 rounded-full border flex items-center justify-center overflow-hidden transition-colors duration-500 ${
                    isHovered
                      ? "border-accentPrimary bg-accentPrimary text-textSecondary"
                      : "border-transparent text-textPrimary"
                  }`}
                >
                  <IconArrowUpRight
                    size={22}
                    className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered
                        ? "translate-x-7 -translate-y-7"
                        : "translate-x-0 translate-y-0"
                    }`}
                  />
                  <IconArrowUpRight
                    size={22}
                    className={`absolute transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered
                        ? "translate-x-0 translate-y-0"
                        : "-translate-x-7 translate-y-7"
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
