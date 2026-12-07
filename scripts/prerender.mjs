import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const output = new URL('../dist/index.html', import.meta.url)
const server = await createServer({ appType: 'custom', server: { middlewareMode: true, watch: null, ws: false } })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const template = await readFile(output, 'utf8')
  const mount = '<div id="root"></div>'
  if (!template.includes(mount)) throw new Error('Missing React mount in dist/index.html')
  const markup = renderToString(createElement(App))
  await writeFile(output, template.replace(mount, () => '<div id="root">' + markup + '</div>'))
} finally {
  await server.close()
}
