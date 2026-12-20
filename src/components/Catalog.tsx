"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MATERIALS, SHAPES, type ShapeOption } from "@/lib/catalog";

const MATERIAL_FILTERS = ["All", "Delrin", "Nylon", "UHMW", "PTFE", "Polycarbonate", "PEEK"] as const;

function quoteHref(material: string, shape?: string) {
  const params = new URLSearchParams();
  params.set("material", material);
  if (shape) params.set("shape", shape);
  return `/?${params.toString()}#quote`;
}

function prefillQuote(material: string, shape?: string) {
  const href = quoteHref(material, shape);
  window.history.pushState({}, "", href);
  window.dispatchEvent(
    new CustomEvent("plantcrew:quote-prefill", {
      detail: { material, shape },
    }),
  );
  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
}

export function Catalog() {
  const [materialFilter, setMaterialFilter] =
    useState<(typeof MATERIAL_FILTERS)[number]>("All");
  const [shapeFilter, setShapeFilter] = useState<"All" | ShapeOption>("All");

  const items = useMemo(() => {
    return MATERIALS.filter((item) => {
      const materialOk =
        materialFilter === "All" || item.family === materialFilter;
      const shapeOk =
        shapeFilter === "All" || item.forms.includes(shapeFilter);
      return materialOk && shapeOk;
    });
  }, [materialFilter, shapeFilter]);

  return (
    <section className="section section-paper" id="materials">
      <div className="wrap">
        <p className="eyebrow" style={{ color: "#8a6a12" }}>
          Materials and shapes
        </p>
        <h2>Stock materials and shapes</h2>
        <p className="section-lead">
          We stock Delrin in natural and black, plus Nylon 6/6, UHMW, PTFE,
          polycarbonate, and PEEK. Sheet, rod, bar, and tube are cut to the size
          you send. Click a material or a shape to fill in the quote form.
        </p>

        <div className="filter-row" role="group" aria-label="Filter by material">
          {MATERIAL_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              className="chip"
              aria-pressed={materialFilter === filter}
              onClick={() => setMaterialFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="filter-row" role="group" aria-label="Filter by shape">
          {(["All", ...SHAPES] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              className="chip"
              aria-pressed={shapeFilter === filter}
              onClick={() => setShapeFilter(filter)}
            >
              {filter === "Sheet" ? "Sheet / Plate" : filter}
            </button>
          ))}
        </div>

        <div className="catalog-grid">
          {items.map((item) => (
            <article className="material-card" key={item.id}>
              <div className="material-top">
                <div
                  className="swatch"
                  style={{ background: item.swatch, color: item.ink }}
                  aria-hidden="true"
                />
                <div>
                  <h3>
                    <Link
                      href={quoteHref(item.name)}
                      onClick={(event) => {
                        event.preventDefault();
                        prefillQuote(item.name);
                      }}
                    >
                      {item.name}
                    </Link>
                  </h3>
                  <p className="aka">
                    {item.aka} · {item.colour}
                  </p>
                </div>
              </div>
              <p>{item.blurb}</p>
              <div className="form-pills">
                {item.forms.map((shape) => (
                  <Link
                    key={shape}
                    href={quoteHref(item.name, shape)}
                    onClick={(event) => {
                      event.preventDefault();
                      prefillQuote(item.name, shape);
                    }}
                  >
                    {shape === "Sheet" ? "Sheet / Plate" : shape}
                  </Link>
                ))}
              </div>
              <div className="card-meta">
                <span>
                  We cut to your blank size with a ±1/16 inch saw-cut tolerance.
                  Lot and mill certs are included when you ask for them, and you
                  can order one blank or a production run.
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
