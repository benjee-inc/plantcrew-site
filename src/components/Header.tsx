"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";

const LINKS = [
  { href: "/#materials", label: "Materials" },
  { href: "/#shapes", label: "Shapes" },
  { href: "/#cutting", label: "Cutting" },
  { href: "/#delivery", label: "Delivery" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link href="/" aria-label="PlantCrew home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="btn btn-green header-cta" href="/#quote">
          Get a quote
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M 4 7 H 20 M 4 12 H 20 M 4 17 H 20"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`}>
        <div className="wrap">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            className="btn btn-green w-full"
            href="/#quote"
            onClick={() => setOpen(false)}
          >
            Get a quote
          </Link>
        </div>
      </div>
    </header>
  );
}
