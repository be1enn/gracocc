import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { reviewIntegration } from './scripts/review-integration.mjs';

const review = process.env.GRACOCC_REVIEW === '1';
const publishImages = process.env.GRACOCC_PUBLIC_IMAGES !== '0';
if (review && process.env.CI === 'true') throw new Error('La revisión local contiene recursos con permisos pendientes.');

const base = process.env.SITE_BASE || '/';
const publicUrl = process.env.SITE_URL?.trim();
const site = publicUrl ? new URL(publicUrl) : undefined;
if (site && (site.protocol !== 'https:' || site.pathname !== '/' || site.search ||
  site.hash || site.username || site.password || !site.hostname.includes('.') ||
  /(^|\.)localhost$|^127\.|^0\./i.test(site.hostname))) {
  throw new Error('SITE_URL debe ser el origen HTTPS público. Configura el subdirectorio con SITE_BASE.');
}

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  site: site?.origin,
  base,
  integrations: [
    ...(site && !review ? [sitemap({
      filter: page => !/\/(?:404(?:\.html)?|buscar|search)\/?$/.test(new URL(page).pathname)
    })] : []),
    ...(review || publishImages ? [reviewIntegration(base, { review })] : [])
  ],
  vite: { define: {
    'import.meta.env.PUBLIC_GRACOCC_REVIEW': JSON.stringify(review),
    'import.meta.env.GRACOCC_SITE_IMAGES': JSON.stringify(review || publishImages),
    'import.meta.env.GRACOCC_GOOGLE_VERIFICATION': JSON.stringify(!review ? process.env.GOOGLE_SITE_VERIFICATION?.trim() || '' : '')
  }, server: { fs: { strict: true } } },
});
