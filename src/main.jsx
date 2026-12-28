import Catalog from "./Catalog";
import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";

import { business as b } from "./config";
import "./style.css";

const nav = {
  servicios: "Servicios",
  ambientes: "Ambientes",
  trabajos: "Trabajos",
  proceso: "Cómo trabajamos",
  contacto: "Contacto",
};
const num = (i) => String(i + 1).padStart(2, "0");
const alt = {
  tech: "Técnico frente a un calefón",
  burn: "Hornalla",
  house: "Vista en corte de una vivienda",
  cocina: "Cocina con muebles de madera",
  sala: "Living con sillón junto al ventanal",
  ducha: "Ducha y baño iluminados por el sol",
  cafe: "Interior de una cafetería",
  calefon: "Calefón de pared",
  tanque: "Termotanque en lavadero",
  estufa: "Calefactor bajo la ventana",
  horno: "Horno empotrado",
  anafe: "Anafe con pava",
  casa: "Cocina y living con vista a la cordillera",
};
const msg = "Hola, quisiera hacer una consulta sobre el servicio de gas.";
function Icon({ type = "arrow" }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "wa" ? (
        <>
          <path d="M3.7 17a9.75 9.75 0 1 1 3.7 3.6L2 22z" />
          <path
            fill="currentColor"
            stroke="none"
            d="M8.4 6.7c.5 0 .7.1.9.6l1 2.3c.2.6-.5 1.2-1 1.8q1.2 2.3 3.8 3.2l1.2-1.4q.3-.3.8-.1l2.4 1.1c.5.3.1 1.8-.4 2.3-1.1 1.2-3.1 1.4-6.5-.7C8 14.2 5 10.6 6.5 7.9q.7-1.3 1.9-1.2"
          />
        </>
      ) : type === "pin" ? (
        <>
          <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.7" />
        </>
      ) : (
        <path d="M5 19 19 5M6 5h13v13" />
      )}
    </svg>
  );
}
function Ask({
  message = msg,
  children = "Consultar por WhatsApp",
  className = "",
}) {
  const ref = useRef();
  return (
    <>
      <button
        className={"cta " + className}
        onClick={() =>
          b.whatsapp
            ? window.open(
                "https://wa.me/" +
                  b.whatsapp.replace(/\D/g, "") +
                  "?text=" +
                  encodeURIComponent(message),
                "_blank",
                "noopener,noreferrer",
              )
            : ref.current.showModal()
        }
      >
        <Icon type="wa" />
        {children}
      </button>
      <dialog ref={ref}>
        <button
          className="close"
          aria-label="Cerrar"
          onClick={() => ref.current.close()}
        >
          ×
        </button>
        <small>Vista previa de WhatsApp</small>
        <p>{message}</p>
        <div>
          Esta demo todavía no tiene un número de contacto. No se envió el
          mensaje.
        </div>
      </dialog>
    </>
  );
}
function Brand() {
  return (
    <a className="brand" href="#inicio">
      <img src="/icon.svg" width="44" height="44" alt="" />
      {b.name}
    </a>
  );
}
function Header() {
  const menu = useRef(),
    [pic, choose] = useState("burn");
  const links = Object.entries(nav).map(([id, label], i) => (
    <a
      key={id}
      href={"#" + id}
      onMouseEnter={() =>
        choose(["tech", "house", "anafe", "casa", "cocina"][i])
      }
      onFocus={() => choose(["tech", "house", "anafe", "casa", "cocina"][i])}
      onClick={() => menu.current.close()}
    >
      <span>{label}</span>
    </a>
  ));
  return (
    <header id="inicio">
      <Brand />
      <nav>{links}</nav>
      <Ask className="top">WhatsApp</Ask>
      <button
        className="hamb"
        aria-label="Abrir menú"
        onClick={() => menu.current.showModal()}
      >
        <i />
        <i />
      </button>
      <dialog className="menu" ref={menu}>
        <button
          className="close"
          aria-label="Cerrar menú"
          onClick={() => menu.current.close()}
        >
          ×
        </button>
        <nav>{links}</nav>
        <Photo id={pic} />
      </dialog>
    </header>
  );
}

