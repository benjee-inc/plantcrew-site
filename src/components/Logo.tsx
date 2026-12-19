import { BRAND } from "@/config/brand";

export function Logo() {
  return (
    <span className="logo">
      <svg
        className="logo-mark"
        viewBox="0 0 32 32"
        width="32"
        height="32"
        aria-hidden="true"
      >
        <rect width="32" height="32" fill="#111315" />
        <rect x="4" y="6" width="24" height="3" fill="#f0b429" />
        <rect x="6" y="13" width="14" height="10" fill="#efe6c9" />
        <circle cx="21" cy="21" r="5" fill="#1c1d1f" stroke="#f0b429" strokeWidth="1.4" />
      </svg>
      <span>{BRAND.name}</span>
    </span>
  );
}
