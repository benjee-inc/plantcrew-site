import { BRAND } from "@/config/brand";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>{BRAND.name}</p>
        <p>Greater Toronto Area, Ontario</p>
        <p>Engineering plastics cut to size</p>
        <p>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </p>
      </div>
    </footer>
  );
}
