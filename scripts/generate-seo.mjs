// Generates public/sitemap.xml, public/robots.txt and public/og-image.png (1200x630).
import { readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const SITE = 'https://taha-portfolio-ten.vercel.app'
const slug = (t) => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const src = readFileSync('src/data/projects.ts', 'utf8')
const titles = [...src.matchAll(/^\s{2,4}title: '([^']+)'/gm)].map((m) => m[1])
const routes = ['/', '/about', '/projects', '/skills', '/certifications', '/experience', '/contact', ...titles.map((t) => `/projects/${slug(t)}`)]
const today = new Date().toISOString().slice(0, 10)

const urls = routes.map((r) => `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`).join('\n')
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#050607"/><path stroke="#ff6500" opacity=".18" d="M0 100h1200M0 200h1200M0 300h1200M0 400h1200M0 500h1200M100 0v630M200 0v630M300 0v630M400 0v630M500 0v630M600 0v630M700 0v630M800 0v630M900 0v630M1000 0v630M1100 0v630"/><text x="90" y="290" fill="#f5f5f0" font-family="Arial, Helvetica, sans-serif" font-size="92" font-weight="700">TAHA <tspan fill="#ff6500">FATMI.</tspan></text><text x="96" y="360" fill="#b5b5b0" font-family="Arial, Helvetica, sans-serif" font-size="28" letter-spacing="8">FULL-STACK WEB DEVELOPER</text><text x="96" y="420" fill="#8a8a85" font-family="Arial, Helvetica, sans-serif" font-size="24">Websites, CRMs, booking and billing for growing businesses</text></svg>`
await sharp(Buffer.from(svg)).png().toFile('public/og-image.png')
console.log(`SEO files written: ${routes.length} sitemap URLs`)
