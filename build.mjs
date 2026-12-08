// Gerador do site natalia.adv.br
// Uso: node build.mjs            -> gera dist/ (produção, URLs amigáveis)
//      PREVIEW=1 node build.mjs  -> gera dist/ com links para index.html (visualização local)
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { SITE, CATS, NAV } from './src/data/site.mjs';
import * as P from './src/data/paginas.mjs';

const PREVIEW = process.env.PREVIEW === '1';
const OUT = 'dist';
const ROOT = process.cwd();

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const d of ['css', 'js', 'img', 'fonts']) fs.cpSync(path.join('src', d), path.join(OUT, d), { recursive: true });
if (fs.existsSync('uploads')) fs.cpSync('uploads', path.join(OUT, 'uploads'), { recursive: true });
if (!PREVIEW && fs.existsSync('admin')) fs.cpSync('admin', path.join(OUT, 'admin'), { recursive: true });
if (!PREVIEW) fs.writeFileSync(path.join(OUT, 'CNAME'), SITE.domain + '\n');

// ---------- utilidades ----------
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = (d) => {
  const dt = new Date(d + 'T12:00:00');
  return dt.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
};
const isoDate = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10));

// Gera link relativo a partir da profundidade da página
const linker = (depth) => (p = '') => {
  const prefix = depth ? '../'.repeat(depth) : './';
  if (p.startsWith('http') || p.startsWith('#') || p.startsWith('mailto:') || p.startsWith('tel:')) return p;
  if (p === '' ) return prefix + (PREVIEW ? 'index.html' : '');
  if (p.endsWith('/')) return prefix + p + (PREVIEW ? 'index.html' : '');
  return prefix + p;
};

// ---------- artigos ----------
const ART_DIR = 'content/artigos';
const posts = fs.existsSync(ART_DIR)
  ? fs.readdirSync(ART_DIR).filter((f) => f.endsWith('.md')).map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(ART_DIR, f), 'utf8'));
      const slug = f.replace(/\.md$/, '');
      return { slug, ...data, data: isoDate(data.data), html: marked.parse(content), md: content };
    }).filter((p) => !p.rascunho).sort((a, b) => (a.data < b.data ? 1 : -1))
  : [];

// Capa gerada para cada categoria (sem bancos de imagem)
const coverSVG = (cat, seed = 0) => {
  const c = CATS[cat] || CATS.legislacao;
  const icons = {
    familia: '<path d="M300 205c0-30 25-52 55-52s55 22 55 52M245 225c0-24 20-42 44-42M466 225c0-24-20-42-44-42"/><path d="M220 290h270"/><circle cx="355" cy="120" r="26"/><circle cx="270" cy="150" r="18"/><circle cx="440" cy="150" r="18"/>',
    imoveis: '<path d="M230 290V180l125-70 125 70v110"/><path d="M190 290h330"/><path d="M320 290v-70h70v70"/>',
    agrario: '<path d="M200 260 L300 170 L380 230 L460 150 L520 210"/><path d="M190 290h340"/><path d="M230 290v-30M290 290v-48M350 290v-36M410 290v-56M470 290v-40"/>',
    ambiental: '<path d="M355 290V170"/><path d="M355 205c-40-6-62-34-62-74 40 4 62 32 62 74z"/><path d="M355 230c40-6 62-34 62-74-40 4-62 32-62 74z"/><path d="M230 290h250"/>',
    legislacao: '<rect x="270" y="110" width="170" height="190" rx="2"/><path d="M300 155h110M300 185h110M300 215h80M300 245h95"/>'
  };
  const lines = Array.from({ length: 9 }, (_, i) => `<path d="M${-40 + i * 95 + (seed % 3) * 12} 400 L${160 + i * 95} 0" stroke="#fff" stroke-opacity=".05"/>`).join('');
  return `<svg viewBox="0 0 710 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(c.nome)}" preserveAspectRatio="xMidYMid slice"><rect width="710" height="400" fill="#192C43"/>${lines}<g fill="none" stroke="#B6A17D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(0,10)">${icons[cat] || icons.legislacao}</g><text x="355" y="360" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="15" fill="#C9D1DC" letter-spacing="3">${esc(c.curto.toUpperCase())}</text></svg>`;
};
const coverOf = (p, L) => (p.capa ? `<img src="${L(p.capa.replace(/^\//, ''))}" alt="" loading="lazy">` : coverSVG(p.categoria, p.slug.length));

