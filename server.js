import { createServer } from 'node:http'
import sirv from 'sirv'
import consultations from './api/consultations.js'

const files = sirv('dist', { etag: true })
const port = Number(process.env.PORT || 3000)

createServer((req, res) => {
  if (req.url.split('?')[0] === '/api/consultations') return consultations(req, res)
  files(req, res)
}).listen(port, () => console.log(`MedBiz Pluse ready on port ${port}`))
