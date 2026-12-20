"use client";

import { MATERIALS, pillToShape } from "@/lib/catalog";
import { sendQuotePrefill } from "@/lib/quote-bus";

export function Catalog() {
  return (
    <section className="section band-stone" id="materials">
      <div className="wrap">
        <h2>Plastics we supply</h2>
        <p className="section-lead">
          Choose a material to see the available shapes and colours. Don&apos;t
          see what you need? Send us a request.
        </p>
        <div className="material-grid">
          {MATERIALS.map((item) => (
            <article className="material-card" key={item.id}>
              <img src={item.image} alt={`${item.name} stock`} />
              <div className="material-body">
                <h3>{item.name}</h3>
                <p className="colour-badge">{item.colour}</p>
                <p>{item.blurb}</p>
                <div className="pill-row">
                  {item.pills.map((pill) => (
                    <button
                      key={pill}
                      type="button"
                      onClick={() =>
                        sendQuotePrefill({
                          material: item.quoteValue,
                          shape: pillToShape(pill),
                        })
                      }
                    >
                      {pill}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="section-actions">
          <a className="btn btn-green" href="#quote">
            Ask about a material
          </a>
        </div>
      </div>
    </section>
  );
}
