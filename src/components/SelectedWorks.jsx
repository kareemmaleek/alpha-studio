"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const ROWS = [
  [
    {
      n: "01",
      src: "/images/work-01-kova.jpg",
      alt: "Kova Architecture",
      title: "Kova Architecture",
      year: "2026",
      desc: "Architectural Portfolio & Design System",
      width: "md:w-[60%]",
      offset: "",
      drift: 0,
    },
    {
      n: "02",
      src: "/images/work-02-sora.jpg",
      alt: "Sora Professional Audio",
      title: "Sora Professional Audio",
      year: "2026",
      desc: "Digital Product Design & Motion Experience",
      width: "md:w-[40%]",
      offset: "md:pt-24",
      drift: 60,
    },
  ],
  [
    {
      n: "03",
      src: "/images/work-03-veld.jpg",
      alt: "Veld Studio",
      title: "Veld Studio",
      year: "2025",
      desc: "Landscape Design & Art Direction",
      width: "md:w-[40%]",
      offset: "",
      drift: 0,
    },
    {
      n: "04",
      src: "/images/work-04-parcel.jpg",
      alt: "Vuistro Parcel",
      title: "Vuistro Parcel",
      year: "2025",
      desc: "Brand Identity & Packaging Design",
      width: "md:w-[60%]",
      offset: "",
      drift: -60,
    },
  ],
];

export default function SelectedWorks() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-works-head] > *",
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: { trigger: "[data-works-head]", start: "top 85%" },
          },
        );

        gsap.utils.toArray("[data-work-card]").forEach((card) => {
          const frame = card.querySelector("[data-work-frame]");
          const img = card.querySelector("img");
          const meta = card.querySelectorAll("[data-work-meta]");
          const drift = Number(card.dataset.drift || 0);

          gsap.fromTo(
            frame,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "power4.inOut",
              scrollTrigger: { trigger: card, start: "top 85%" },
            },
          );

          gsap.fromTo(
            img,
            { scale: 1.35 },
            {
              scale: 1.15,
              duration: 1.6,
              ease: "expo.out",
              scrollTrigger: { trigger: card, start: "top 85%" },
            },
          );

          gsap.fromTo(
            img,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );

          gsap.fromTo(
            meta,
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "expo.out",
              stagger: 0.08,
              scrollTrigger: { trigger: card, start: "top 70%" },
            },
          );

          if (drift) {
            gsap.fromTo(
              card,
              { y: -drift / 2 },
              {
                y: drift / 2,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              },
            );
          }
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="works-root w-full py-10 md:py-12 px-5 md:px-10 lg:px-16"
    >
      <div
        data-works-head
        className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center"
      >
        <div>
          <span className="text-xs text-accentPrimary font-medium font-mono tracking-[1px] uppercase">
            selected works
          </span>
          <h2 className="font-bold font-sans text-3xl md:text-4xl">
            Featured Client Commisions
          </h2>
        </div>
        <span className="font-mono uppercase text-xs tracking-[1px] text-textMuted self-end">
          curated archive 2025 - 2026
        </span>
      </div>

      {ROWS.map((row, r) => (
        <div
          key={r}
          className="w-full py-8 md:py-12 flex flex-col md:flex-row justify-between gap-10 md:gap-20"
        >
          {row.map((w) => (
            <div
              key={w.n}
              data-work-card
              data-drift={w.drift}
              className={`group flex flex-col gap-2 w-full ${w.width} ${w.offset}`}
            >
              <div data-work-frame className="overflow-hidden">
                <img
                  src={w.src}
                  alt={w.alt}
                  className="w-full h-auto will-change-transform"
                />
              </div>
              <div data-work-meta className="flex justify-between">
                <h4 className="font-sans font-bold text-xl uppercase">
                  <span className="font-mono text-accentPrimary text-xs pr-4">
                    {w.n}
                  </span>
                  {w.title}
                </h4>
                <span className="font-mono uppercase text-xs text-textMuted self-end">
                  {w.year}
                </span>
              </div>
              <p data-work-meta className="text-textMuted font-dm-sans">
                {w.desc}
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