// ---------- ícones ----------
export const ICON = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.91 9.91 0 0 0 12.04 2zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.24 8.24 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L3.6 6.9v.9L12 13.4l8.4-5.6v-.9L12 12.2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3.8c2.7 0 3 0 4 .06 2.7.12 4 1.4 4.1 4.1.05 1.06.06 1.38.06 4.05s0 3-.06 4.04c-.12 2.7-1.38 4-4.1 4.1-1.06.06-1.37.07-4.05.07s-3-.01-4.04-.06c-2.74-.13-4-1.42-4.12-4.1C3.8 15 3.8 14.67 3.8 12s.01-3 .06-4.05C3.98 5.24 5.26 3.96 7.98 3.84 9.03 3.8 9.34 3.8 12 3.8zM12 2c-2.72 0-3.06.01-4.12.06C4.24 2.23 2.24 4.25 2.07 7.88 2.01 8.94 2 9.28 2 12s.01 3.06.06 4.12c.17 3.63 2.18 5.65 5.82 5.82 1.06.05 1.4.06 4.12.06s3.06-.01 4.12-.06c3.62-.17 5.65-2.18 5.82-5.82.05-1.06.06-1.4.06-4.12s-.01-3.06-.06-4.12c-.17-3.62-2.19-5.65-5.82-5.82C15.06 2.01 14.72 2 12 2z"/></svg>',
  in: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4V9.5z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.93.26-1.56 1.6-1.56h1.7V4.17A22.6 22.6 0 0 0 14.3 4c-2.46 0-4.14 1.5-4.14 4.25v2.36H7.36v3.2h2.8V22h3.34z"/></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8.5 19.5a4.5 4.5 0 0 1-3.2-7.7l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a2.5 2.5 0 0 0 3.5 3.5l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a4.5 4.5 0 0 1-3.1 1.4zm8-5.4a1 1 0 0 1-.7-1.7l2.1-2.1a2.5 2.5 0 0 0-3.5-3.5l-2.1 2.1a1 1 0 1 1-1.4-1.4L13 5.4a4.5 4.5 0 0 1 6.4 6.4l-2.1 2.1a1 1 0 0 1-.8.2z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
};

const waLink = (msg = SITE.waMsg) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(msg)}`;

// ---------- layout ----------
function layout({ depth, slugPath, title, desc, body, current, ogImage, type = 'website', jsonld = [], extraHead = '' }) {
  const L = linker(depth);
  const canonical = SITE.url + slugPath;
  const fullTitle = title ? `${title} | ${SITE.marca}` : `${SITE.marca} | Advocacia em Lucas do Rio Verde/MT`;
  const og = SITE.url + (ogImage || 'img/og-natalia-silva.png');
  const nav = NAV.map((n) => `<a href="${L(n.href)}"${current === n.key ? ' aria-current="page"' : ''}>${n.label}</a>`).join('');
  const ld = [SITE.orgLD, ...jsonld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="claude:search" content="Site institucional de advocacia individual com páginas de apresentação, áreas de atuação, perguntas frequentes, contato e uma seção de artigos jurídicos. Visual sóbrio em azul-marinho, branco e dourado, com monograma e fotografia profissional. Também chamado de site de advogada, página de escritório ou blog jurídico.">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="index,follow">
<meta property="og:locale" content="pt_BR">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(SITE.marca)}">
<meta property="og:title" content="${esc(title || SITE.marca)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#192C43">
<link rel="icon" href="${L('img/mono-fav.svg')}" type="image/svg+xml">
<link rel="icon" href="${L('img/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${L('img/apple-touch-icon.png')}">
<link rel="alternate" type="application/rss+xml" title="Atualidades Jurídicas" href="${SITE.url}feed.xml">
<link rel="preload" href="${L('fonts/eb-garamond-latin-400-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${L('css/site.css')}">
${ld}
${extraHead}
</head>
<body>
<a class="skip" href="#conteudo">Ir para o conteúdo</a>
<header class="top">
 <div class="wrap">
  <a class="brand" href="${L('')}" aria-label="${esc(SITE.marca)} — página inicial">
   <img src="${L('img/mono-navy.svg')}" alt="" width="46" height="46">
   <span><b>NATALIA SILVA</b><small>ADVOCACIA &amp; CONSULTORIA JURÍDICA</small></span>
  </a>
  <button class="menu" aria-expanded="false" aria-controls="nav" aria-label="Abrir menu">${ICON.menu}</button>
  <nav class="nav" id="nav" aria-label="Navegação principal">${nav}<a class="btn primary" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa}WhatsApp</a></nav>
 </div>
</header>
<main id="conteudo">
${body(L)}
</main>
<footer class="foot">
 <div class="wrap">
  <div class="foot-grid">
   <div>
    <a class="brand" href="${L('')}"><img src="${L('img/mono-white.svg')}" alt="" width="46" height="46"><span><b>NATALIA SILVA</b><small>ADVOCACIA &amp; CONSULTORIA JURÍDICA</small></span></a>
    <p>${esc(SITE.nome)}<br>Advogada · OAB/MT ${SITE.oab}</p>
    <p>${esc(SITE.cidade)}</p>
   </div>
   <div><h4>Navegação</h4><ul>${NAV.map((n) => `<li><a href="${L(n.href)}">${n.label}</a></li>`).join('')}</ul></div>
   <div><h4>Atuação</h4><ul>
    <li><a href="${L('atuacao/')}#familia">Família, Sucessões e Patrimônio</a></li>
    <li><a href="${L('atuacao/')}#imoveis">Imóveis e Regularização</a></li>
    <li><a href="${L('atuacao/')}#contratos">Contratos e Empresarial</a></li>
    <li><a href="${L('atuacao/')}#civil">Civil e Consumidor</a></li>
   </ul></div>
   <div><h4>Contato</h4><ul>
    <li><a href="${waLink()}" target="_blank" rel="noopener">${SITE.telefone}</a></li>
    <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
    <li><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></li>
    <li><a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
   </ul></div>
  </div>
  <div class="foot-legal">
   <span>OAB/MT ${SITE.oab} · ${SITE.cidade.toUpperCase()} · ${SITE.email}</span>
   <span>Conteúdo de caráter informativo. Não substitui a análise jurídica do caso concreto.</span>
  </div>
 </div>
</footer>
<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Conversar pelo WhatsApp">${ICON.wa}</a>
<script src="${L('js/site.js')}" defer></script>
</body>
</html>`;
}

