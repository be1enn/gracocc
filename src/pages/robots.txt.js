export function GET({site}) {
  if (import.meta.env.PUBLIC_GRACOCC_REVIEW === true) return new Response('User-agent: *\nDisallow: /\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const sitemap = site ? '\nSitemap: ' + new URL(base + '/sitemap-index.xml', site) + '\n' : '';
  return new Response('User-agent: *\nAllow: /\n'+sitemap, {headers:{'Content-Type':'text/plain; charset=utf-8'}});
}