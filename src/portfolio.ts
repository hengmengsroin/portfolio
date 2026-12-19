export const origin = 'https://mengsroin.com'
export const name = 'Mengsroin Heng'
export const github = 'https://github.com/hengmengsroin'
export const linkedin = 'https://www.linkedin.com/in/hengmengsroin'
export const email = 'mailto:hengmengsroin@gmail.com'
export const bio = 'Mengsroin Heng is a software engineer, tech lead, and founder based in Phnom Penh, Cambodia. His work includes Thnam, pharmacy management software for Cambodia, and KhmerLab, an independent lab for Khmer-language technology.'

export const packageGroups = [
  {
    id: 'khmer-pdf',
    title: 'Khmer text & PDFs',
    packages: [
      { name: 'khmer_pdf_shaper', description: 'Generate searchable Khmer PDFs in pure Dart with Battambang and wrapping that keeps Khmer character clusters together.', source: github + '/khmer_pdf_shaper' },
      { name: 'khmer_pdf_fixer', description: 'Render Khmer text in Flutter-generated PDFs with the bundled Siemreap font.', source: github + '/khmer_pdf_fixer' },
      { name: 'pdf_harfbuzz', description: 'A companion to the Dart PDF library that uses HarfBuzz to shape complex scripts.' },
    ],
  },
  {
    id: 'printing',
    title: 'Labels & thermal printing',
    packages: [
      { name: 'portakal_core', description: 'A pure Dart engine that generates commands for thermal and label printers, including ESC/POS, ZPL, and TSPL2.', source: github + '/portakal_flutter/tree/main/packages/portakal_core' },
      { name: 'portakal_flutter', description: 'Flutter widgets for previewing labels built with the Portakal print engine.', source: github + '/portakal_flutter' },
      { name: 'flutter_tsc_utils', description: 'Generate TSPL and TSPL2 commands for TSC label printers from Flutter and Dart.', source: github + '/flutter_tsc_utils' },
      { name: 'flutter_cpcl_utils', description: 'Generate CPCL printer commands, preview labels in Flutter, and export previews as PNG or PDF.', source: github + '/flutter_cpcl_utils' },
      { name: 'thermal_usb', description: 'A Flutter plugin for printing to USB thermal printers.', source: github + '/thermal_usb' },
    ],
  },
] satisfies ReadonlyArray<{
  id: string
  title: string
  packages: ReadonlyArray<{ name: string; description: string; source?: string }>
}>

