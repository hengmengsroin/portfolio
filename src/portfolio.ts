export const origin = 'https://mensroin.com'
export const name = 'Mengsroin Heng'
export const github = 'https://github.com/hengmengsroin'
export const linkedin = 'https://www.linkedin.com/in/hengmengsroin'
export const email = 'mailto:hengmengsroin@gmail.com'
export const bio = 'Mengsroin Heng is a software engineer, tech lead, and founder based in Phnom Penh, Cambodia. His work includes Thnam, pharmacy management software for Cambodia, and KhmerLab, an independent lab for Khmer-language technology.'

export const projects = [
  {
    id: 'thnam', title: 'Thnam', category: 'Pharmacy software',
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
    id: 'khmerlab', title: 'KhmerLab', category: 'Khmer language research',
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
    id: 'khagent', title: 'KHAgent', category: 'Early prototype',
    description: 'An exploration of Khmer-first AI workflows for teams. The demos illustrate the idea; they don’t run live AI.',
    subtitle: 'An early Khmer-first workflow prototype',
    answer: 'KHAgent is an early concept for Khmer-first AI workflows for teams. The public site shows interactive examples to explain how the workflows could feel. It does not run live AI on your input.',
    sections: [
      { title: 'Can I use KHAgent in production?', text: 'No. The public demos illustrate the concept rather than offering a production service. The enquiry form is a way to share the workflow your team would want help with.' },
    ],
    href: 'https://khagent.dev/', link: 'Explore the prototype',
  },
] satisfies Array<{
  id: string; title: string; category: string; description: string; subtitle: string; answer: string
  sections: Array<{ title: string; text: string; read?: { href: string; label: string } }>
  href: string; link: string; secondary?: { href: string; label: string }
}>

export const person = {
  '@type': 'Person', '@id': origin + '/#mengsroin-heng',
  name, jobTitle: 'Software engineer, tech lead, and founder', description: bio,
  url: origin + '/', image: origin + '/Me.png', sameAs: [github, linkedin],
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
