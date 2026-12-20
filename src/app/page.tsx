import Link from "next/link";
import { Catalog } from "@/components/Catalog";
import { QuoteForm } from "@/components/QuoteForm";
import { ShapeCards } from "@/components/ShapeCards";
import { BRAND } from "@/config/brand";

const CITIES = [
  "Mississauga",
  "Brampton",
  "Toronto",
  "Etobicoke",
  "Vaughan",
  "Markham",
  "Oakville",
  "Hamilton",
  "Waterloo",
  "Cambridge",
];

const FAQS = [
  {
    q: "Can I order less than a full sheet?",
    a: "Yes. There's no full-sheet minimum. You can order a single blank or a larger batch.",
  },
  {
    q: "Can you cut material to my dimensions?",
    a: 'Yes. Send us the dimensions and quantities. Our standard saw-cut tolerance is ±1/16".',
  },
  {
    q: "Do you machine finished parts?",
    a: "Our current service is supplying plastic stock cut to size. We supply blanks for your shop to machine.",
  },
  {
    q: "Can I send you a drawing?",
    a: "Yes. Send a PDF, spreadsheet or cut list with your quote request.",
  },
  {
    q: "How quickly will I get a quote?",
    a: "We aim to send quotes the same day.",
  },
  {
    q: "How long does delivery take?",
    a: "GTA deliveries typically take 24–48 hours on stocked material.",
  },
  {
    q: "Do you supply material certificates?",
    a: "Lot documentation is supplied with orders. Let us know if you need additional mill certification.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Card, Interac e-Transfer and purchase orders for approved accounts.",
  },
];

export default function HomePage() {
  return (
    <main id="content">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">GTA AND SOUTHERN ONTARIO</p>
            <h1>Engineering plastics cut to size</h1>
            <p className="hero-lead">
              Delrin, Nylon, UHMW, PTFE, polycarbonate and PEEK. Cut from sheet,
              rod, bar and tube to the dimensions you specify.
            </p>
            <p className="hero-audience">
              For machine shops, OEMs and manufacturers in the GTA.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-green btn-lg" href="/#quote">
                Get a quote
              </Link>
              <Link className="btn btn-outline btn-lg" href="/#materials">
                Browse materials
              </Link>
            </div>
          </div>
          <img
            className="hero-photo"
            src="/images/hero-shop.jpg"
            alt="Workshop cutting a plastic blank on a panel saw"
          />
        </div>
        <div className="spec-bar">
          <div className="wrap spec-bar-grid">
            <div>No full-sheet minimums</div>
            <div>Standard saw-cut ±1/16&quot;</div>
            <div>Same-day quotes</div>
            <div>24–48 hr GTA delivery</div>
          </div>
        </div>
      </section>

      <Catalog />
      <ShapeCards />

      <section className="section band-stone" id="industries">
        <div className="wrap">
          <h2>Machine shops and manufacturers</h2>
          <div className="industry-grid">
            <article className="industry-card">
              <h3>CNC machine shops</h3>
              <p>
                You have a job to run and need the right material in the right
                size. Send us your cut list and we&apos;ll quote the material and
                saw-cut blanks so you don&apos;t have to buy a full sheet or bar
                for a handful of parts. Whether it&apos;s one job or a regular
                order, send us what you need.
              </p>
            </article>
            <article className="industry-card">
              <h3>OEMs and manufacturers</h3>
              <p>
                Buying plastic stock for machine components, production
                equipment, fixtures or wear parts? We supply cut-to-size material
                for new builds, maintenance work and repeat production. Send us
                your dimensions, quantities and material requirements. We can
                quote individual orders or recurring requirements.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section band-white" id="cutting">
        <div className="wrap cutting-grid">
          <img
            className="cutting-photo"
            src="/images/cutting-saw.jpg"
            alt="Panel saw cutting plastic blanks beside digital calipers"
          />
          <div>
            <h2>Tell us the finished blank size</h2>
            <p className="section-lead">
              We cut stock to the dimensions on your order.
            </p>
            <p className="spec-callout">Standard saw-cut tolerance: ±1/16&quot;</p>
            <h3 className="subhead">A few things to know</h3>
            <ul className="know-list">
              <li>These are saw-cut blanks, not finished CNC-machined parts.</li>
              <li>
                Include the material, thickness or diameter, length, width and
                quantity in your request.
              </li>
              <li>If your part needs a tighter tolerance, tell us before ordering.</li>
              <li>
                Lot documentation is supplied with orders. Ask about any
                additional mill certification requirements.
              </li>
            </ul>
            <p className="section-note">
              Have a drawing or spreadsheet? Send it along with your quote
              request.
            </p>
          </div>
        </div>
      </section>

      <section className="section band-stone" id="quote">
        <div className="wrap quote-layout">
          <div>
            <h2>Send us your cut list</h2>
            <p className="section-lead">
              You don&apos;t need to put together a complicated RFQ. Email us a
              list or fill out the quote form with:
            </p>
            <ul className="quote-points">
              <li>Material and colour</li>
              <li>Sheet, rod, bar or tube</li>
              <li>Thickness or diameter</li>
              <li>Cut dimensions</li>
              <li>Quantity</li>
              <li>Delivery location</li>
            </ul>
            <p className="section-note">
              We&apos;ll review it and send you a delivered price the same day.
              Once you approve the quote, we&apos;ll prepare the order and
              arrange delivery.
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
      </section>

      <section className="section band-white" id="delivery">
        <div className="wrap">
          <h2>GTA and Southern Ontario delivery</h2>
          <p className="section-lead">
            We deliver engineering plastics to machine shops and manufacturers in
            Mississauga, Brampton, Toronto, Etobicoke, Vaughan, Markham,
            Oakville, Hamilton, Waterloo and Cambridge.
          </p>
          <div className="city-list">
            {CITIES.map((city) => (
              <span key={city}>{city}</span>
            ))}
          </div>
          <p className="section-note">
            GTA delivery typically takes 24–48 hours on stocked material.
          </p>
          <p className="section-note">
            Need delivery somewhere else in Southern Ontario? Send us your postal
            code.
          </p>
        </div>
      </section>

      <section className="section band-stone" id="faq">
        <div className="wrap">
          <h2>Questions before ordering?</h2>
          <div className="faq-grid">
            {FAQS.map((item) => (
              <article className="faq-item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="wrap">
          <h2>Have a cut list? Send it over</h2>
          <p>
            Tell us the material, dimensions and quantity. We&apos;ll check the
            request and send you a price. You can attach a drawing or
            spreadsheet if that&apos;s easier.
          </p>
          <div className="final-actions">
            <Link className="btn btn-green btn-lg" href="/#quote">
              Get a quote
            </Link>
            <a className="email-link" href={`mailto:${BRAND.email}`}>
              {BRAND.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
