// Public service names and quote options also define the booking API allowlist.
export const catalog = {
  websites: {
    title: 'Website development', path: '/services/website-development',
    options: ['Service and provider pages', 'Appointment request forms', 'Location pages', 'Content migration', 'Ongoing maintenance'],
  },
  automation: {
    title: 'AI automation', path: '/services/ai-automation',
    options: ['Missed call follow-up', 'Appointment reminders', 'AI phone answering', 'Staff escalation rules', 'Messaging integration'],
  },
  software: {
    title: 'Custom software', path: '/services/custom-software',
    options: ['Referral tracker', 'Intake workflow', 'Role-based staff portal', 'System integrations', 'Reporting dashboard'],
  },
  seo: {
    title: 'Local SEO', path: '/services/local-seo',
    options: ['Business profile audit', 'Listing corrections', 'Local landing pages', 'Review workflow', 'Search reporting'],
  },
  marketing: {
    title: 'Marketing & paid ads', path: '/services/marketing-paid-ads',
    options: ['Search campaigns', 'Social campaigns', 'Landing pages', 'Call and form tracking', 'Campaign reporting'],
  },
}

export const plans = [
  { name: 'Monthly', amount: 450, period: 'month', topic: 'Denzif monthly plan' },
  { name: 'Yearly', amount: 3500, period: 'year', topic: 'Denzif yearly plan' },
]
export const customTopic = 'Denzif custom quotation'
