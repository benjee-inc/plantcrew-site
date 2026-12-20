"use client";

import { FormEvent, useState } from "react";
import { MATERIAL_OPTIONS, SHAPES, SHAPE_LABELS, type ShapeOption } from "@/lib/catalog";
import { sendQuotePrefill } from "@/lib/quote-bus";

export function HeroQuoteCard() {
  const [shape, setShape] = useState<ShapeOption>("Sheet");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    sendQuotePrefill({
      material: String(data.get("material") ?? ""),
      shape,
      thickness: String(data.get("thickness") ?? ""),
      width: String(data.get("width") ?? ""),
      length: String(data.get("length") ?? ""),
      quantity: String(data.get("quantity") ?? ""),
      millCert: data.get("millCert") === "on",
    });
  }

  return (
    <form className="glass-card" onSubmit={onSubmit}>
      <div className="glass-head">
        <div>
          <h2>Get Your Quote</h2>
          <p>Same-day delivered price on cut-to-size stock</p>
        </div>
        <a className="pill-link" href="#quote">
          Full cut list &gt;
        </a>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="hero-material">Material *</label>
          <select id="hero-material" name="material" required defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {MATERIAL_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="field full">
          <span className="label-text">Shape *</span>
          <div className="shape-pills" role="group" aria-label="Shape">
            {SHAPES.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={shape === option}
                onClick={() => setShape(option)}
              >
                {SHAPE_LABELS[option]}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <label htmlFor="hero-thickness">Thickness / Dia (in)</label>
          <input id="hero-thickness" name="thickness" inputMode="decimal" />
        </div>
        <div className="field">
          <label htmlFor="hero-width">Width (in)</label>
          <input id="hero-width" name="width" inputMode="decimal" />
        </div>
        <div className="field">
          <label htmlFor="hero-length">Length (in)</label>
          <input id="hero-length" name="length" inputMode="decimal" />
        </div>
        <div className="field">
          <label htmlFor="hero-quantity">Quantity</label>
          <input id="hero-quantity" name="quantity" type="number" min={1} inputMode="numeric" />
        </div>
        <div className="field full">
          <label className="check-row" htmlFor="hero-mill">
            <input id="hero-mill" name="millCert" type="checkbox" />
            Additional mill certification required
          </label>
        </div>
      </div>
      <div className="form-foot">
        <button className="btn btn-blue btn-lg w-full" type="submit">
          Continue to Quote
        </button>
      </div>
      <p className="micro-note">
        Lot documentation is supplied with all orders. Email drawings to{" "}
        <a href="mailto:hello@plantcrewrobotics.com">hello@plantcrewrobotics.com</a>
      </p>
    </form>
  );
}
