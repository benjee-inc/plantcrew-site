export const SHAPES = ["Sheet", "Rod", "Bar", "Tube"] as const;
export type ShapeOption = (typeof SHAPES)[number];

export const SHAPE_LABELS: Record<ShapeOption, string> = {
  Sheet: "Sheet / Plate",
  Rod: "Rod",
  Bar: "Bar",
  Tube: "Tube",
};

export const MATERIALS = [
  {
    id: "delrin",
    name: "Delrin (Acetal / POM)",
    quoteValue: "Delrin Natural",
    colour: "Natural and black",
    image: "/images/mat-delrin.jpg",
    forms: ["Sheet", "Rod", "Bar", "Tube"] as ShapeOption[],
    pills: ["Sheet", "Plate", "Rod", "Bar", "Tube"],
    blurb: "Used for machined parts, gears, bushings, rollers and fixtures.",
  },
  {
    id: "nylon",
    name: "Nylon 6/6",
    quoteValue: "Nylon 6/6",
    colour: "Natural",
    image: "/images/mat-nylon.jpg",
    forms: ["Sheet", "Rod", "Bar", "Tube"] as ShapeOption[],
    pills: ["Sheet", "Plate", "Rod", "Bar", "Tube"],
    blurb: "Used for rollers, wear strips, gears and structural machine parts.",
  },
  {
    id: "uhmw",
    name: "UHMW-PE",
    quoteValue: "UHMW-PE",
    colour: "Natural",
    image: "/images/mat-uhmw.jpg",
    forms: ["Sheet", "Rod", "Bar"] as ShapeOption[],
    pills: ["Sheet", "Plate", "Rod", "Bar"],
    blurb:
      "Used for wear strips, conveyor guides, liners and parts that slide against other surfaces.",
  },
  {
    id: "ptfe",
    name: "PTFE",
    quoteValue: "PTFE",
    colour: "White",
    image: "/images/mat-ptfe.jpg",
    forms: ["Sheet", "Rod", "Tube"] as ShapeOption[],
    pills: ["Sheet", "Plate", "Rod", "Tube"],
    blurb:
      "Used for seals, seats, gaskets and parts that need low friction or chemical resistance.",
  },
  {
    id: "polycarbonate",
    name: "Polycarbonate",
    quoteValue: "Polycarbonate",
    colour: "Clear",
    image: "/images/mat-polycarbonate.jpg",
    forms: ["Sheet", "Rod", "Tube"] as ShapeOption[],
    pills: ["Sheet", "Plate", "Rod", "Tube"],
    blurb: "Used for machine guards, covers and inspection windows.",
  },
  {
    id: "peek",
    name: "PEEK",
    quoteValue: "PEEK",
    colour: "Natural",
    image: "/images/mat-peek.jpg",
    forms: ["Sheet", "Rod", "Tube"] as ShapeOption[],
    pills: ["Sheet", "Plate", "Rod", "Tube"],
    blurb:
      "Used for machined components that need to withstand high temperatures and mechanical loads.",
  },
] as const;

export const MATERIAL_OPTIONS = [
  "Delrin Natural",
  "Delrin Black",
  "Nylon 6/6",
  "UHMW-PE",
  "PTFE",
  "Polycarbonate",
  "PEEK",
  "Other",
] as const;

export type MaterialOption = (typeof MATERIAL_OPTIONS)[number];

export function pillToShape(pill: string): ShapeOption {
  if (pill === "Plate" || pill === "Sheet") return "Sheet";
  if (pill === "Rod" || pill === "Bar" || pill === "Tube") return pill;
  return "Sheet";
}
