"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const PROCESS = [
  {
    name: "discovery",
    description:
      "Founder interviews, competitive audit, and sharp brand territory framing.",
    week: "01-02",
  },
  {
    name: "direction",
    description:
      "Visual territories, typographic systems, and art-directed moodboards.",
    week: "02-04",
  },
  {
    name: "craft",
    description:
      "High-fidelity desktop & mobile design, component tokens, and interaction.",
    week: "04-07",
  },
  {
    name: "launch",
    description:
      "Developer handoff specs, design QA, and production launch support.",
    week: "08",
  },
];

export default function CreativeProcess() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headTl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: {
            trigger: "[data-process-head]",
            start: "top 82%",
            once: true,
          },
        });

        headTl
          .fromTo(
            "[data-process-eyebrow]",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.8 },
          )
          .fromTo(
            "[data-process-title]",
            { yPercent: 115, autoAlpha: 1 },
            { yPercent: 0, autoAlpha: 1, duration: 1.15 },
            0.08,
          )
          .fromTo(
            "[data-process-desc]",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.9 },
            0.2,
          );

        // Scroll-linked horizontal timeline rail across the 4 phases
        gsap.fromTo(
          "[data-process-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-process-grid]",
              start: "top 82%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          },
        );

        // Staggered phase card choreography with masked numerals
        gsap.utils.toArray("[data-process-step]").forEach((step, index) => {
          const dot = step.querySelector("[data-process-dot]");
          const num = step.querySelector("[data-process-num]");
          const content = step.querySelectorAll("[data-process-content]");

          const stepTl = gsap.timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: {
              trigger: "[data-process-grid]",
              start: "top 80%",
              once: true,
            },
          });

          const offset = index * 0.14;

          if (dot) {
            stepTl.fromTo(
              dot,
              { scale: 0, autoAlpha: 0 },
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.6,
                ease: "back.out(2)",
                clearProps: "transform",
              },
              offset,
            );
          }

          stepTl
            .fromTo(
              num,
              { yPercent: 115, skewY: 5, autoAlpha: 1 },
              {
                yPercent: 0,
                skewY: 0,
                autoAlpha: 1,
                duration: 1.15,
                clearProps: "transform",
              },
              offset + 0.05,
            )
            .fromTo(
              content,
              { autoAlpha: 0, y: 16 },
              { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.07 },
              offset + 0.18,
            );
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="w-full flex flex-col py-16 md:py-24 px-5 md:px-10 lg:px-16 bg-bgSubtle"
    >
      <div
        data-process-head
        className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center"
      >
        <div className="w-full md:w-[60%]">
          <span
            data-process-eyebrow
            className="inline-block text-xs text-accentPrimary font-medium font-mono tracking-[1px] uppercase"
          >
            creative process
          </span>
          <div className="overflow-hidden">
            <h2
              data-process-title
              className="font-sans font-bold text-4xl"
            >
              Structured to stay bold.
            </h2>
          </div>
        </div>
        <div
          data-process-desc
          className="flex-1 font-dm-sans text-textMuted"
        >
          Transparent weekly checkpoints keep founders in control while
          protecting the creative space needed for original work.
        </div>
      </div>

      <div data-process-grid className="relative py-10">
        {/* Continuous scroll-linked timeline track on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-black/15"
        >
          <div
            data-process-progress
            className="h-full w-full bg-accentPrimary origin-left will-change-transform"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 lg:pt-8">
          {PROCESS.map((item, i) => (
            <div
              key={item.name}
              data-process-step
              className="group relative flex flex-col gap-3 pt-2"
            >
              {/* Milestone node aligned with desktop timeline */}
              <span
                data-process-dot
                aria-hidden="true"
                className="hidden lg:block absolute -top-[37px] left-0 w-2.5 h-2.5"
              >
                <span className="block w-full h-full rounded-full bg-accentPrimary ring-4 ring-bgSubtle transition-transform duration-300 group-hover:scale-150" />
              </span>

              <div className="overflow-hidden">
                <span
                  data-process-num
                  className="inline-block font-mono text-accentPrimary text-5xl transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
                >
                  0{i + 1}
                </span>
              </div>

              <span
                data-process-content
                className="font-sans font-medium text-lg uppercase"
              >
                {item.name}
              </span>

              <p
                data-process-content
                className="text-sm font-dm-sans text-textMuted flex-1"
              >
                {item.description}
              </p>

              <div
                data-process-content
                className="w-fit mt-1 px-3 py-2 text-xs font-medium font-sans border border-[var(--bgInverse)] text-textPrimary uppercase transition-colors duration-300 group-hover:bg-[var(--bgInverse)] group-hover:text-textSecondary"
              >
                Week {item.week}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
