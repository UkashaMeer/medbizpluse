import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pages } from '../src/routes.js'

// Give each route its own entry point on static hosts and the production Node server.
const template = await readFile('dist/index.html', 'utf8')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
for (const [path, [title, description]] of Object.entries(pages)) {
  const html = template
    .replace('</head>', path === '/' ? '<link rel="preload" href="/images/courtyard.jpg" as="image" /></head>' : '</head>')
    .replace(/<title>.*?<\/title>/, '<title>' + escape(title) + ' | MedBiz Pluse</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + escape(description) + '" />')
  await mkdir('dist' + path, { recursive: true })
  await writeFile('dist' + path + '/index.html', html)
}