// Independent luminous wisps above each port, updated only while visible.
function Flame({ power }) {
  const canvas = useRef(),
    intensity = useRef(power);
  useEffect(() => {
    intensity.current = power;
  }, [power]);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const ports = [
      52, 64, 79, 96, 118, 144, 174, 207, 241, 280, 318, 360, 399, 437, 474,
      506, 534, 555, 573,
    ];
    let raf,
      last = 0,
      visible = false;
    function render(time) {
      raf = requestAnimationFrame(render);
      if (time - last < 33) return;
      last = time;
      const t = time / 1000;
      ctx.clearRect(0, 0, 630, 263);
      ctx.globalCompositeOperation = "lighter";
      ports.forEach((x, i) => {
        const phase = i * 4.35,
          y = 162 - 10 * ((x - 318) / 265) ** 4;
        const h =
          (42 + intensity.current * 0.74) *
          (0.95 +
            0.085 * Math.sin(t * 6 + phase) +
            0.04 * Math.cos(t * 13 + i));
        const tip = x + Math.cos(t * 4 + phase) * 6,
          bend = Math.sin(t * 5 + i) * 7;
        const grad = ctx.createLinearGradient(x, y, x, y - h);
        grad.addColorStop(0, "rgba(64,221,255,.6)");
        grad.addColorStop(0.38, "rgba(12,116,255,.28)");
        grad.addColorStop(1, "rgba(0,40,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x - 3, y);
        ctx.bezierCurveTo(
          x - 14,
          y - h * 0.45,
          tip + bend - 7,
          y - h * 0.66,
          tip,
          y - h,
        );
        ctx.bezierCurveTo(
          tip + bend,
          y - h * 0.55,
          x + 17,
          y - h * 0.46,
          x + 2,
          y,
        );
        ctx.fill();
      });
    }
    function run() {
      cancelAnimationFrame(raf);
      if (visible && !reduce.matches && !document.hidden)
        raf = requestAnimationFrame(render);
      else ctx.clearRect(0, 0, 630, 263);
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    observer.observe(el);
    reduce.addEventListener("change", run);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      reduce.removeEventListener("change", run);
      document.removeEventListener("visibilitychange", run);
    };
  }, []);
  return <canvas ref={canvas} width="1260" height="526" aria-hidden="true" />;
}
function Hero() {
  const [power, set] = useState(62);
  const adjust = (d) => set((v) => Math.max(0, Math.min(100, v + d)));
  return (
    <section className="hero" style={{ "--power": power / 100 }}>
      <div className="intro">
        <h1>
          Gasista en{" "}
          <span>
            {b.city}
            <b>.</b>
          </span>
        </h1>
        <p>
          Instalaciones, revisiones y reparaciones de gas
          <br className="mobile" /> para hogares y comercios.
        </p>
      </div>
      <div
        className="burner"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--spot",
            ((e.clientX - box.left) * 100) / box.width + "%",
          );
        }}
      >
        <img
          fetchPriority="high"
          alt="Llama azul de una hornalla de gas"
          src="/burn.webp"
        />
        <Flame power={power} />
      </div>
      <div className="base">
        <span>
          <Icon type="pin" />
          {b.zone}
        </span>
        <div className="control">
          <div className="dial">
            <button
              aria-label="Bajar intensidad visual"
              onClick={() => adjust(-10)}
            >
              −
            </button>
            <div className="gauge">
              <div className="scale" />
              <input
                value={power}
                onChange={(e) => set(+e.target.value)}
                aria-label="Intensidad visual de la llama"
                type="range"
              />
            </div>
            <button
              aria-label="Subir intensidad visual"
              onClick={() => adjust(10)}
            >
              +
            </button>
          </div>
          <label>Deslizá para cambiar la llama</label>
        </div>
        <a href="#servicios">
          Explorar servicios <span>↓</span>
        </a>
      </div>
    </section>
  );
}

const rooms = [
  [
    "Cocina",
    "cocina",
    "Una cocina lista para el día a día.",
    "Consultá por la conexión de una cocina nueva o la revisión de tus artefactos.",
  ],
  [
    "Baño",
    "ducha",
    "Agua caliente cuando la necesitás.",
    "Si cambió la temperatura de la ducha, consultá por tu calefón o termotanque.",
  ],
  [
    "Living",
    "sala",
    "Calefacción para los días fríos.",
    "Coordiná la revisión de tu calefactor o consultá por la instalación de uno nuevo.",
  ],
  [
    "Comercio",
    "cafe",
    "Tu local, listo para abrir.",
    "Consultá por la instalación de gas para tu negocio.",
  ],
];
function Photo({ id, tag }) {
  return (
    <div className="photo">
      <img key={id} src={"/" + id + ".webp"} alt={alt[id]} loading="lazy" />
      {tag && <span>{tag}</span>}
    </div>
  );
}
function Rooms() {
  const [i, set] = useState(0),
    [name, id, title, desc] = rooms[i];
  return (
    <section id="ambientes" className="wrap">
      <small>Ambientes</small>
      <h2>El gas en tu casa.</h2>
      <div className="plan">
        <div className="model">
          <img
            src="/house.webp"
            loading="lazy"
            alt="Maqueta de una vivienda con cocina, baño y living"
          />
          {rooms.slice(0, 3).map(([label], j) => (
            <button
              key={label}
              aria-label={"Ver " + label}
              aria-pressed={i === j}
              onClick={() => set(j)}
              style={{
                left: [22, 49, 77][j] + "%",
                top: [51, 31, 55][j] + "%",
              }}
            >
              <span>{num(j)}</span>
            </button>
          ))}
        </div>
        <div>
          <div className="tabs">
            {rooms.slice(0, 3).map(([label], j) => (
              <button key={label} aria-pressed={i === j} onClick={() => set(j)}>
                {label}
              </button>
            ))}
          </div>
          <div aria-live="polite" key={id} className="copy">
            <h2>{title}</h2>
            <p>{desc}</p>
          </div>
          <Ask
            message={
              "Hola, quisiera consultar por " +
              [
                "los artefactos de mi cocina",
                "el agua caliente del baño",
                "la calefacción del living",
              ][i] +
              "."
            }
          />
        </div>
      </div>
    </section>
  );
}

