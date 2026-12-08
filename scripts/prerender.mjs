/*
 * Prerender del sitio para buscadores y asistentes de IA.
 *
 * Muchos bots de IA (ChatGPT, Perplexity, Claude) no ejecutan JavaScript.
 * Este script corre config.js y site.js una vez, al construir, y guarda en
 * dist/ el HTML ya armado: menú, requisitos, planes, preguntas frecuentes,
 * contacto y pie de página quedan escritos en la página.
 * En el navegador, site.js vuelve a correr igual y activa la interactividad.
 *
 * Uso: npm run build  (Railway lo corre solo antes de npm start)
 */
import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DIST = path.join(ROOT, "dist");
const SITE = "https://www.coopesangabriel.com/";

const COPY = ["assets", "robots.txt", "sitemap.xml", "llms.txt", "serve.json",
  "contacto.html", "proteccion.html"];
const PRERENDER = ["index.html", "credicash.html", "nosotros.html", "requisitos.html", "rebajo-de-planilla.html"];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
for (const f of COPY) {
  const src = path.join(ROOT, f);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(DIST, f), { recursive: true });
}

/* Fotos de Nosotros: si no están en el repo, se traen del sitio actual al construir.
   PENDIENTE: guardar los originales en assets/nosotros/ para no depender del sitio viejo. */
const OLD = "https://coopesangabriel.com/wp-content/uploads/";
const NOSOTROS = {
  "consejo-de-administracion.jpg": "2026/06/Consejo-de-administracion-.jpg",
  "comite-de-vigilancia.jpg": "2026/06/Comite-de-vigilancia.jpg",
  "comite-de-educacion.jpg": "2026/06/Comite-de-educacion.jpg",
  "fecoser.png": "2020/12/fecoser-150x121.png"
};
fs.mkdirSync(path.join(DIST, "assets/nosotros"), { recursive: true });
for (const [name, src] of Object.entries(NOSOTROS)) {
  const out = path.join(DIST, "assets/nosotros", name);
  if (fs.existsSync(out)) continue;
  if (fs.existsSync(path.join(ROOT, "assets/nosotros", name))) continue;   // ya está en el repo
  /* 1) WordPress viejo  2) copia ya publicada en Railway (sirve cuando el dominio ya apunta al sitio nuevo) */
  const fuentes = [OLD + src, "https://web-production-7c924ec9.up.railway.app/assets/nosotros/" + name];
  for (const url of fuentes) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!r.ok || !/image/.test(r.headers.get("content-type") || "")) throw new Error(r.status);
      fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
      console.log("✓ foto", name, "desde", new URL(url).host);
      break;
    } catch (e) { console.warn("✗ no se pudo traer", name, "de", new URL(url).host, e.message); }
  }
}

/* Fotos de CrédiTienda: se traen de la tienda al construir */
const TIENDA = "https://tienditacsg.com/wp-content/uploads/";
const CREDITIENDA = {
  "redmi-note-17.jpg": "2026/10/Ilustracion1-119-1.jpg",
  "hp-15.jpg": "2026/11/LP_1-LP2632-800x800.jpg",
  "xiaomi-tv-43.jpg": "2026/10/TV_2-TEL0129-800x800.jpg",
  "switch-2.jpg": "2026/10/44508.jpg"
};
fs.mkdirSync(path.join(DIST, "assets/creditienda"), { recursive: true });
for (const [name, src] of Object.entries(CREDITIENDA)) {
  const out = path.join(DIST, "assets/creditienda", name);
  if (fs.existsSync(out)) continue;
  try {
    const r = await fetch(TIENDA + src, { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(r.status);
    fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
    console.log("✓ foto", name);
  } catch (e) { console.warn("✗ no se pudo traer", name, e.message); }
}

const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");

for (const page of PRERENDER) {
  const dom = new JSDOM(read(page), { url: SITE + (page === "index.html" ? "" : page.replace(/\.html$/, "")), runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  // APIs que jsdom no trae
  w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
  w.IntersectionObserver = w.IntersectionObserver || class { observe() {} unobserve() {} disconnect() {} };
  w.ResizeObserver = w.ResizeObserver || class { observe() {} unobserve() {} disconnect() {} };
  w.scrollTo = () => {};

  // Solo config.js y site.js: asistente.js crea el botón flotante y se queda para el navegador
  w.eval(read("assets/config.js"));
  w.eval(read("assets/site.js"));

  const d = w.document;
  // Limpieza: nada que dependa de la visita (origen del tráfico, medición)
  d.querySelectorAll('script[src*="googletagmanager"], script[src*="connect.facebook"], script[src*="tiktok"]').forEach(s => s.remove());
  d.documentElement.setAttribute("data-prerendered", "true");

  const V = process.env.RAILWAY_GIT_COMMIT_SHA ? process.env.RAILWAY_GIT_COMMIT_SHA.slice(0, 7) : Date.now().toString(36);
  const html = ("<!doctype html>\n" + d.documentElement.outerHTML)
    .replace(/((?:src|href)="\/?assets\/[\w.-]+\.(?:js|css))"/g, `$1?v=${V}"`);
  fs.writeFileSync(path.join(DIST, page), html);
  const text = d.body.textContent.replace(/\s+/g, " ").trim();
  console.log(`✓ ${page}: ${html.length} bytes de HTML, ${text.length} caracteres de texto`);
}
