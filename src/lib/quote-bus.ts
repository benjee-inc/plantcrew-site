import type { MaterialOption, ShapeOption } from "@/lib/catalog";

export const QUOTE_PREFILL_EVENT = "plantcrew:quote-prefill";

export type QuotePrefill = {
  material?: string;
  shape?: string;
  thickness?: string;
  width?: string;
  length?: string;
  dimensions?: string;
  quantity?: string;
  millCert?: boolean;
  city?: string;
  notes?: string;
};

export function isMaterialOption(value: string | undefined): value is MaterialOption {
  return (
    !!value &&
    [
      "Delrin Natural",
      "Delrin Black",
      "Nylon 6/6",
      "UHMW-PE",
      "PTFE",
      "Polycarbonate",
      "PEEK",
      "Other",
    ].includes(value)
  );
}

export function isShapeOption(value: string | undefined): value is ShapeOption {
  return value === "Sheet" || value === "Rod" || value === "Bar" || value === "Tube";
}

export function dimensionsFromPrefill(prefill: QuotePrefill): string {
  if (prefill.dimensions) return prefill.dimensions;
  if (prefill.width && prefill.length) return `${prefill.width}" x ${prefill.length}"`;
  if (prefill.length) return `${prefill.length}" length`;
  if (prefill.width) return `${prefill.width}" width`;
  return "";
}

export function sendQuotePrefill(prefill: QuotePrefill, scroll = true) {
  window.dispatchEvent(
    new CustomEvent<QuotePrefill>(QUOTE_PREFILL_EVENT, { detail: prefill }),
  );
  if (scroll) {
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  }
}
