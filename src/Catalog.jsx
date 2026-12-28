import React, { useRef, useState, useEffect } from "react";
import { business } from "./config";
import "./catalog.css";

const groups = ["Todos", "Artefactos", "Instalaciones", "Comercios"];
const shapes = {
  calefon:
    "M13 8h38v48H13z M26 8V3h12v5 M19 17h26m-26 5h26m-26 5h26 M20 56v5m12-5v5m12-5v5 M28 43a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M44 43a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  tanque:
    "M16 12Q32 3 48 12v42q-16 7-32 0z M16 42h32M26 8V3h12v5M21 56v5m22-5v5M37 23a5 5 0 1 1-10 0 5 5 0 1 1 10 0M28 50h8",
  estufa:
    "M4 16h56v34H4z M11 23h42M11 29h42M11 35h42M11 43h4m5 0h4M14 50v5m36-5v5",
  cocina:
    "M10 14h44v43H10z M10 26h44 M17 33h30v17H17z M17 20h2m6 0h2m10 0h2m6 0h2 M14 9h12m12 0h12M20 9v5m24-5v5",
  horno: "M7 10h50v44H7zM7 23h50M15 30h34v17H15zM15 17h3m28 0h3m-21 0h8",
  anafe:
    "M5 11h54v42H5z M26 32a8 8 0 1 1-16 0 8 8 0 1 1 16 0M54 32a10 10 0 1 1-20 0 10 10 0 1 1 20 0M18 20v7m0 10v7M44 18v7m0 14v7",
  casa: "M4 30 32 6l28 24M11 25v32h42V25M25 57V37h14v20",
  revision:
    "M42 25a18 18 0 1 1-36 0 18 18 0 1 1 36 0M37 38l19 19M16 25l6 6 11-12",
  reparacion:
    "M56 19 45 30 34 19 45 8Q24 5 26 27L7 46Q0 60 17 57l20-20Q59 39 56 19Z",
  cafe: "M10 27v29h44V27M6 20l6-12h40l6 12q0 14-13 6-6 9-13 0-6 9-13 0-13 8-13-6zM19 56V37h12v19M39 37h9v9h-9z",
};
const jobs = business.jobs
  .map(([name, image, text, service, category, glyph]) => ({
    name,
    image,
    text,
    service,
    category,
    glyph,
  }))
  .filter((j) => business.services[j.service]?.[0]);
const pad = (n) => String(n).padStart(2, "0");
function Arrow({ back }) {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      style={{ transform: back ? "rotate(180deg)" : undefined }}
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
export default function Catalog({ Ask }) {
  const [group, filter] = useState(0),
    [index, set] = useState(0);
  const rail = useRef(),
    start = useRef(),
    dialog = useRef();
  const rows = jobs.filter((j) => !group || j.category === group);
  const job = rows[index],
    count = rows.length;
  function move(delta) {
    set((i) => (i + delta + count) % count);
  }
  useEffect(() => {
    const list = rail.current,
      thumb = list?.children[index];
    if (thumb)
      list.scrollTo({
        left: thumb.offsetLeft - (list.clientWidth - thumb.clientWidth) / 2,
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
          ? "instant"
          : "smooth",
      });
  }, [group, index]);
  if (!job) return null;
  const arrows = count > 1 && (
    <div className="cat-arrows">
      <button aria-label="Trabajo anterior" onClick={() => move(-1)}>
        <Arrow back />
      </button>
      <button aria-label="Trabajo siguiente" onClick={() => move(1)}>
        <Arrow />
      </button>
    </div>
  );
  return (
    <section
      className="wrap catalog"
      id="trabajos"
      aria-label="Trabajos y artefactos"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const delta = e.key === "ArrowRight" ? 1 : -1;
          if (rail.current.contains(e.target))
            rail.current.children[(index + delta + count) % count].focus({
              preventScroll: true,
            });
          move(delta);
        }
      }}
    >
      <small>Catálogo de consultas</small>
      <div className="cat-heading">
        <h2>Trabajos y artefactos</h2>
        {arrows}
      </div>
      <div className="cat-filters">
        {groups.map((name, i) => {
          const qty = jobs.filter((j) => !i || j.category === i).length;
          return (
            qty > 0 && (
              <button
                key={name}
                aria-pressed={i === group}
                onClick={() => {
                  filter(i);
                  set(0);
                }}
              >
                {name}
                <sup>{qty}</sup>
              </button>
            )
          );
        })}
      </div>
      <div
        className="cat-stage"
        onPointerDown={(e) => {
          if (e.target.closest("button")) return;
          start.current = [e.clientX, e.clientY];
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => (start.current = null)}
        onPointerUp={(e) => {
          if (!start.current) return;
          const [x, y] = start.current;
          start.current = null;
          if (
            Math.abs(x - e.clientX) > 45 &&
            Math.abs(x - e.clientX) > Math.abs(y - e.clientY)
          )
            move(x > e.clientX ? 1 : -1);
        }}
      >
        <div className="cat-photo">
          <img
            draggable="false"
            loading="lazy"
            key={job.name}
            src={"/" + job.image + ".webp"}
            alt={job.name + " · Imagen ilustrativa"}
          />
          <button
            aria-label="Ampliar imagen"
            onClick={() => dialog.current.showModal()}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
            </svg>
          </button>
        </div>
        <div className="cat-info">
          <div className="cat-status">
            <svg
              key={job.glyph}
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.6"
              aria-hidden="true"
            >
              <path d={shapes[job.glyph]} />
            </svg>
            <span>{groups[job.category]}</span>
            <b>
              {pad(index + 1)} <i>/ {pad(count)}</i>
            </b>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div key={job.name} className="cat-text">
              <h3>{job.name}</h3>
              <p>{job.text}</p>
            </div>
          </div>
          <Ask
            message={
              "Hola, quisiera consultar por " +
              job.name.toLowerCase() +
              ". ¿Podemos coordinar una evaluación?"
            }
          />
          <div
            className="cat-progress"
            style={{ width: (100 * (index + 1)) / count + "%" }}
          />
        </div>
      </div>
      <div className="cat-rail" ref={rail}>
        {rows.map((j, i) => (
          <button
            key={j.name}
            aria-label={j.name}
            title={j.name}
            aria-pressed={index === i}
            onClick={() => set(i)}
          >
            <img loading="lazy" alt="" src={"/" + j.image + ".webp"} />
            <span>{j.name}</span>
          </button>
        ))}
      </div>
      <p className="note">
        Fotos ilustrativas. Confirmá el alcance de cada trabajo al consultar.
      </p>
      <dialog
        ref={dialog}
        aria-label="Imagen ampliada"
        className="cat-zoom"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          className="close"
          aria-label="Cerrar imagen"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        <img alt={job.name} src={"/" + job.image + ".webp"} loading="lazy" />
        <div>
          <strong>{job.name}</strong>
          {arrows}
        </div>
      </dialog>
    </section>
  );
}
