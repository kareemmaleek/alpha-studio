import React from "react";

export default function Footer() {
  return (
    <div className="w-full py-16 md:py-24 bg-bgInverse px-5 md:px-10 lg:px-16 border-t border-white/5 overflow-hidden">
      <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-20">
        <div className="w-fit max-w-full">
          <h3 className="font-sans text-textSecondary text-[72px] sm:text-[110px] lg:text-[150px] leading-none lg:-mt-20 font-bold uppercase">
            Alpha
          </h3>
          <span className="text-sm text-textMuted font-mono">
            © 2026 MONO STUDIO. ALL RIGHTS RESERVED.
            <br /> created by{" "}
            <a
              href={"nornetics.com"}
              target="_blank"
              className="underline text-textSecondary"
            >
              nornetics
            </a>
          </span>
        </div>

        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:flex lg:justify-between lg:items-center">
          <div className="flex flex-col gap-2 text-textSecondary text-sm">
            <span className="font-mono text-textMuted uppercase font-bold">
              index
            </span>
            <div>Work</div>
            <div>Studio</div>
            <div>Services</div>
            <div>Process</div>
          </div>
          <div className="flex flex-col gap-2 text-textSecondary text-sm">
            <span className="font-mono text-textMuted uppercase font-bold">
              social
            </span>
            <div>Instagram</div>
            <div>Linkedin</div>
            <div>Behance</div>
            <div>X / Twitter</div>
          </div>
          <div className="flex flex-col gap-2 text-textSecondary text-sm col-span-2 sm:col-span-1 break-words">
            <span className="font-mono text-textMuted uppercase font-bold">
              office
            </span>
            <div>hello@aplhastudio.norn</div>
            <div>Surabaya, ID (GMT+7)</div>
            <div>Mon-Fri, 09.00-17.00</div>
          </div>
        </div>
      </div>
    </div>
  );
}
