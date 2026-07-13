"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#201a131a] bg-[#fbf6ee]/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-base font-semibold tracking-tight text-[#201a13]">
            Travidesk
          </span>
          <div className="hidden items-center gap-7 md:flex">
            <button
              type="button"
              className="text-[11px] font-medium tracking-wider text-[#201a13]/70 uppercase transition-colors hover:text-[#201a13] cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              className="text-[11px] font-medium tracking-wider text-[#201a13]/70 uppercase transition-colors hover:text-[#201a13] cursor-pointer"
            >
              Pricing
            </button>
            <button
              type="button"
              className="text-[11px] font-medium tracking-wider text-[#201a13]/70 uppercase transition-colors hover:text-[#201a13] cursor-pointer"
            >
              Product
            </button>
          </div>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            className="text-xs font-medium text-[#201a13]/70 transition-colors hover:text-[#201a13] cursor-pointer"
          >
            Log in
          </button>
          <Button
            size="sm"
            className="h-8 rounded-[8px] bg-[#ff6a2a] px-4 text-xs font-medium text-white shadow-none hover:bg-[#ff6a2a]/90 cursor-pointer"
          >
            Start Free Trial
          </Button>
        </div>
        <button
          type="button"
          className="flex md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <X className="size-5 text-[#201a13]" />
          ) : (
            <Menu className="size-5 text-[#201a13]" />
          )}
        </button>
      </div>
      {open && (
        <div className="border-t border-[#201a131a] bg-[#fbf6ee] px-6 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-4">
            <button
              type="button"
              className="text-sm text-[#201a13]/70 text-left cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              className="text-sm text-[#201a13]/70 text-left cursor-pointer"
            >
              Pricing
            </button>
            <button
              type="button"
              className="text-sm text-[#201a13]/70 text-left cursor-pointer"
            >
              Product
            </button>
            <hr className="border-[#201a131a]" />
            <button
              type="button"
              className="text-sm font-medium text-[#201a13]/70 text-left cursor-pointer"
            >
              Log in
            </button>
            <Button className="w-full bg-[#ff6a2a] text-white hover:bg-[#ff6a2a]/90 text-xs cursor-pointer">
              Start Free Trial
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
