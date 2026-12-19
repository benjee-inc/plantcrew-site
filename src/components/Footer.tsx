import Link from "next/link";
import { BRAND } from "@/config/brand";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p style={{ marginTop: 14, maxWidth: 360 }}>
            Cut-to-size engineering plastics for CNC machine shops and hardware
            teams in the GTA and Southern Ontario.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <p className="footer-head">Site</p>
          <ul>
            <li>
              <Link href="/#materials">Materials</Link>
            </li>
            <li>
              <Link href="/#ordering">How ordering works</Link>
            </li>
            <li>
              <Link href="/quote/">Get a quote</Link>
            </li>
            <li>
              <Link href="/#faq">FAQ</Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="footer-head">Contact</p>
          <p>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </p>
          {BRAND.phone ? (
            <p style={{ marginTop: 8 }}>
              <a href={`tel:${BRAND.phone}`}>{BRAND.phone}</a>
            </p>
          ) : null}
          <p style={{ marginTop: 8 }}>Greater Toronto Area, Ontario.</p>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>
          {BRAND.name} · Cut-to-size engineering plastics · Greater Toronto Area,
          Ontario.
        </p>
      </div>
    </footer>
  );
}
