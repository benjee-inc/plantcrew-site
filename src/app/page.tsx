import Link from "next/link";
import { Catalog } from "@/components/Catalog";
import { HeroVisual } from "@/components/HeroVisual";
import { QuoteForm } from "@/components/QuoteForm";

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

export default function HomePage() {
  return (
    <main id="content">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">GTA and Southern Ontario</p>
            <h1>Cut-to-size engineering plastics.</h1>
            <p className="hero-lead">
              Delrin, Nylon, UHMW, PTFE, Polycarbonate, and PEEK. Sheet, rod,
              bar, and tube, cut to your blank size for CNC machine shops and
              hardware teams. No full-sheet minimums. Lot certs included.
              Same-day quotes. Delivery in 24 to 48 hours across Mississauga,
              Brampton, Toronto, Vaughan, Oakville, Hamilton, and surrounding
              areas.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-accent btn-lg" href="/#quote">
                Get a same-day quote
              </Link>
              <Link className="btn btn-outline btn-lg" href="/#materials">
                See materials
              </Link>
            </div>
          </div>
          <HeroVisual />
        </div>
        <div className="wrap">
          <div className="spec-strip">
            <div>
              <strong>No minimums</strong>
              <span>One blank or a full run</span>
            </div>
            <div>
              <strong>±1/16&quot;</strong>
              <span>Saw-cut blanks for CNC</span>
            </div>
            <div>
              <strong>Lot certs</strong>
              <span>Included with the order</span>
            </div>
            <div>
              <strong>24–48 hr</strong>
              <span>Delivery across the GTA</span>
            </div>
          </div>
        </div>
      </section>

      <Catalog />

      <section className="section section-dark" id="ordering">
        <div className="wrap">
          <p className="eyebrow">How ordering works</p>
          <h2>Three steps. Same-day price.</h2>
          <div className="steps">
            <article className="step">
              <div className="step-num">1</div>
              <h3>Send your cut list</h3>
              <p>Material, shape, dimensions, and quantity.</p>
            </article>
            <article className="step">
              <div className="step-num">2</div>
              <h3>Get a firm delivered price</h3>
              <p>The same day. One number, delivered to your dock.</p>
            </article>
            <article className="step">
              <div className="step-num">3</div>
              <h3>Cut, checked, delivered</h3>
              <p>
                Cut to size, checked with calipers, lot cert attached, delivered
                in 24 to 48 hours.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="why">
        <div className="wrap">
          <p className="eyebrow" style={{ color: "#8a6a12" }}>
            Why shops switch
          </p>
          <h2>The size you need, when you need it.</h2>
          <div className="why-grid">
            <article className="why-card">
              <h3>No full-sheet minimums</h3>
              <p>Order one blank or a production run. Stop paying for scrap you do not need.</p>
            </article>
            <article className="why-card">
              <h3>24 to 48 hour local delivery</h3>
              <p>
                Local GTA delivery in 24 to 48 hours. Distributor backorders take
                6 to 8 weeks, and cross-border freight adds more delay.
              </p>
            </article>
            <article className="why-card">
              <h3>Lot and mill certs included</h3>
              <p>The cert rides with the order, so the material on the bench matches the paperwork.</p>
            </article>
            <article className="why-card">
              <h3>Same-day quoting</h3>
              <p>Send the cut list. Get a firm delivered price the same day. No 3-day email and PO runaround.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="quote">
        <div className="wrap quote-layout">
          <div>
            <p className="eyebrow">Quote</p>
            <h2>Send the size. Get the price today.</h2>
            <p className="section-lead">
              Tell us the material, shape, thickness or diameter, cut size, and
              quantity. We quote a delivered price the same day.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section className="section section-paper" id="faq">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow" style={{ color: "#8a6a12" }}>
              Service area
            </p>
            <h2>GTA and Southern Ontario.</h2>
            <p className="section-lead">
              Serving Mississauga, Brampton, Toronto, Etobicoke, Vaughan,
              Markham, Oakville, Hamilton, Waterloo, Cambridge, and across
              Southern Ontario.
            </p>
            <div className="city-list">
              {CITIES.map((city) => (
                <span key={city}>{city}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow" style={{ color: "#8a6a12" }}>
              FAQ
            </p>
            <h2>Straight answers.</h2>
            <div className="faq-item">
              <h3>What&apos;s your cut tolerance?</h3>
              <p>±1/16&quot; saw-cut blanks ready for CNC.</p>
            </div>
            <div className="faq-item">
              <h3>Is there a minimum order?</h3>
              <p>No. One blank or a full run.</p>
            </div>
            <div className="faq-item">
              <h3>Do you include lot/mill certs?</h3>
              <p>Yes.</p>
            </div>
            <div className="faq-item">
              <h3>How fast is delivery?</h3>
              <p>24 to 48 hours across the GTA.</p>
            </div>
            <div className="faq-item">
              <h3>How do I pay?</h3>
              <p>Card, Interac e-Transfer, or PO for established shops.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
