"use client";

import { IconArrowUpRight } from "@tabler/icons-react";
import React, { useEffect, useState } from "react";
import HamburgerMenu from "./HamburgerMenu";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="w-full flex items-center justify-between gap-4 py-3 px-5 md:px-10 lg:px-16">
        <div className="font-sans font-bold text-lg md:text-xl flex gap-1 items-end whitespace-nowrap">
          ALPHA Std <div className="w-2 h-2 bg-accentPrimary"></div>
        </div>
        <div className="hidden md:flex font-medium text-sm items-center gap-4 lg:gap-6 font-dm-sans">
          <div>Work</div>
          <div>Studio</div>
          <div>Services</div>
          <div>Process</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex px-6 py-3 text-sm items-center gap-2 font-dm-sans bg-accentPrimary text-white whitespace-nowrap">
            Start a Project <IconArrowUpRight size={16} />
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="md:hidden font-mono text-sm font-bold uppercase cursor-pointer"
          >
            [menu]
          </button>
        </div>
      </div>

      <HamburgerMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
