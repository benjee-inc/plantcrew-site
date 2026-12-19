import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: `Get a same-day quote | ${BRAND.name}`,
  description:
    "Send a cut list for Delrin, Nylon, UHMW, PTFE, Polycarbonate, or PEEK. Same-day quote. 24 to 48 hour delivery across the GTA.",
};

export default function QuotePage() {
  return (
    <main id="content" className="section section-dark quote-page">
      <div className="wrap quote-layout">
        <div>
          <p className="eyebrow">Quote</p>
          <h1 className="page-title">Get a same-day quote</h1>
          <p className="section-lead">
            Send the material, shape, thickness or diameter, cut size, and
            quantity. We send a firm delivered price the same day. Delivery
            across the GTA in 24 to 48 hours.
          </p>
        </div>
        <QuoteForm headingLevel={2} />
      </div>
    </main>
  );
}
