"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Moon } from "lucide-react";
import { nav, hotel } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-river-light/40 bg-night/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <Moon
            className="h-5 w-5 text-gold transition-transform group-hover:-rotate-12"
            strokeWidth={1.5}
          />
          <span className="font-display text-lg tracking-wide text-sand">
            The Moon <span className="italic text-gold-soft">Kampot</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-[0.15em] text-sand-dim">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={`tel:${hotel.phone1.replace(/\s/g, "")}`}
          className="hidden md:inline-block rounded-full border border-gold/50 px-5 py-2 font-mono text-xs uppercase tracking-[0.15em] text-gold transition-colors hover:bg-gold hover:text-ink"
        >
          Check availability
        </a>

        <button
          className="md:hidden text-sand"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col gap-1 border-t border-river-light/40 bg-night px-6 py-4 font-mono text-sm uppercase tracking-wide text-sand-dim">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-2 transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
