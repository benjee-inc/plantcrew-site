import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: `Request a quote | ${BRAND.name}`,
  description:
    "Send a cut list for Delrin, nylon, UHMW, PTFE, polycarbonate, or PEEK. We quote the same day and deliver across the GTA in 24 to 48 hours.",
};

export default function QuotePage() {
  return (
    <main id="content" className="section section-dark quote-page">
      <div className="wrap quote-layout">
        <div>
          <p className="eyebrow">Quote</p>
          <h1 className="page-title">Request a quote</h1>
          <p className="section-lead">
            Send the material, shape, thickness or diameter, cut size, and
            quantity. We send a delivered price the same day, and delivery
            across the GTA takes 24 to 48 hours.
          </p>
        </div>
        <QuoteForm headingLevel={2} />
      </div>
    </main>
  );
}
