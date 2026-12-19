import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: `Get a same-day quote | ${BRAND.name}`,
  description:
    "The old audit page now points to the cut-to-size plastics quote form.",
  robots: { index: false, follow: true },
};

export default function AuditRedirectPage() {
  return (
    <main id="content" className="section section-paper">
      <div className="wrap">
        <meta httpEquiv="refresh" content="0; url=/quote/" />
        <h1 className="page-title">Get a same-day quote</h1>
        <p className="section-lead">
          This page moved.{" "}
          <Link href="/quote/">Open the quote form</Link>.
        </p>
        <script
          dangerouslySetInnerHTML={{
            __html: "window.location.replace('/quote/');",
          }}
        />
      </div>
    </main>
  );
}