function PilotLight() {
  return (
    <span className="pilot" aria-hidden="true">
      {Array.from({ length: 17 }, (_, n) => (
        <i key={n} style={{
          "--height": (1 - Math.abs(n - 8) / 11) * (0.84 + 0.16 * Math.cos(n * 4)),
          animationDelay: -(n * 73) + "ms",
          animationDuration: 260 + (n * 43) % 150 + "ms",
        }} />
      ))}
    </span>
  );
}

function Index() {
  const section = useRef(null);
  useEffect(() => {
    const images = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      for (const [enabled, , id] of b.services) {
        if (!enabled) continue;
        const img = new Image();
        images.push(img);
        img.src = "/" + id + ".webp";
        img.decode().catch(() => {});
      }
    }, {rootMargin: "500px"});
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  const pinned = useRef(false);
  const [index, select] = useState(0);
  const rows = b.services.filter((r) => r[0]).map((r) => r.slice(1));
  const item = rows[index];
  const detail = item && (
    <div className="detail" aria-live="polite">
        <div className="photo service-photo">
          <img loading="lazy" src={"/" + item[1] + ".webp"} alt={alt[item[1]]} />
        </div>
      <p>{item[2]}</p>
      <Ask
        message={
          "Hola, quisiera consultar por " +
          item[0].toLowerCase() +
          ". ¿Podemos coordinar una evaluación?"
        }
      >
        Consultar por WhatsApp
      </Ask>
    </div>
  );
  return (
    <section className="wrap index services" id="servicios" ref={section}>
      <small>Servicios de gas</small>
      <h2>¿Qué necesitás?</h2>
      <div className="split">
        <div onPointerLeave={() => { pinned.current = false; }}>
          {rows.map(([name], i) => (
            <React.Fragment key={name}>
              <button
                className="row"
                aria-pressed={i === index}
                onPointerMove={(e) => {
                  if (e.pointerType !== "mouse") return;
                  const box = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--x", (e.clientX - box.left) + "px");
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible") && window.innerWidth > 940) select(i);
                }}
                onPointerEnter={(e) => {
                  if (
                    !pinned.current &&
                    e.pointerType === "mouse" &&
                    window.innerWidth > 940
                  )
                    select(i);
                }}
                onClick={() => {
                  pinned.current = true;
                  select(i);
                }}
              >
                <span>{num(i)}</span>
                {name}
                <Icon />
                <PilotLight />
              </button>
              {i === index && <div className="inline">{detail}</div>}
            </React.Fragment>
          ))}
          {!rows.length && <p>No hay opciones en esta categoría.</p>}
        </div>
        <div className="desktop">{detail}</div>
      </div>
    </section>
  );
}

