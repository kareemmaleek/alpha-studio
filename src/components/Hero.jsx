"use client";

import { useRef } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.fromTo(
          "[data-hero-meta]",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 },
        )
          .fromTo(
            "[data-hero-line]",
            { yPercent: 110, autoAlpha: 1 },
            { yPercent: 0, autoAlpha: 1, duration: 1.3, stagger: 0.12 },
            0.1,
          )
          .fromTo(
            "[data-hero-img]",
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" },
            0.45,
          )
          .fromTo(
            "[data-hero-img] img",
            { scale: 1.4 },
            { scale: 1, duration: 1.6 },
            0.45,
          )
          .fromTo(
            "[data-hero-cta]",
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.08,
              clearProps: "transform",
            },
            0.9,
          );

        gsap.to("[data-hero-headline]", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // Magnetic pull for Hero CTA buttons on fine-pointer desktop devices
      mm.add(
        "(prefers-reduced-motion: no-preference) and (pointer: fine)",
        () => {
          const cleanups = [];

          gsap.utils.toArray("[data-hero-magnetic]").forEach((btn) => {
            const inner = btn.querySelector("[data-hero-magnetic-inner]");
            const xTo = gsap.quickTo(btn, "x", {
              duration: 0.45,
              ease: "power3.out",
            });
            const yTo = gsap.quickTo(btn, "y", {
              duration: 0.45,
              ease: "power3.out",
            });
            const innerXTo = inner
              ? gsap.quickTo(inner, "x", { duration: 0.45, ease: "power3.out" })
              : null;
            const innerYTo = inner
              ? gsap.quickTo(inner, "y", { duration: 0.45, ease: "power3.out" })
              : null;

            const onMove = (e) => {
              const rect = btn.getBoundingClientRect();
              const relX = e.clientX - (rect.left + rect.width / 2);
              const relY = e.clientY - (rect.top + rect.height / 2);
              xTo(relX * 0.25);
              yTo(relY * 0.32);
              innerXTo?.(relX * 0.12);
              innerYTo?.(relY * 0.14);
            };

            const onLeave = () => {
              gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.75,
                ease: "elastic.out(1, 0.4)",
              });
              if (inner) {
                gsap.to(inner, {
                  x: 0,
                  y: 0,
                  duration: 0.75,
                  ease: "elastic.out(1, 0.4)",
                });
              }
            };

            btn.addEventListener("mousemove", onMove);
            btn.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
              btn.removeEventListener("mousemove", onMove);
              btn.removeEventListener("mouseleave", onLeave);
            });
          });

          return () => cleanups.forEach((fn) => fn());
        },
      );
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="hero-root w-full py-10 md:py-12 px-5 md:px-10 lg:px-16"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center font-mono uppercase text-xs text-textMuted tracking-[1px]">
        <span data-hero-meta>Alpha is a design-driven digital agency</span>
        <span data-hero-meta>Surabaya / Working Worlwide</span>
      </div>

      <div data-hero-headline className="flex flex-col py-4">
        <div className="overflow-hidden">
          <div
            data-hero-line
            className="text-5xl sm:text-7xl lg:text-8xl font-bold font-sans uppercase"
          >
            we shape
          </div>
        </div>
        <div className="flex gap-3 md:gap-4 items-center md:px-12 lg:px-24">
          <div
            data-hero-img
            className="w-20 sm:w-32 lg:w-42 shrink-0 overflow-hidden"
          >
            <img
              src="/images/hero-editorial-focal.jpg"
              alt="Hero Image"
              className="w-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <span
              data-hero-line
              className="block text-5xl sm:text-7xl lg:text-8xl italic font-serif text-accentPrimary"
            >
              distinctive
            </span>
          </div>
        </div>
        <div className="overflow-hidden">
          <div
            data-hero-line
            className="text-5xl sm:text-7xl lg:text-8xl font-bold font-sans uppercase"
          >
            digital brands.
          </div>
        </div>
      </div>

      <div className="py-10 flex flex-col gap-8 md:flex-row md:justify-between md:items-center">
        <p
          data-hero-cta
          className="font-dm-sans text-textMuted w-full max-w-[400px]"
        >
          A senior-led design studio partnering with ambitious startups and
          emerging brands to craft bold identities, editorial websites, and
          unmistakable digital experiences.
        </p>
        <div className="flex flex-wrap gap-2">
          <div data-hero-cta>
            <button
              type="button"
              data-hero-magnetic
              className="group relative overflow-hidden cursor-pointer px-6 py-3 text-sm font-dm-sans bg-[var(--bgInverse)] text-textSecondary will-change-transform"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-accentPrimary translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />
              <span
                data-hero-magnetic-inner
                className="relative z-10 flex items-center gap-2 will-change-transform"
              >
                Start a Project
                <span className="relative inline-flex w-4 h-4 overflow-hidden">
                  <IconArrowUpRight
                    size={16}
                    className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-4 group-hover:-translate-y-4"
                  />
                  <IconArrowUpRight
                    size={16}
                    className="absolute inset-0 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                  />
                </span>
              </span>
            </button>
          </div>

          <div data-hero-cta>
            <button
              type="button"
              data-hero-magnetic
              className="group relative overflow-hidden cursor-pointer px-6 py-3 text-sm font-dm-sans border border-[var(--bgInverse)] text-textPrimary transition-colors duration-500 hover:text-textSecondary will-change-transform"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[var(--bgInverse)] translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />
              <span
                data-hero-magnetic-inner
                className="relative z-10 flex items-center gap-2 will-change-transform"
              >
                Selected Works
                <span className="relative inline-flex w-4 h-4 overflow-hidden">
                  <IconArrowUpRight
                    size={16}
                    className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-4 group-hover:-translate-y-4"
                  />
                  <IconArrowUpRight
                    size={16}
                    className="absolute inset-0 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                  />
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
