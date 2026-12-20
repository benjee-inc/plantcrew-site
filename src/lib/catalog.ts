export const SHAPES = ["Sheet", "Rod", "Bar", "Tube"] as const;
export type ShapeOption = (typeof SHAPES)[number];

export const MATERIALS = [
  {
    id: "delrin-natural",
    name: "Delrin Natural",
    family: "Delrin",
    aka: "Acetal / POM",
    colour: "Natural",
    forms: ["Sheet", "Rod", "Bar", "Tube"] as ShapeOption[],
    blurb:
      "It machines cleanly and holds size, and shops use it for gears, bushings, wear pads, and fixtures.",
    swatch: "#efe6c9",
    ink: "#3a3424",
  },
  {
    id: "delrin-black",
    name: "Delrin Black",
    family: "Delrin",
    aka: "Acetal / POM",
    colour: "Black",
    forms: ["Sheet", "Rod", "Bar", "Tube"] as ShapeOption[],
    blurb:
      "This is the same acetal as natural Delrin, supplied in black for visible machine parts and fixtures.",
    swatch: "#1c1d1f",
    ink: "#f4f1ea",
  },
  {
    id: "nylon",
    name: "Nylon 6/6",
    family: "Nylon",
    aka: "Polyamide",
    colour: "Natural",
    forms: ["Sheet", "Rod", "Bar", "Tube"] as ShapeOption[],
    blurb:
      "It is tough and wear resistant, and shops use it for rollers, wear strips, gears, and structural plastic parts.",
    swatch: "#e8dcc4",
    ink: "#3a3424",
  },
  {
    id: "uhmw",
    name: "UHMW",
    family: "UHMW",
    aka: "UHMW-PE",
    colour: "Natural",
    forms: ["Sheet", "Rod", "Bar"] as ShapeOption[],
    blurb:
      "It has low friction and high abrasion resistance, and shops use it for wear strips, guides, and liners.",
    swatch: "#f4f6f2",
    ink: "#2a2e28",
  },
  {
    id: "ptfe",
    name: "PTFE / Teflon",
    family: "PTFE",
    aka: "Teflon",
    colour: "White",
    forms: ["Sheet", "Rod", "Tube"] as ShapeOption[],
    blurb:
      "It has very low friction and strong chemical resistance, and shops use it for seals, seats, and chemical-service parts.",
    swatch: "#f7f7f4",
    ink: "#2c2c2a",
  },
  {
    id: "polycarbonate",
    name: "Polycarbonate",
    family: "Polycarbonate",
    aka: "PC",
    colour: "Clear",
    forms: ["Sheet", "Rod", "Tube"] as ShapeOption[],
    blurb:
      "It is clear and impact resistant, and shops use it for machine guards, covers, and sight windows.",
    swatch: "#d7e6ee",
    ink: "#1d333d",
  },
  {
    id: "peek",
    name: "PEEK",
    family: "PEEK",
    aka: "Polyether ether ketone",
    colour: "Natural",
    forms: ["Sheet", "Rod", "Tube"] as ShapeOption[],
    blurb:
      "It is a high-temperature, high-strength plastic for demanding machined parts.",
    swatch: "#c4a574",
    ink: "#2c2416",
  },
] as const;

export const MATERIAL_OPTIONS = [
  "Delrin Natural",
  "Delrin Black",
  "Nylon 6/6",
  "UHMW",
  "PTFE/Teflon",
  "Polycarbonate",
  "PEEK",
  "Other",
] as const;

export type MaterialOption = (typeof MATERIAL_OPTIONS)[number];
export function materialToOption(name: string): MaterialOption {
  const found = MATERIAL_OPTIONS.find((option) => option === name);
  return found ?? "Other";
}
