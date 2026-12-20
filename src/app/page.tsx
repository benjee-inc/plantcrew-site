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
            <h1>Cut-to-size engineering plastics</h1>
            <p className="hero-lead">
              We cut Delrin, nylon, UHMW, PTFE, polycarbonate, and PEEK to your
              blank size for CNC machine shops and hardware teams. Sheet, rod,
              bar, and tube are available with no full-sheet minimum, lot certs
              are included, and quotes go out the same day. Delivery across
              Mississauga, Brampton, Toronto, Vaughan, Oakville, Hamilton, and
              nearby areas takes 24 to 48 hours.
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
              <strong>24 to 48 hours</strong>
              <span>Delivery across the GTA</span>
            </div>
          </div>
        </div>
      </section>

      <Catalog />

      <section className="section section-dark" id="ordering">
        <div className="wrap">
          <p className="eyebrow">Ordering</p>
          <h2>How ordering works</h2>
          <div className="steps">
            <article className="step">
              <div className="step-num">1</div>
              <h3>Send your cut list</h3>
              <p>
                Tell us the material, shape, dimensions, and quantity for each
                blank.
              </p>
            </article>
            <article className="step">
              <div className="step-num">2</div>
              <h3>Get a quote the same day</h3>
              <p>
                We send one delivered price the same day, covering the cut stock
                and delivery to your shop.
              </p>
            </article>
            <article className="step">
              <div className="step-num">3</div>
              <h3>Delivered to your shop in 24 to 48 hours</h3>
              <p>
                We cut the blanks, check them with calipers, attach the lot
                cert, and deliver to your receiving dock in 24 to 48 hours.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="why">
        <div className="wrap">
          <p className="eyebrow" style={{ color: "#8a6a12" }}>
            Every order
          </p>
          <h2>What comes with every order</h2>
          <div className="why-grid">
            <article className="why-card">
              <h3>No full-sheet minimums</h3>
              <p>
                You can order one blank or a production run, so you only buy the
                plastic you will machine.
              </p>
            </article>
            <article className="why-card">
              <h3>24 to 48 hour GTA delivery</h3>
              <p>
                We deliver across the GTA in 24 to 48 hours. That helps when a
                distributor is quoting a 6 to 8 week backorder or the stock has
                to come across the border.
              </p>
            </article>
            <article className="why-card">
              <h3>Lot and mill certs included</h3>
              <p>
                The lot cert comes with the order, so the material on the bench
                matches the paperwork.
              </p>
            </article>
            <article className="why-card">
              <h3>Same-day quotes</h3>
              <p>
                Send the cut list and we will quote a delivered price the same
                day.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="quote">
        <div className="wrap quote-layout">
          <div>
            <p className="eyebrow">Quote</p>
            <h2>Request a quote</h2>
            <p className="section-lead">
              Send the material, shape, thickness or diameter, cut size, and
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
            <h2>Where we deliver</h2>
            <p className="section-lead">
              We deliver to Mississauga, Brampton, Toronto, Etobicoke, Vaughan,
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
            <h2>Common questions</h2>
            <div className="faq-item">
              <h3>What is your cut tolerance?</h3>
              <p>
                Saw-cut blanks are held to ±1/16 inch, which is ready for CNC.
              </p>
            </div>
            <div className="faq-item">
              <h3>Is there a minimum order?</h3>
              <p>There is no minimum. You can order one blank or a full run.</p>
            </div>
            <div className="faq-item">
              <h3>Do you include lot and mill certs?</h3>
              <p>Yes. Lot and mill certs are included with the order.</p>
            </div>
            <div className="faq-item">
              <h3>How fast is delivery?</h3>
              <p>Delivery across the GTA takes 24 to 48 hours.</p>
            </div>
            <div className="faq-item">
              <h3>How do I pay?</h3>
              <p>
                You can pay by card, Interac e-Transfer, or PO if your shop is
                already set up with us.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
