import { catalog, plans, customTopic } from './catalog.js'

export const topics = [
  'General consultation', ...plans.map(plan => plan.topic), customTopic,
  ...Object.values(catalog).map(service => service.title),
]

export function validScope(topic, scope) {
  if (scope === undefined) return true
  const service = Object.values(catalog).find(item => item.title === topic)
  return Boolean(service && Array.isArray(scope) && scope.length <= service.options.length &&
    scope.every(option => service.options.includes(option)))
}

export const schedule = {
  timeZone: 'America/Chicago',
  zoneLabel: 'Central Time (Chicago)',
  startHour: 9,
  endHour: 17,
  duration: 30,
  leadMinutes: 60,
  weeks: 8,
}

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: schedule.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  hourCycle: 'h23', hour: '2-digit', minute: '2-digit',
})

// UTC is used only for calendar arithmetic on the office's local date.
export function bookingWeeks(now = new Date()) {
  const { year, month, day, hour, minute } = Object.fromEntries(
    clock.formatToParts(now).map(({ type, value }) => [type, Number(value)]),
  )
  const today = Date.UTC(year, month - 1, day)
  const oneDay = 86400000
  const monday = today - (new Date(today).getUTCDay() + 6) % 7 * oneDay
  const earliest = today + (hour * 60 + minute + schedule.leadMinutes) * 60000
  const weeks = []
  for (let week = 0; weeks.length < schedule.weeks; week++) {
    const days = Array.from({ length: 5 }, (_, index) => {
      const date = new Date(monday + (week * 7 + index) * oneDay)
      const times = []
      for (let t = schedule.startHour * 60; t + schedule.duration <= schedule.endHour * 60; t += schedule.duration) {
        if (date.getTime() + t * 60000 >= earliest) {
          times.push(String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'))
        }
      }
      return { date: date.toISOString().slice(0, 10), times }
    })
    if (days.some(day => day.times.length)) weeks.push(days)
  }
  return weeks
}

export function displayDate(date, options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) {
  return new Date(date + 'T00:00:00Z').toLocaleDateString('en-US', { ...options, timeZone: 'UTC' })
}

export function displayTime(time) {
  const [hour, minute] = time.split(':')
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) >= 12 ? 'PM' : 'AM'}`
}
