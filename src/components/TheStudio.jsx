"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const STATS = [
  {
    value: 38,
    suffix: "+",
    label: "brands & sites shipped",
    colorClass: "text-accentOnDark",
  },
  {
    value: 14,
    suffix: "",
    label: "design recognitions",
    colorClass: "text-textSecondary",
  },
  {
    value: 92,
    suffix: "%",
    label: "founder retention",
    colorClass: "text-textSecondary",
  },
];

export default function TheStudio() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headerTl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
            once: true,
          },
        });

        headerTl
          .fromTo(
            "[data-studio-eyebrow]",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.85 },
          )
          .fromTo(
            "[data-studio-line]",
            { yPercent: 110, autoAlpha: 1 },
            { yPercent: 0, autoAlpha: 1, duration: 1.25, stagger: 0.12 },
            0.08,
          );

        gsap.fromTo(
          "[data-studio-body]",
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: "[data-studio-content]",
              start: "top 82%",
              once: true,
            },
          },
        );

        const statsTl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-studio-stats]",
            start: "top 85%",
            once: true,
          },
        });

        statsTl.fromTo(
          "[data-studio-stat]",
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.12,
          },
        );

        gsap.utils.toArray("[data-studio-count]").forEach((el, index) => {
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || "";
          const counter = { val: 0 };

          el.textContent = `0${suffix}`;

          statsTl.to(
            counter,
            {
              val: target,
              duration: 1.5,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = `${Math.round(counter.val)}${suffix}`;
              },
            },
            index * 0.12,
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="w-full py-16 md:py-24 bg-bgInverse px-5 md:px-10 lg:px-16"
    >
      <span
        data-studio-eyebrow
        className="inline-block text-xs text-accentOnDark font-medium font-mono tracking-[1px] uppercase"
      >
        the studio
      </span>

      <div className="w-full py-6">
        <div className="overflow-hidden">
          <h2
            data-studio-line
            className="text-textSecondary font-bold text-4xl sm:text-5xl lg:text-6xl font-sans uppercase"
          >
            good design fits in.
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2
            data-studio-line
            className="text-textSecondary font-bold text-4xl sm:text-5xl lg:text-6xl font-sans uppercase"
          >
            <span className="font-serif italic text-accentOnDark normal-case font-normal pr-4">
              Unforgettable
            </span>
            design
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2
            data-studio-line
            className="text-textSecondary font-bold text-4xl sm:text-5xl lg:text-6xl font-sans uppercase"
          >
            rewrites the category.
          </h2>
        </div>
      </div>

      <div
        data-studio-content
        className="w-full py-6 flex flex-col gap-6 md:flex-row md:justify-between"
      >
        <div
          data-studio-body
          className="font-mono text-textMuted text-xs uppercase md:w-[40%]"
        >
          Founded 2021
          <br />
          Senior-led practice
          <br />
          zero account layers
        </div>

        <div className="flex-1">
          <p data-studio-body className="py-2 font-dm-sans text-textSecondary">
            Alpha Studio is an independent creative and digital practice built
            for founders who refuse safe templates. We combine editorial
            typographic discipline with modern web craft to give ambitious
            companies a visual voice competitors cannot imitate.
          </p>
          <p data-studio-body className="py-2 font-dm-sans text-textMuted">
            Every engagement is led directly by our founding art directors and
            design engineers—from brand positioning through Figma design
            systems and production-ready web architecture.
          </p>

          <div
            data-studio-stats
            className="flex flex-wrap items-center justify-between gap-6 py-6"
          >
            {STATS.map((stat) => (
              <div key={stat.label} data-studio-stat className="flex flex-col">
                <span
                  data-studio-count
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                  className={`font-sans tabular-nums text-4xl md:text-5xl ${stat.colorClass}`}
                >
                  {stat.value}
                  {stat.suffix}
                </span>
                <span className="font-mono text-textMuted uppercase text-xs tracking-wide py-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
