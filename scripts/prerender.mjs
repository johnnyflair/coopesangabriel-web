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
const SITE = "https://coopesangabriel.com/";

const COPY = ["assets", "robots.txt", "sitemap.xml", "llms.txt",
  "contacto.html", "nosotros.html", "proteccion.html"];
const PRERENDER = ["index.html", "credicash.html"];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
for (const f of COPY) {
  const src = path.join(ROOT, f);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(DIST, f), { recursive: true });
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

  const html = "<!doctype html>\n" + d.documentElement.outerHTML;
  fs.writeFileSync(path.join(DIST, page), html);
  const text = d.body.textContent.replace(/\s+/g, " ").trim();
  console.log(`✓ ${page}: ${html.length} bytes de HTML, ${text.length} caracteres de texto`);
}
