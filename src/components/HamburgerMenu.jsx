import { IconArrowUpRight } from "@tabler/icons-react";
import React from "react";

const MENU_ITEMS = ["Work", "Studio", "Services", "Process"];

export default function HamburgerMenu({ open = false, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
        open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      aria-hidden={!open}
    >
      <div className="w-full h-dvh bg-bgInverse py-12 px-10 flex flex-col justify-between overflow-y-auto">
        <div className="flex justify-between">
          <h1 className="font-sans font-bold text-textSecondary text-lg md:text-xl flex gap-1 items-end whitespace-nowrap">
            ALPHA Std <div className="w-2 h-2 bg-accentPrimary"></div>
          </h1>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-sm font-bold text-textMuted uppercase cursor-pointer"
          >
            [close]
          </button>
        </div>

        <div className="flex flex-col py-20">
          {MENU_ITEMS.map((item, i) => (
            <div
              key={item}
              onClick={onClose}
              className="flex gap-4 border-b border-white/10 py-5 cursor-pointer"
            >
              <span className="font-mono text-accentOnDark text-sm self-end">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-dm-sans font-bold uppercase text-textSecondary text-2xl">
                {item}
              </span>
            </div>
          ))}
        </div>

        <div>
          <div className="px-4 py-2 md:px-6 md:py-3 text-sm flex justify-center items-center gap-2 font-dm-sans bg-accentPrimary text-white whitespace-nowrap">
            Start a Project <IconArrowUpRight size={16} />
          </div>
          <p className="font-mono text-xs text-textMuted text-center py-2">
            hello@alphastudio.norn · Surabaya, ID
          </p>
        </div>
      </div>
    </div>
  );
}