// ---------- escrita ----------
const pages = [];
function write(slugPath, html, opts = {}) {
  const file = path.join(OUT, slugPath, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  pages.push({ loc: SITE.url + slugPath, lastmod: opts.lastmod || new Date().toISOString().slice(0, 10), pri: opts.pri || '0.7' });
}
const ctx = { SITE, CATS, ICON, esc, waLink, fmtDate, coverOf, posts };

// Páginas institucionais
for (const pg of P.PAGES) {
  const depth = pg.path ? pg.path.split('/').filter(Boolean).length : 0;
  write(pg.path, layout({ depth, slugPath: pg.path, title: pg.title, desc: pg.desc, current: pg.key, jsonld: pg.jsonld ? pg.jsonld(ctx) : [], body: (L) => pg.body(L, ctx) }), { pri: pg.path ? '0.8' : '1.0' });
}

// Artigos
for (const p of posts) {
  const slugPath = `atualidades/${p.slug}/`;
  const url = SITE.url + slugPath;
  const related = posts.filter((o) => o.slug !== p.slug).sort((a, b) => (b.categoria === p.categoria) - (a.categoria === p.categoria)).slice(0, 3);
  const ld = {
    '@context': 'https://schema.org', '@type': 'Article', headline: p.titulo, description: p.resumo,
    datePublished: p.data, dateModified: p.atualizado ? isoDate(p.atualizado) : p.data, inLanguage: 'pt-BR',
    author: { '@type': 'Person', name: SITE.nome, jobTitle: 'Advogada', url: SITE.url },
    publisher: { '@type': 'Organization', name: SITE.marca, logo: { '@type': 'ImageObject', url: SITE.url + 'img/mono-512.png' } },
    mainEntityOfPage: url, image: SITE.url + (p.capa ? p.capa.replace(/^\//, '') : 'img/og-natalia-silva.png')
  };
  const crumbsLD = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Início', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Atualidades Jurídicas', item: SITE.url + 'atualidades/' },
    { '@type': 'ListItem', position: 3, name: p.titulo, item: url }] };
  const shareTxt = encodeURIComponent(`${p.titulo} — ${url}`);
  write(slugPath, layout({
    depth: 2, slugPath, title: p.titulo, desc: p.resumo, current: 'atualidades', type: 'article',
    ogImage: p.capa ? p.capa.replace(/^\//, '') : null, jsonld: [ld, crumbsLD],
    extraHead: `<meta property="article:published_time" content="${p.data}">`,
    body: (L) => `
<header class="art-head"><div class="wrap">
 <nav class="crumbs" aria-label="Trilha"><a href="${L('')}">Início</a><span>/</span><a href="${L('atualidades/')}">Atualidades Jurídicas</a></nav>
 <div class="meta"><span class="cat">${esc(CATS[p.categoria]?.nome || '')}</span><span>·</span><time datetime="${p.data}">${fmtDate(p.data)}</time></div>
 <h1>${esc(p.titulo)}</h1>
 <p class="lead">${esc(p.resumo)}</p>
</div></header>
<div class="art-cover">${coverOf(p, L)}</div>
<div class="art">
 <article class="prose">
  ${p.formato ? `<p><span class="badge">${esc(p.formato)}</span></p>` : ''}
  ${p.html}
  ${(p.fontes && p.fontes.length) || (p.legislacao && p.legislacao.length) ? `<section class="refs">
   <h2>Fontes e referências</h2>
   ${p.legislacao?.length ? `<p><strong>Legislação e atos mencionados:</strong> ${p.legislacao.map(esc).join('; ')}.</p>` : ''}
   ${p.fontes?.length ? `<ul>${p.fontes.map((f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titulo)}</a></li>`).join('')}</ul>` : ''}
  </section>` : ''}
  <div class="author"><img src="${L('img/natalia-perfil-480.webp')}" alt="Natalia da Silva Cirilo Dias" width="72" height="72" loading="lazy"><div><b>${esc(SITE.nome)}</b><span>Advogada · OAB/MT ${SITE.oab} · ${esc(SITE.cidade)}</span></div></div>
  <p class="notice">Este conteúdo tem caráter exclusivamente informativo e reflete a legislação e os atos normativos vigentes na data da publicação. Não constitui orientação para casos concretos, que dependem de análise individual.</p>
 </article>
 <aside><div class="box">
  <div><h4>Categoria</h4><a href="${L('atualidades/')}#${p.categoria}">${esc(CATS[p.categoria]?.nome || '')}</a></div>
  <div><h4>Compartilhar</h4><div class="share">
   <a href="https://wa.me/?text=${shareTxt}" target="_blank" rel="noopener" aria-label="Compartilhar no WhatsApp">${ICON.wa}</a>
   <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Compartilhar no LinkedIn">${ICON.in}</a>
   <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Compartilhar no Facebook">${ICON.fb}</a>
   <button type="button" data-copy="${url}" aria-label="Copiar link">${ICON.link}</button>
   <span class="msg" aria-live="polite"></span>
  </div></div>
 </div></aside>
</div>
${related.length ? `<section class="band gray"><div class="wrap"><div class="section-head"><h2>Leia também</h2><a href="${L('atualidades/')}">Todas as publicações</a></div><div class="posts">${related.map((r) => P.card(r, L, ctx)).join('')}</div></div></section>` : ''}
`
  }), { lastmod: p.atualizado ? isoDate(p.atualizado) : p.data, pri: '0.6' });
}

// sitemap, robots e feed
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => ` <url><loc>${p.loc}</loc><lastmod>${p.lastmod}</lastmod><priority>${p.pri}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE.url}sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Atualidades Jurídicas — ${esc(SITE.marca)}</title><link>${SITE.url}atualidades/</link><description>Notícias, informações e análises jurídicas.</description><language>pt-BR</language>
${posts.map((p) => `<item><title>${esc(p.titulo)}</title><link>${SITE.url}atualidades/${p.slug}/</link><guid>${SITE.url}atualidades/${p.slug}/</guid><pubDate>${new Date(p.data + 'T12:00:00-04:00').toUTCString()}</pubDate><description>${esc(p.resumo)}</description></item>`).join('\n')}
</channel></rss>
`);
fs.writeFileSync(path.join(OUT, '404.html'), layout({ depth: 0, slugPath: '404.html', title: 'Página não encontrada', desc: 'Página não encontrada.', body: (L) => `<section class="band"><div class="wrap"><h1>Página não encontrada</h1><p class="lead">O endereço acessado não existe ou foi alterado.</p><div class="btns"><a class="btn primary" href="${L('')}">Voltar ao início</a><a class="btn ghost" href="${L('atualidades/')}">Atualidades Jurídicas</a></div></div></section>` }).replace(/href="\.\//g, 'href="/').replace(/src="\.\//g, 'src="/'));

console.log(`Site gerado em ${OUT}/ — ${pages.length} páginas, ${posts.length} artigo(s)${PREVIEW ? ' [visualização]' : ''}.`);
