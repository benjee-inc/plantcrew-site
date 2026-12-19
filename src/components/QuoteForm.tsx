"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { BRAND, QUOTE_PROMISE } from "@/config/brand";
import {
  MATERIAL_OPTIONS,
  SHAPES,
  type MaterialOption,
  type ShapeOption,
} from "@/lib/catalog";

type QuotePayload = {
  material: string;
  shape: string;
  thickness: string;
  dimensions: string;
  quantity: string;
  lotCert: boolean;
  shop: string;
  email: string;
  phone: string;
  notes: string;
};

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

function isMaterial(value: string | null): value is MaterialOption {
  return !!value && (MATERIAL_OPTIONS as readonly string[]).includes(value);
}

function isShape(value: string | null): value is ShapeOption {
  return !!value && (SHAPES as readonly string[]).includes(value);
}

function buildMailto(payload: QuotePayload) {
  const lines = [
    "Cut-to-size quote request",
    "",
    `Material: ${payload.material}`,
    `Shape: ${payload.shape}`,
    `Thickness or diameter: ${payload.thickness}`,
    `Cut dimensions: ${payload.dimensions}`,
    `Quantity: ${payload.quantity}`,
    `Lot cert needed: ${payload.lotCert ? "Yes" : "No"}`,
    `Shop: ${payload.shop}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Notes: ${payload.notes || "None"}`,
  ];
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Quote request from ${payload.shop}`,
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function QuoteForm({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const doneRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState<QuotePayload | null>(null);
  const [material, setMaterial] = useState("");
  const [shape, setShape] = useState("");

  useEffect(() => {
    function applyFromUrl() {
      const params = new URLSearchParams(window.location.search);
      const materialParam = params.get("material");
      const shapeParam = params.get("shape");
      if (isMaterial(materialParam)) setMaterial(materialParam);
      if (isShape(shapeParam)) setShape(shapeParam);
    }

    function applyFromEvent(event: Event) {
      const detail = (event as CustomEvent<{ material?: string; shape?: string }>)
        .detail;
      if (isMaterial(detail?.material ?? null)) setMaterial(detail.material as string);
      if (isShape(detail?.shape ?? null)) setShape(detail.shape as string);
    }

    applyFromUrl();
    window.addEventListener("popstate", applyFromUrl);
    window.addEventListener("plantcrew:quote-prefill", applyFromEvent);
    return () => {
      window.removeEventListener("popstate", applyFromUrl);
      window.removeEventListener("plantcrew:quote-prefill", applyFromEvent);
    };
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "mailto" || status === "error") {
      doneRef.current?.focus();
    }
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const payload: QuotePayload = {
      material: String(data.get("material") ?? ""),
      shape: String(data.get("shape") ?? ""),
      thickness: String(data.get("thickness") ?? ""),
      dimensions: String(data.get("dimensions") ?? ""),
      quantity: String(data.get("quantity") ?? ""),
      lotCert: data.get("lotCert") === "on",
      shop: String(data.get("shop") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      notes: String(data.get("notes") ?? ""),
    };

    const endpoint = process.env.NEXT_PUBLIC_QUOTE_ENDPOINT?.trim();
    setSubmitted(payload);

    if (!endpoint) {
      window.location.href = buildMailto(payload);
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if ((status === "sent" || status === "mailto") && submitted) {
    return (
      <div className="form-panel" ref={doneRef} tabIndex={-1} role="status">
        <p className="form-done">
          {status === "sent" ? "Quote request received." : "Your email app should open now."}
        </p>
        <p style={{ marginTop: 10 }}>
          {status === "sent"
            ? "We will send a firm delivered price the same day."
            : `Send the message to ${BRAND.email} and we will quote it the same day.`}
        </p>
        <ul className="confirm-list">
          <li>Material: {submitted.material}</li>
          <li>Shape: {submitted.shape}</li>
          <li>Thickness or diameter: {submitted.thickness}</li>
          <li>Cut dimensions: {submitted.dimensions}</li>
          <li>Quantity: {submitted.quantity}</li>
          <li>Lot cert: {submitted.lotCert ? "Yes" : "No"}</li>
          <li>Shop: {submitted.shop}</li>
          <li>Email: {submitted.email}</li>
          <li>Phone: {submitted.phone}</li>
          {submitted.notes ? <li>Notes: {submitted.notes}</li> : null}
        </ul>
      </div>
    );
  }

  return (
    <form className="form-panel" onSubmit={onSubmit}>
      <Heading className={headingLevel === 1 ? "page-title" : undefined} style={headingLevel === 2 ? { fontSize: 32, marginBottom: 8 } : undefined}>
        {headingLevel === 1 ? "Get a same-day quote" : "Send your cut list"}
      </Heading>
      <p className="section-lead" style={{ marginBottom: 18 }}>
        Material, shape, size, and quantity. We send a firm delivered price the
        same day.
      </p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="material">Material and colour</label>
          <select
            id="material"
            name="material"
            required
            value={material}
            onChange={(event) => setMaterial(event.target.value)}
          >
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
        <div className="field">
          <label htmlFor="shape">Shape</label>
          <select
            id="shape"
            name="shape"
            required
            value={shape}
            onChange={(event) => setShape(event.target.value)}
          >
            <option value="" disabled>
              Select
            </option>
            {SHAPES.map((option) => (
              <option key={option} value={option}>
                {option === "Sheet" ? "Sheet / Plate" : option}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="thickness">Thickness or diameter</label>
          <input
            id="thickness"
            name="thickness"
            required
            placeholder='1/2", 1", 25 mm'
          />
        </div>
        <div className="field">
          <label htmlFor="dimensions">Cut dimensions</label>
          <input
            id="dimensions"
            name="dimensions"
            required
            placeholder='12" x 18", or 24" length'
          />
        </div>
        <div className="field">
          <label htmlFor="quantity">Quantity</label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min={1}
            required
            inputMode="numeric"
          />
        </div>
        <div className="field">
          <span className="label-spacer" style={{ fontSize: 14, fontWeight: 600 }}>
            Lot cert
          </span>
          <label className="check-row" htmlFor="lotCert">
            <input id="lotCert" name="lotCert" type="checkbox" defaultChecked />
            Lot cert needed
          </label>
        </div>
        <div className="field">
          <label htmlFor="shop">Shop name</label>
          <input id="shop" name="shop" required autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field full">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
        <div className="field full">
          <label htmlFor="notes">Notes (optional)</label>
          <textarea id="notes" name="notes" />
        </div>
      </div>
      {status === "error" ? (
        <p className="form-error" ref={doneRef} tabIndex={-1} role="alert">
          Something went wrong. Email the cut list to{" "}
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
        </p>
      ) : null}
      <div className="form-foot">
        <button className="btn btn-accent btn-lg" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Get a same-day quote"}
        </button>
        <p className="promise">{QUOTE_PROMISE}</p>
      </div>
    </form>
  );
}
