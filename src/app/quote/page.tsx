import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: `Get a quote | ${BRAND.name}`,
  description:
    "Send a cut list for Delrin, Nylon, UHMW, PTFE, polycarbonate or PEEK. We quote a delivered price the same day.",
};

export default function QuotePage() {
  return (
    <main id="content" className="section quote-page band-stone">
      <div className="wrap quote-layout">
        <div>
          <h1 className="page-title">Send us your cut list</h1>
          <p className="section-lead">
            You don&apos;t need to put together a complicated RFQ. Email us a
            list or fill out the quote form with the material, shape, thickness
            or diameter, cut dimensions, quantity and delivery location.
          </p>
          <p className="section-note">
            We&apos;ll review it and send you a delivered price the same day.
            Once you approve the quote, we&apos;ll prepare the order and arrange
            delivery.
          </p>
          <div className="sample-card">
            <p>Sample cut list</p>
            <pre>{`Delrin Black | Sheet | 0.500" x 12" x 18" | Qty 4
UHMW-PE Natural | Bar | 1.000" x 2" x 36" | Qty 10
Polycarbonate Clear | Sheet | 0.250" x 24" x 30" | Qty 2`}</pre>
          </div>
        </div>
        <QuoteForm />
      </div>
    </main>
  );
}