export const projects = [
  {
    id: 'thnam', title: 'Thnam', group: 'products', category: 'Pharmacy software',
    description: 'Inventory, expiry dates, sales, and day-to-day operations in one place for Cambodian pharmacies.',
    subtitle: 'Pharmacy management software for Cambodia',
    answer: 'Thnam is pharmacy management software for Cambodian pharmacies. It brings checkout, medicine inventory, expiry tracking, and income and expense records together so pharmacy staff can keep them up to date during a normal day.',
    sections: [
      { title: 'What problem does Thnam solve?', text: 'When checkout and stock are recorded separately, staff have to update the same information twice. Thnam connects checkout with inventory so a completed sale updates stock. Staff can also check which medicines are approaching expiry without going through shelves one by one.' },
      { title: 'Who is Thnam for?', text: 'The product is for pharmacy owners and staff in Cambodia who sell medicine, manage inventory, and need to see how the business is doing. The official product site has feature details and trial information.' },
    ],
    href: 'https://thnam.io/en/', link: 'Visit Thnam',
  },
  {
    id: 'khmerlab', title: 'KhmerLab', group: 'lab', category: 'Khmer language research',
    description: 'An independent lab for Khmer-language technology. The workbench starts with tools for inspecting, comparing, and understanding Khmer text.',
    subtitle: 'Khmer-language technology and research',
    answer: 'KhmerLab is an independent lab for Khmer-language technology. KhmerLab.org is the organization and partnership site; KhmerLab.dev is its research and development workbench, with public guides and browser tools.',
    sections: [
      { title: 'What can I try today?', text: 'The Khmer Unicode inspector shows the code points behind a piece of text in your browser. Its guide compares two Khmer spellings of “begin” that can look identical in the same font but differ by one code point, which matters when an app compares strings exactly.', read: { label: 'Read the Khmer Unicode guide', href: 'https://khmerlab.dev/guides/khmer-unicode' } },
      { title: 'Where can I propose a partnership?', text: 'Use the partnership form on KhmerLab.org to describe what you would like to research or build together.' },
    ],
    href: 'https://khmerlab.org/', link: 'Meet KhmerLab',
    secondary: { href: 'https://khmerlab.dev/', label: 'Open the workbench' },
  },
  {
    id: 'khagent', title: 'KHAgent', group: 'lab', category: 'Early prototype',
    description: 'An exploration of Khmer-first AI workflows for teams. The demos illustrate the idea; they don’t run live AI.',
    subtitle: 'An early Khmer-first workflow prototype',
    answer: 'KHAgent is an early concept for Khmer-first AI workflows for teams. The public site shows interactive examples to explain how the workflows could feel. It does not run live AI on your input.',
    sections: [
      { title: 'Can I use KHAgent in production?', text: 'No. The public demos illustrate the concept rather than offering a production service. The enquiry form is a way to share the workflow your team would want help with.' },
    ],
    href: 'https://khagent.dev/', link: 'Explore the prototype',
  },
  {
    id: 'pisa', title: 'Pisa', group: 'products', category: 'Restaurant operations',
    description: 'A restaurant management system that connects reservations, orders, kitchen preparation, and billing.',
    subtitle: 'Restaurant management software',
    answer: 'Pisa is a restaurant management system that connects front-of-house, kitchen, and checkout workflows. The goal is to let staff follow an order from the table to the kitchen to the bill without entering it again at each step.',
    sections: [
      { title: 'What is Pisa designed to handle?', text: 'The work covers reservations and tables, menu and order management, kitchen fulfillment, billing, payments, and basic reporting.' },
      { title: 'Where can I see how Pisa works?', text: 'The Pisa site has an interactive demo, pricing, and a login for restaurant teams.' },
    ],
    href: 'https://getpisa.com/', link: 'Visit Pisa',
  },
  {
    id: 'bokluybot', title: 'BokLuyBot', group: 'products', category: 'Payment tracking · Telegram',
    description: 'A Telegram bot that helps Cambodian businesses organize bank payment notifications, including KHQR.',
    subtitle: 'Cambodian bank payment tracking in Telegram',
    answer: 'BokLuyBot helps Cambodian businesses track incoming payments by reading notifications from supported official bank bots in Telegram groups. It organizes those notifications so staff can review payments, including KHQR transfers, in one place.',
    sections: [
      { title: 'Does BokLuyBot move money?', text: 'Its role is tracking and reporting on bank notifications. The payment itself is made through the bank or payment provider.' },
    ],
    href: 'https://bokluy.app/', link: 'Visit BokLuyBot',
  },
  {
    id: 'vattacheck', title: 'VattaCheck', group: 'products', category: 'Staff attendance · Telegram',
    description: 'Employee attendance software with Telegram check-in and check-out and a web dashboard for managers.',
    subtitle: 'Telegram attendance for Cambodian teams',
    answer: 'VattaCheck helps teams record and review employee attendance. Staff can check in and out through Telegram, and managers can review attendance records in a web dashboard.',
    sections: [
      { title: 'Why use Telegram for attendance?', text: 'Staff can use an app they already have instead of installing a dedicated attendance app. Managers still have a separate place to review records.' },
    ],
    href: 'https://vattacheck.com/', link: 'Visit VattaCheck',
  },
  {
    id: 'lokdo', title: 'Lokdo', group: 'products', category: 'Ecommerce · Live selling',
    description: 'A commerce tool for Cambodian live sellers to organize products, stock, orders, and payments.',
    subtitle: 'Ecommerce tools for live sellers in Cambodia',
    answer: 'Lokdo helps Cambodian live sellers run the work around a live sale. Sellers can organize their catalog and stock, manage live selling sessions, and track orders and payments in one place.',
    sections: [
      { title: 'What happens after a live sale?', text: 'Lokdo gives sellers one place to review incoming orders and track payment status, so they don’t have to piece the sale together from separate records.' },
    ],
    href: 'https://lokdo.app/', link: 'Visit Lokdo',
  },
  {
    id: 'khmer-voice-keyboard', title: 'Khmer Voice Keyboard', group: 'products', category: 'iPhone keyboard · Open source planned',
    description: 'An iPhone keyboard that turns spoken Khmer into written Khmer using on-device speech recognition.',
    subtitle: 'On-device Khmer dictation for iPhone',
    answer: 'Khmer Voice Keyboard lets you speak Khmer and insert the transcription into a text field from the iPhone keyboard. Speech recognition runs on the device, without uploading the audio.',
    sections: [
      { title: 'Why build a Khmer voice keyboard?', text: 'I wanted to dictate in Khmer without switching to a separate transcription app and copying the result back. The keyboard brings dictation to the place where you’re already writing.' },
      { title: 'Is the source code available?', text: 'I plan to release the source code as open source. It is not public yet, and this page does not offer a download.' },
    ],
  },
  {
    id: 'khmerbench', title: 'KhmerBench', group: 'lab', category: 'Khmer NLP · Research in progress',
    description: 'A research project to compare how tokenizers and segmentation tools handle Khmer text.',
    subtitle: 'Evaluating Khmer tokenization and word segmentation',
    answer: 'KhmerBench is a research project to build a curated set of Khmer text examples and use it to compare word segmentation and tokenization methods. The goal is to make it easier to spot where tools break Khmer text into unhelpful pieces.',
    sections: [
      { title: 'Why does Khmer need its own benchmark?', text: 'Khmer writing often does not put spaces between individual words. A system that relies on spaces alone can miss meaningful word boundaries. A curated test set makes it possible to compare those errors across tools.' },
      { title: 'What does the KhmerBench Curator do?', text: 'The Curator is a companion tool for extracting and verifying Khmer sentences for the benchmark. The benchmark itself is still in development.' },
    ],
    href: 'https://khmer-bench-curator.ms0.workers.dev/', link: 'Open the Curator',
  },
] satisfies Array<{
  id: string; title: string; group: 'products' | 'lab'; category: string; description: string; subtitle: string; answer: string
  sections: Array<{ title: string; text: string; read?: { href: string; label: string } }>
  href?: string; link?: string; secondary?: { href: string; label: string }
}>


