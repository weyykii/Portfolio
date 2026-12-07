import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import fr from './src/content/fr'

export default defineConfig(({ mode }) => {
  const siteUrl = mode === 'production' ? process.env.SITE_URL : undefined
  const socialImage = siteUrl ? new URL('social.jpg', siteUrl).href : './social.jpg'
  return {
    plugins: [react(), tailwind(), {
      name: 'portfolio-metadata',
      transformIndexHtml: () => [
        { tag: 'title', children: fr.meta, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'description', content: fr.description }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'fr_FR' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:title', content: fr.meta }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:description', content: fr.description }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: socialImage }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: fr.socialAlt }, injectTo: 'head' },
        ...(siteUrl ? [
          { tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' as const },
          { tag: 'meta', attrs: { property: 'og:url', content: siteUrl }, injectTo: 'head' as const },
        ] : []),
      ],
    }],
  }
})
