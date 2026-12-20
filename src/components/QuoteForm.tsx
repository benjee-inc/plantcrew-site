"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { BRAND } from "@/config/brand";
import { MATERIAL_OPTIONS, SHAPES, SHAPE_LABELS } from "@/lib/catalog";
import {
  QUOTE_PREFILL_EVENT,
  dimensionsFromPrefill,
  isMaterialOption,
  isShapeOption,
  type QuotePrefill,
} from "@/lib/quote-bus";

type QuotePayload = {
  material: string;
  shape: string;
  thickness: string;
  dimensions: string;
  quantity: string;
  city: string;
  shop: string;
  email: string;
  phone: string;
  notes: string;
  millCert: boolean;
};

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

function buildMailto(payload: QuotePayload) {
  const lines = [
    "Cut-to-size quote request",
    "",
    `Material: ${payload.material}`,
    `Shape: ${payload.shape}`,
    `Thickness or diameter: ${payload.thickness}`,
    `Cut dimensions: ${payload.dimensions}`,
    `Quantity: ${payload.quantity}`,
    `City or postal code: ${payload.city}`,
    `Shop: ${payload.shop}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Additional mill certification: ${payload.millCert ? "Yes" : "No"}`,
    `Notes: ${payload.notes || "None"}`,
  ];
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Quote request from ${payload.shop}`,
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function QuoteForm() {
  const doneRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState<QuotePayload | null>(null);
  const [material, setMaterial] = useState("");
  const [shape, setShape] = useState("");
  const [thickness, setThickness] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [quantity, setQuantity] = useState("");
  const [millCert, setMillCert] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    function apply(prefill: QuotePrefill) {
      if (isMaterialOption(prefill.material)) setMaterial(prefill.material);
      if (isShapeOption(prefill.shape)) setShape(prefill.shape);
      if (prefill.thickness) setThickness(prefill.thickness);
      const nextDimensions = dimensionsFromPrefill(prefill);
      if (nextDimensions) setDimensions(nextDimensions);
      if (prefill.quantity) setQuantity(prefill.quantity);
      if (typeof prefill.millCert === "boolean") setMillCert(prefill.millCert);
      if (prefill.notes) setNotes(prefill.notes);
    }

    function applyFromUrl() {
      const params = new URLSearchParams(window.location.search);
      apply({
        material: params.get("material") ?? undefined,
        shape: params.get("shape") ?? undefined,
      });
    }

    function applyFromEvent(event: Event) {
      apply((event as CustomEvent<QuotePrefill>).detail ?? {});
    }

    applyFromUrl();
    window.addEventListener("popstate", applyFromUrl);
    window.addEventListener(QUOTE_PREFILL_EVENT, applyFromEvent);
    return () => {
      window.removeEventListener("popstate", applyFromUrl);
      window.removeEventListener(QUOTE_PREFILL_EVENT, applyFromEvent);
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
      city: String(data.get("city") ?? ""),
      shop: String(data.get("shop") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      notes: String(data.get("notes") ?? ""),
      millCert: data.get("millCert") === "on",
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
          {status === "sent" ? "Quote request received" : "Your email app should open now"}
        </p>
        <p className="section-lead">
          {status === "sent"
            ? "We will review the cut list and send a delivered price the same day."
            : `Send the message to ${BRAND.email} and we will quote it the same day.`}
        </p>
        <ul className="confirm-list">
          <li>Material: {submitted.material}</li>
          <li>Shape: {submitted.shape}</li>
          <li>Thickness or diameter: {submitted.thickness}</li>
          <li>Cut dimensions: {submitted.dimensions}</li>
          <li>Quantity: {submitted.quantity}</li>
          <li>City or postal code: {submitted.city}</li>
          <li>Shop: {submitted.shop}</li>
          <li>Email: {submitted.email}</li>
          <li>Phone: {submitted.phone}</li>
          <li>Additional mill certification: {submitted.millCert ? "Yes" : "No"}</li>
          {submitted.notes ? <li>Notes: {submitted.notes}</li> : null}
        </ul>
      </div>
    );
  }

  return (
    <form className="form-panel" onSubmit={onSubmit}>
      <h3 className="form-done">Quote form</h3>
      <div className="form-grid" style={{ marginTop: 16 }}>
        <div className="field">
          <label htmlFor="material">Material</label>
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
                {SHAPE_LABELS[option]}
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
            value={thickness}
            onChange={(event) => setThickness(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="dimensions">Cut dimensions</label>
          <input
            id="dimensions"
            name="dimensions"
            required
            value={dimensions}
            onChange={(event) => setDimensions(event.target.value)}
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
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="city">City or postal code</label>
          <input id="city" name="city" required autoComplete="postal-code" />
        </div>
        <div className="field">
          <label htmlFor="shop">Name or shop</label>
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
          <label className="check-row" htmlFor="millCert">
            <input
              id="millCert"
              name="millCert"
              type="checkbox"
              checked={millCert}
              onChange={(event) => setMillCert(event.target.checked)}
            />
            Additional mill certification required
          </label>
        </div>
        <div className="field full">
          <label htmlFor="notes">Optional notes for drawings or mill certs</label>
          <textarea
            id="notes"
            name="notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>
      </div>
      {status === "error" ? (
        <p className="form-error" ref={doneRef} tabIndex={-1} role="alert">
          The quote did not send. Email the cut list to{" "}
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
        </p>
      ) : null}
      <div className="form-foot">
        <button className="btn btn-green btn-lg" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Request a quote"}
        </button>
      </div>
    </form>
  );
}
