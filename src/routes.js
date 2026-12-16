import { catalog } from '../shared/catalog.js'

export const pages = {
  '/': ['Healthcare Software & Marketing', 'Explore Denzif dental practice software and MedBiz Pluse services for US medical and dental practices.'],
  '/denzif': ['Denzif Dental Practice Software', 'Explore Denzif scheduling, clinical charts, billing, patient communication and AI phone support for dental practices.'],
  '/about': ['About Us', 'Meet MedBiz Pluse, a Sugar Land, Texas team building software and marketing for medical and dental offices.'],
  '/contact': ['Contact Us', 'Contact MedBiz Pluse by phone or email, or request a consultation about Denzif and practice services.'],
  '/privacy-policy': ['Website Privacy Policy', 'How MedBiz Pluse handles contact details, consultation requests and technical data on this website.'],
  '/pricing': ['Denzif Pricing', 'Compare Denzif at $450 per month or $3,500 per year, or request a custom quotation for your practice.'],
  '/services': ['Practice Services', 'Find website, AI automation, custom software, local SEO and advertising services for medical and dental offices.'],
}
for (const { path, title, options } of Object.values(catalog)) {
  pages[path] = [title + ' for Healthcare Practices', title + ' for medical and dental practices. Request a custom quote. Options include ' + options.slice(0, 3).join(', ') + '.']
}
