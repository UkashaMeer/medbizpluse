import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import nodemailer from 'nodemailer'
import { createBookingHandler } from '../api/consultations.js'
import { bookingWeeks, displayTime } from '../shared/booking.js'

const recipients = ['team@example.org', 'sales@example.org']
const env = { BOOKING_TO: recipients.join(','), SMTP_USER: 'office@example.org', SMTP_APP_PASSWORD: 'test-only' }
const form = {
  name: 'Jordan Lee', email: 'jordan@example.org', practice: 'Sample Dental', phone: '(555) 555-0123',
  date: bookingWeeks()[1][0].date, time: '13:30', topic: 'Denzif monthly plan',
}

async function setup(t, config, sendMail) {
  const handler = createBookingHandler(config, () => ({ sendMail }))
  const server = createServer(handler).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const url = `http://127.0.0.1:${server.address().port}/api/consultations`
  return async (data, headers = {}) => fetch(url, {
    method: 'POST', headers: { 'content-type': 'application/json', ...headers },
    body: typeof data === 'string' ? data : JSON.stringify(data),
  })
}

test('office schedule respects Chicago time, lead time, weekends, and daylight saving', () => {
  const winter = bookingWeeks(new Date('2026-12-14T15:15:00Z'))
  const summer = bookingWeeks(new Date('2026-06-15T14:15:00Z'))
  for (const weeks of [winter, summer]) {
    assert.equal(weeks.length, 8)
    assert.equal(weeks[0][0].times[0], '10:30')
    assert.equal(weeks[0][0].times.at(-1), '16:30')
    assert.equal(weeks[0][1].times.length, 16)
  }
  assert.equal(bookingWeeks(new Date('2026-12-18T22:00:00Z'))[0][0].date, '2026-12-21')
  assert.equal(bookingWeeks(new Date('2026-12-13T12:00:00Z'))[0][0].date, '2026-12-14')
  assert.equal(displayTime('12:30'), '12:30 PM')
})

test('builds one email with the selected slot, fixed destination, and visitor reply address', async t => {
  const mail = nodemailer.createTransport({ streamTransport: true, buffer: true })
  let sent
  const post = await setup(t, env, async options => {
    sent = options
    const { message } = await mail.sendMail(options)
    assert.match(message.toString(), /Reply-To: jordan@example.org/)
    return { accepted: recipients }
  })
  const response = await post({ ...form, to: 'other@example.org' })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.deepEqual(sent.to, recipients)
  for (const value of ['1:30 PM', 'Central Time', form.name, form.email, form.phone, form.practice, form.topic]) {
    assert.ok(sent.text.includes(value))
  }
})

test('rejects invalid form data and past or off-hours requests before sending', async t => {
  let sends = 0
  const post = await setup(t, env, () => { sends++ })
  for (const changes of [{ name: '  ' }, { phone: 'xx' }, { practice: null }, { email: 'bad@address' },
    { email: 'jordan@example.org\r\nCc: invalid@example.org' }, { topic: 'unknown' }]) {
    assert.equal((await post({ ...form, ...changes })).status, 400)
  }
  for (const changes of [{ date: '2000-01-01' }, { time: '08:30' }, { time: '17:00' }, { time: '13:12' }]) {
    assert.equal((await post({ ...form, ...changes })).status, 409)
  }
  assert.equal((await post('{')).status, 400)
  assert.equal((await post('x'.repeat(5000))).status, 413)
  assert.equal((await post(form, { 'sec-fetch-site': 'cross-site' })).status, 403)
  assert.equal(sends, 0)
})

test('returns a clear failure when unconfigured or rejected by SMTP', async t => {
  const offline = await setup(t, {})
  assert.equal((await offline(form)).status, 503)
  const rejected = await setup(t, env, async () => ({ accepted: [] }))
  assert.equal((await rejected(form)).status, 502)
})

test('supports a separate inbox and limits repeated submissions', async t => {
  const inbox = 'team@example.org'
  const post = await setup(t, { ...env, BOOKING_TO: inbox }, async options => {
    assert.deepEqual(options.to, [inbox])
    return { accepted: [inbox] }
  })
  for (let i = 0; i < 5; i++) assert.equal((await post(form)).status, 200)
  assert.equal((await post(form)).status, 429)
})

test('accepts Denzif terms and quotations, rejects the retired packages', async t => {
  const post = await setup(t, env, async () => ({ accepted: recipients }))
  for (const topic of ['Denzif monthly plan', 'Denzif yearly plan', 'Denzif custom quotation']) {
    assert.equal((await post({ ...form, topic })).status, 200)
  }
  for (const topic of ['Essentials plan', 'Growth plan', 'Multi-location plan']) {
    assert.equal((await post({ ...form, topic })).status, 400)
  }
})

test('only includes valid options for the requested service in a quote', async t => {
  let sent
  const post = await setup(t, env, async options => {
    sent = options
    return { accepted: recipients }
  })
  const quote = { ...form, topic: 'Local SEO', scope: ['Listing corrections', 'Review workflow'] }
  assert.equal((await post({ ...quote, topic: 'AI automation' })).status, 400)
  assert.equal((await post({ ...quote, scope: 'invalid' })).status, 400)
  assert.equal((await post({ ...quote, scope: ['unknown'] })).status, 400)
  assert.equal(sent, undefined)
  assert.equal((await post(quote)).status, 200)
  assert.match(sent.text, /Requested scope: Listing corrections, Review workflow/)
})

test('partial inbox delivery reports an error', async t => {
  const post = await setup(t, env, async () => ({ accepted: [recipients[0]] }))
  assert.equal((await post(form)).status, 502)
})
