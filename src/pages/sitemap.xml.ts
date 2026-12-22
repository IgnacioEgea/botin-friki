import type { APIRoute } from 'astro';

// Mapa del sitio generado a partir de las páginas que existen: al crear una página nueva, entra sola.
const paginas = import.meta.glob('./es/**/index.astro');
const EXCLUIDAS = ['/es/buscar/'];

export const GET: APIRoute = ({ site }) => {
  const hoy = new Date().toISOString().slice(0, 10);
  const rutas = Object.keys(paginas)
    .map((archivo) => archivo.replace(/^\./, '').replace(/index\.astro$/, ''))
    .filter((ruta) => !EXCLUIDAS.includes(ruta))
    .sort();

  const urls = rutas
    .map((ruta) => `  <url><loc>${new URL(ruta, site)}</loc><lastmod>${hoy}</lastmod></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
