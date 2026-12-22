import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'generate-seo-route-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const baseHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseHtmlPath)) return;
          const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

          const subPages = [
            {
              slug: 'collections',
              label: 'Collections',
              title: 'Collections Lunettes — Opticien Visagiste Cameroun | Cristalys',
              description:
                'Collections hommes, femmes et enfants chez votre opticien visagiste au Cameroun. Maison optique et cabinet optique à Douala et Yaoundé.',
            },
            {
              slug: 'catalogue',
              label: 'Catalogue',
              title: 'Catalogue Lunettes — Maison Optique Cameroun | Cristalys',
              description:
                'Explorez tout le catalogue de montures de notre maison optique à Douala et Yaoundé. Votre opticien visagiste et cabinet optique au Cameroun depuis 2003.',
            },
            {
              slug: 'services',
              label: 'Services',
              title: 'Services &amp; Examen — Cabinet Optique Cameroun | Cristalys',
              description:
                'Examen de vue, atelier de montage et lentilles : votre cabinet optique et opticien visagiste au Cameroun, à Douala et à Yaoundé depuis 2003.',
            },
            {
              slug: 'assurances',
              label: 'Assurances',
              title: 'Assurances Optiques — Douala &amp; Yaoundé | Cristalys Optic',
              description:
                'Prise en charge assurances et mutuelles chez votre opticien visagiste au Cameroun. Devis normalisés dans notre maison et cabinet optique à Douala et Yaoundé.',
            },
            {
              slug: 'agences',
              label: 'Agences',
              title: 'Agences Optiques Douala &amp; Yaoundé | Cristalys Optic',
              description:
                'Nos 4 agences optiques : opticien visagiste, maison optique et cabinet optique à Douala (Bonapriso, Bonamoussadi, Bonanjo) et Yaoundé (Bastos).',
            },
          ];

          for (const page of subPages) {
            const pageUrl = `https://cristalysoptic.com/${page.slug}`;
            let html = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
                `<meta name="description" content="${page.description}" />`
              )
              .replace(
                /<link rel="canonical" href="[^"]*" \/>/,
                `<link rel="canonical" href="${pageUrl}" />`
              )
              .replace(
                /<link rel="alternate" hreflang="fr-CM" href="[^"]*" \/>/,
                `<link rel="alternate" hreflang="fr-CM" href="${pageUrl}" />`
              )
              .replace(
                /<link rel="alternate" hreflang="en-CM" href="[^"]*" \/>/,
                `<link rel="alternate" hreflang="en-CM" href="${pageUrl}" />`
              )
              .replace(
                /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
                `<link rel="alternate" hreflang="x-default" href="${pageUrl}" />`
              )
              .replace(
                /<meta property="og:url" content="[^"]*" \/>/,
                `<meta property="og:url" content="${pageUrl}" />`
              )
              .replace(
                /<meta property="og:title" content="[^"]*" \/>/,
                `<meta property="og:title" content="${page.title}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:description" content="${page.description}" />`
              )
              .replace(
                /<meta name="twitter:title" content="[^"]*" \/>/,
                `<meta name="twitter:title" content="${page.title}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:description" content="${page.description}" />`
              );

            const breadcrumbScript = `\n    <script type="application/ld+json">${JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Accueil',
                  item: 'https://cristalysoptic.com/',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: page.label,
                  item: pageUrl,
                },
              ],
            })}</script>\n  </head>`;
            html = html.replace('</head>', breadcrumbScript);

            const outDir = path.join(distDir, page.slug);
            fs.mkdirSync(outDir, {recursive: true});
            fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
