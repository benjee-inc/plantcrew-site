"use client";

import { sendQuotePrefill } from "@/lib/quote-bus";
import type { ShapeOption } from "@/lib/catalog";

const SHAPES: { shape: ShapeOption; title: string; body: string }[] = [
  {
    shape: "Sheet",
    title: "Sheet and plate",
    body: "For panels, machine parts, fixtures and larger blanks.",
  },
  {
    shape: "Rod",
    title: "Rod",
    body: "For turned parts, bushings, rollers and cylindrical components.",
  },
  {
    shape: "Bar",
    title: "Bar",
    body: "For machining rectangular components and other stock shapes.",
  },
  {
    shape: "Tube",
    title: "Tube",
    body: "For hollow components and applications that need plastic tubing.",
  },
];

export function ShapeCards() {
  return (
    <section className="section section-alt" id="shapes">
      <div className="wrap">
        <h2>What shape do you need?</h2>
        <div className="shape-grid">
          {SHAPES.map((item) => (
            <button
              key={item.shape}
              type="button"
              className="shape-card"
              onClick={() => sendQuotePrefill({ shape: item.shape })}
            >
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </button>
          ))}
        </div>
        <p className="section-note">
          Send us the dimensions and quantity. We&apos;ll quote the cuts.
        </p>
      </div>
    </section>
  );
}
