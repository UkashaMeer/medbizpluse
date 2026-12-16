import nodemailer from 'nodemailer'
import { bookingWeeks, displayDate, displayTime, schedule, topics, validScope } from '../shared/booking.js'

const MAX_BYTES = 4096
const emailAddress = /^[^\s@<>,;:"\\]+@(?:[a-z\d-]+\.)+[a-z]{2,63}$/i

async function readJSON(req) {
  // Some serverless runtimes parse JSON before invoking the handler.
  if (req.body !== undefined) return req.body
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BYTES) throw new Error('Request too large')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function validText(text, limit) {
  return typeof text === 'string' && text.trim().length > 0 && text.length <= limit && !/[\x00-\x1f\x7f]/.test(text)
}

function makeMessage(data, from) {
  const { date, time, topic, name, email, practice, phone } = data
  const when = `${displayDate(date)} at ${displayTime(time)}`
  return {
    from: { name: 'MedBiz Pluse', address: from },
    replyTo: { address: email.trim() },
    subject: `Consultation request – ${topic} – ${when} CT`,
    text: [
      'New consultation request', '',
      `Requested time: ${when} • ${schedule.zoneLabel}`,
      `Duration: ${schedule.duration} minutes`,
      `Topic: ${topic}`,
      ...(data.scope?.length ? ['Requested scope: ' + data.scope.join(', ')] : []), '',
      `Name: ${name.trim()}`,
      `Practice: ${practice.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone?.trim() || 'Not provided'}`, '',
      'Reply to the requester to confirm the appointment or suggest a different time.',
    ].join('\n'),
  }
}

export function createBookingHandler(env, createTransport = nodemailer.createTransport) {
  const attempts = new Map()
  const user = (env.GMAIL_ADDRESS || env.SMTP_USER)?.trim()
  const recipients = (env.BOOKING_TO || 'ukashacoder@gmail.com,medbizpluse@gmail.com')
    .split(',').map(address => address.trim()).filter(Boolean)
  const port = Number(env.SMTP_PORT || 465)
  const password = env.GMAIL_APP_PASSWORD || env.SMTP_APP_PASSWORD
  const configured = user && emailAddress.test(user) && recipients.length > 0 &&
    recipients.every(address => emailAddress.test(address)) && password
  const transport = configured && createTransport({
    host: env.SMTP_HOST || 'smtp.gmail.com', port, secure: port === 465, requireTLS: true,
    auth: { user, pass: password },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    disableFileAccess: true, disableUrlAccess: true,
  })

  return async function consultations(req, res) {
    const reply = (status, error) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(error ? { error } : { ok: true }))
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return reply(405, 'Only POST is supported.')
    }
    if (req.headers['sec-fetch-site'] === 'cross-site') return reply(403, 'Please use the booking form on our website.')
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') return reply(415, 'Please submit JSON.')
    if (Number(req.headers['content-length']) > MAX_BYTES) return reply(413, 'Request too large.')

    let data
    try {
      data = await readJSON(req)
    } catch {
      return reply(400, 'Please check the form and try again.')
    }
    if (!validText(data?.name, 100) || !validText(data.practice, 150) ||
        !validText(data.email, 254) || !emailAddress.test(data.email.trim()) ||
        (data.phone !== undefined && data.phone !== '' && (!validText(data.phone, 30) || !/^[+()\d .-]+$/.test(data.phone) || data.phone.replace(/\D/g, '').length < 7)) ||
        !topics.includes(data.topic) || !validScope(data.topic, data.scope)) {
      return reply(400, 'Please check your contact details and consultation topic.')
    }
    const day = bookingWeeks().flat().find(d => d.date === data.date)
    if (!day?.times.includes(data.time)) return reply(409, 'Please choose a new date and time. This time is no longer available.')
    if (!transport) return reply(503, 'Online requests are unavailable right now. Please call us to schedule.')

    const ip = req.socket.remoteAddress
    const now = Date.now()
    for (const [key, entry] of attempts) if (entry.expires <= now) attempts.delete(key)
    const entry = attempts.get(ip) || { count: 0, expires: now + 600000 }
    if (entry.count >= 5) return reply(429, 'Too many requests. Please wait 10 minutes or call us.')
    entry.count++
    attempts.set(ip, entry)

    try {
      const result = await transport.sendMail({
        ...makeMessage(data, user),
        to: recipients,
      })
      const accepted = new Set((result.accepted || []).map(value =>
        typeof value === 'string' ? value.toLowerCase() : value.address?.toLowerCase()))
      if (!recipients.every(address => accepted.has(address.toLowerCase()))) {
        return reply(502, 'We couldn’t deliver your request to every inbox. Please call us to schedule.')
      }
      return reply(200)
    } catch (error) {
      console.error('Consultation email failed:', error.code || 'SMTP error')
      return reply(502, 'We couldn’t send your request. Please try again or call us.')
    }
  }
}

export default createBookingHandler(process.env)