export const professionalWork = [
  {
    name: 'Polyview', organization: 'Polygram', role: 'System design & backend',
    description: 'Designed the end-to-end system, built backend services, and helped the team integrate its separate components.',
  },
  {
    name: 'Bontub', organization: 'Polygram', role: 'System design & backend',
    description: 'Designed the system and developed backend services, then worked with the team to connect them to the rest of the product.',
  },
  {
    name: 'FaS eKYC', organization: 'FaS eKYC', role: 'Co-founder & technical lead',
    description: 'Led the team building a web portal for financial institutions, developed the backend API and database, and helped build a mobile SDK customers could integrate into their apps.',
  },
  {
    name: 'Travona', organization: 'Travona', role: 'Backend engineering',
    description: 'Designed the database and built and deployed APIs for a ticketing platform used by travelers and attraction merchants.',
  },
] as const

export const person = {
  '@type': 'Person', '@id': origin + '/#mengsroin-heng',
  name, jobTitle: 'Software engineer, tech lead, and founder', description: bio,
  url: origin + '/', image: origin + '/portrait.webp', sameAs: [github, linkedin],
}

export function seo(title: string, description: string, path: string, data: Record<string, unknown>) {
  const url = origin + path
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: origin + '/portfolio-social.jpg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Mengsroin Heng, software engineer and founder in Phnom Penh, Cambodia' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { 'script:ld+json': { '@context': 'https://schema.org', url, description, ...data } },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
