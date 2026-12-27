"use client";

import { useRef, useState } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import { gsap, useGSAP } from "@/lib/gsap";

const EMAIL = "hello@aplhastudio.norn";

export default function Inquiries() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Subtle scroll-linked parallax on the background image
        gsap.fromTo(
          "[data-inquiries-bg]",
          { yPercent: -8, scale: 1.16 },
          {
            yPercent: 8,
            scale: 1.16,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        // Editorial entrance choreography
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 78%",
            once: true,
          },
        });

        tl.fromTo(
          "[data-inquiries-eyebrow]",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.85 },
        )
          .fromTo(
            "[data-inquiries-line]",
            { yPercent: 115, autoAlpha: 1 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 1.25,
              stagger: 0.12,
              clearProps: "transform",
            },
            0.08,
          )
          .fromTo(
            "[data-inquiries-item]",
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.95,
              stagger: 0.1,
              clearProps: "transform",
            },
            0.35,
          )
          .fromTo(
            "[data-inquiries-rule]",
            { scaleX: 0, autoAlpha: 1 },
            { scaleX: 1, autoAlpha: 1, duration: 1.1, ease: "power4.out" },
            0.55,
          );
      });

      // Magnetic pull for CTA buttons on fine-pointer desktop devices
      mm.add(
        "(prefers-reduced-motion: no-preference) and (pointer: fine)",
        () => {
          const cleanups = [];

          gsap.utils.toArray("[data-magnetic]").forEach((btn) => {
            const inner = btn.querySelector("[data-magnetic-inner]");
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
              xTo(relX * 0.28);
              yTo(relY * 0.35);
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silent ignore if clipboard is unavailable
    }
  };

  return (
    <div
      ref={root}
      className="relative overflow-hidden w-full py-16 md:py-24 bg-bgInverse px-5 md:px-10 lg:px-16"
    >
      <img
        data-inquiries-bg
        src="/images/inquiries-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-right opacity-20 pointer-events-none select-none will-change-transform"
      />
      <div className="relative z-10">
        <span
          data-inquiries-eyebrow
          className="inline-block text-xs text-textMuted font-medium font-mono tracking-[1px] uppercase"
        >
          project inquiries
        </span>

        <div className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl uppercase text-textSecondary py-4">
          <div className="overflow-hidden">
            <div data-inquiries-line>let&apos;s build something</div>
          </div>
          <div className="overflow-hidden">
            <div data-inquiries-line>
              <span className="text-accentOnDark font-serif italic font-normal normal-case pr-4">
                impossible
              </span>
              to ignore.
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
          <div className="flex flex-wrap gap-3 md:gap-5 py-10">
            <div data-inquiries-item>
              <button
                type="button"
                data-magnetic
                className="group cursor-pointer px-6 py-3 text-sm font-dm-sans bg-accentPrimary hover:bg-accentHover text-textSecondary transition-colors duration-300 will-change-transform"
              >
                <span
                  data-magnetic-inner
                  className="flex items-center gap-2 will-change-transform"
                >
                  Start a Project{" "}
                  <IconArrowUpRight
                    size={16}
                    className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </button>
            </div>

            <div data-inquiries-item>
              <button
                type="button"
                data-magnetic
                className="group cursor-pointer px-6 py-3 text-sm font-dm-sans border border-textMuted hover:border-textSecondary hover:bg-textSecondary hover:text-bgInverse text-textSecondary transition-colors duration-300 will-change-transform"
              >
                <span
                  data-magnetic-inner
                  className="flex items-center gap-2 will-change-transform"
                >
                  Request Private Deck{" "}
                  <IconArrowUpRight
                    size={16}
                    className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </button>
            </div>
          </div>

          <div
            data-inquiries-item
            className="flex flex-col md:text-right"
          >
            <span className="text-sm font-sans uppercase text-textMuted">
              direct inquiries · click to copy
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="group cursor-pointer text-left md:text-right font-sans text-xl sm:text-2xl md:text-3xl text-textSecondary break-words transition-colors duration-300 hover:text-accentOnDark"
            >
              {EMAIL}{" "}
              <span className="px-1 font-mono text-xs text-accentOnDark">
                {copied ? "[copied!]" : "[copy]"}
              </span>
            </button>
            <div
              data-inquiries-rule
              className="my-2 h-1 w-[90%] bg-accentOnDark origin-left md:origin-right md:self-end will-change-transform"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
