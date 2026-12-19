"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";

const LINKS = [
  { href: "/#materials", label: "Materials" },
  { href: "/#ordering", label: "How ordering works" },
  { href: "/#quote", label: "Quote" },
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
        <Link className="btn btn-accent header-cta" href="/#quote">
          Get a same-day quote
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              d="M 3 7 H 21 M 3 12 H 21 M 3 17 H 21"
              stroke="currentColor"
              strokeWidth="2.2"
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
          <Link className="btn btn-accent w-full" href="/#quote" onClick={() => setOpen(false)}>
            Get a same-day quote
          </Link>
        </div>
      </div>
    </header>
  );
}