const signals = [
  [
    "Un artefacto funciona distinto",
    "Contanos qué cambio notaste y desde cuándo.",
  ],
  [
    "Cambió la calefacción o el agua caliente",
    "Indicá qué ambiente o equipo está afectado.",
  ],
  [
    "Tenés dudas sobre la instalación",
    "Podés pedir una evaluación general de su estado.",
  ],
  ["Estás remodelando", "Contanos qué ambientes vas a renovar."],
  [
    "Querés reemplazar un artefacto",
    "Mencioná qué equipo tenés y cuál querés instalar.",
  ],
  ["Se acerca el invierno", "Podés coordinar una revisión de la calefacción."],
];
function Signals() {
  return (
    <section className="wrap split signals">
      <Photo id="tech" />
      <div>
        <h2>Cuándo consultar</h2>
        {signals.map(([s, d]) => (
          <details key={s}>
            <summary>{s}</summary>
            <p>{d}</p>
            <Ask
              message={
                "Hola, quisiera consultar por lo siguiente. “" +
                s +
                "”. ¿Podemos hablar?"
              }
            >
              Consultar
            </Ask>
          </details>
        ))}
        <aside>
          Si percibís olor a gas, alejate del lugar y desde un sitio seguro
          llamá a emergencias o a la distribuidora.
        </aside>
      </div>
    </section>
  );
}
function Process() {
  const ref = useRef();
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle("seen", e.isIntersecting),
        ),
      { rootMargin: "0px 0px -18%" },
    );
    ref.current.querySelectorAll("li").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return (
    <section id="proceso" className="wrap">
      <h2>Cómo trabajamos</h2>
      <ol ref={ref}>
        {[
          "Nos contás qué necesitás.",
          "Coordinamos una evaluación.",
          "Revisamos el caso y te explicamos las opciones.",
          "Avanzamos con el trabajo acordado.",
        ].map((s, i) => (
          <li key={s}>
            <small>{num(i)}</small>
            {s}
            <Photo id={rooms[i][1]} />
          </li>
        ))}
      </ol>
    </section>
  );
}
function Tour() {
  const [i, set] = useState(0);
  const section = useRef();
  useEffect(() => {
    const el = section.current;
    function sync() {
      const span = el.offsetHeight - el.firstElementChild.offsetHeight;
      if (span > 0)
        el.style.setProperty(
          "--progress",
          Math.min(1, Math.max(0, -el.getBoundingClientRect().top / span)),
        );
      if (span > 0 && window.innerWidth > 940)
        set(
          Math.max(
            0,
            Math.min(
              3,
              Math.round((-el.getBoundingClientRect().top * 3) / span),
            ),
          ),
        );
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  function go(next) {
    const el = section.current;
    window.scrollTo(
      0,
      window.scrollY +
        el.getBoundingClientRect().top +
        (next * (el.offsetHeight - el.firstElementChild.offsetHeight)) / 3,
    );
    set(next);
  }
  return (
    <section
      className="tour"
      ref={section}
      aria-label="El confort en cada espacio"
    >
      <div className="stage">
        {rooms.map(([name, id, title], j) => (
          <article key={name} className={j === i ? "current" : ""}>
            <Photo id={id} />
            <div>
              <small>
                {num(j)} / 04 · {name}
              </small>
              <h2>{title}</h2>
              <span>Imagen ilustrativa</span>
            </div>
          </article>
        ))}
        <div className="arrows">
          <button
            aria-label="Ambiente anterior"
            onClick={() => go((i + 3) % 4)}
          >
            ←
          </button>
          <button
            aria-label="Ambiente siguiente"
            onClick={() => go((i + 1) % 4)}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
const reasons = [
  "Necesito una instalación",
  "Tengo un artefacto que revisar",
  "Busco reparar algo",
  "Quiero consultar por calefacción",
  "Es para un comercio",
  "No sé qué servicio necesito",
];
function Contact() {
  const [reason, pick] = useState(""),
    [zone, locate] = useState(""),
    [details, describe] = useState("");
  const message =
    "Hola, quisiera hacer una consulta" +
    (zone.trim() ? " en " + zone.trim() : "") +
    ". " +
    (reason ? reason + ". " : "") +
    (details.trim() ? details.trim() + " " : "") +
    "¿Podemos coordinar una evaluación?";
  return (
    <section id="contacto" className="wrap split">
      <div>
        <small>Contacto · {b.zone}</small>
        <h2>Contame qué necesitás resolver.</h2>
        <img className="echo" src="/burn.webp" alt="" loading="lazy" />
        <Ask className="direct">Escribir sin completar</Ask>
      </div>
      <form onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>¿En qué te podemos ayudar?</legend>
          <div className="tabs">
            {reasons.map((r) => (
              <button
                type="button"
                key={r}
                aria-pressed={reason === r}
                onClick={() => pick(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </fieldset>
        <label>
          Zona o localidad
          <input
            value={zone}
            onChange={(e) => locate(e.target.value)}
            maxLength={70}
          />
        </label>
        <label>
          Detalle de la consulta (opcional)
          <textarea
            value={details}
            onChange={(e) => describe(e.target.value)}
            maxLength={450}
          />
        </label>
        <p aria-live="polite">{message}</p>
        <Ask message={message}>Preparar WhatsApp</Ask>
      </form>
    </section>
  );
}
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Index /> <Rooms /> <Catalog Ask={Ask} /> <Signals /> <Process />
        <Tour />
        <Contact />
      </main>
      <footer>
        <Brand />
        {[b.professional, b.registration, b.hours].filter(Boolean).join(" · ")}
        {Object.entries(b.social).map(([name, url]) => (
          <a key={name} href={url}>
            {name}
          </a>
        ))}
        <a href="https://maticode.com/">Diseño web por Maticode ↗</a>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
