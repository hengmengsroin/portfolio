import { createFileRoute } from '@tanstack/react-router'

const origin = 'https://mensroin.com'
const title = 'Mengsroin Heng | Software Engineer & Founder'
const description = 'Mengsroin Heng is a software engineer and founder in Phnom Penh, Cambodia. Explore Thnam, KhmerLab, and experiments in Khmer-first software.'
const github = 'https://github.com/hengmengsroin'
const linkedin = 'https://www.linkedin.com/in/hengmengsroin'
const email = 'mailto:hengmengsroin@gmail.com'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: origin + '/' },
      { name: 'twitter:card', content: 'summary' },
      { 'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Mengsroin Heng',
        jobTitle: 'Software engineer and founder',
        url: origin + '/',
        sameAs: [github, linkedin],
      } },
    ],
    links: [{ rel: 'canonical', href: origin + '/' }],
  }),
  component: Portfolio,
})

const projects = [
  {
    id: 'thnam', title: 'Thnam', category: 'Pharmacy software',
    description: 'Inventory, expiry dates, sales, and day-to-day operations in one place for Cambodian pharmacies.',
    href: 'https://thnam.io/en/', link: 'Visit Thnam',
  },
  {
    id: 'khmerlab', title: 'KhmerLab', category: 'Khmer language research',
    description: 'An independent lab for Khmer-language technology. The workbench starts with tools for inspecting, comparing, and understanding Khmer text.',
    href: 'https://khmerlab.org/', link: 'Meet KhmerLab',
    secondary: { href: 'https://khmerlab.dev/', label: 'Open the workbench' },
  },
  {
    id: 'khagent', title: 'KHAgent', category: 'Early prototype',
    description: 'An exploration of Khmer-first AI workflows for teams. The demos illustrate the idea; they don’t run live AI.',
    href: 'https://khagent.dev/', link: 'Explore the prototype',
  },
] as const

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
  </svg>
}

function ProjectArt({ id }: { id: (typeof projects)[number]['id'] }) {
  if (id === 'thnam') return <div className="art art-thnam" aria-hidden="true"><div className="ledger">
    <span className="ledger-top"><i></i> INVENTORY <b>+</b></span>
    <div className="ledger-row"><span>01</span><i /><b>IN STOCK</b></div>
    <div className="ledger-row"><span>02</span><i /><b>CHECK EXPIRY</b></div>
    <div className="ledger-row"><span>03</span><i /><b>IN STOCK</b></div>
  </div></div>
  if (id === 'khmerlab') return <div className="art art-khmerlab" aria-hidden="true"><div className="specimen"><span className="khmer-glyph">ក</span><small>U+1780</small></div></div>
  return <div className="art art-khagent" aria-hidden="true"><svg className="workflow" width="230" height="106" viewBox="0 0 230 106" fill="none">
    <path d="M59 53h45m23 0h28q12 0 12-12V27h18m-58 26h28q12 0 12 12v14h18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4"/>
    <rect x="23" y="35" width="36" height="36" rx="7" stroke="currentColor"/><path d="M33 47h16m-16 6h16m-16 6h10" stroke="currentColor" />
    <circle cx="115" cy="53" r="13" fill="currentColor"/><path d="M110 53h10m-5-5v10" stroke="#e8e5f4"/>
    <circle cx="194" cy="27" r="9" stroke="currentColor"/><circle cx="194" cy="79" r="9" stroke="currentColor"/>
  </svg></div>
}

function Portfolio() {
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <header className="header container">
      <a className="wordmark" href="/" aria-label="Mengsroin Heng home"><span aria-hidden="true">mh<span>.</span></span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact <Arrow diagonal /></a></nav>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="label eyebrow"><i aria-hidden="true" /> SOFTWARE ENGINEER &amp; FOUNDER</p>
          <h1 id="hero-title">Mengsroin<br />Heng<span>.</span></h1>
          <p className="lede">I build software for everyday work in Cambodia, from pharmacy operations to tools that handle Khmer text better.</p>
          <div className="actions"><a className="button primary" href="#work">Explore my work <Arrow /></a><a className="button quiet" href={github}>GitHub <Arrow diagonal /></a></div>
        </div>
        <figure className="portrait">
          <div className="portrait-stage">
            <div className="figure-index label" aria-hidden="true"><span>FIG. 01</span><span>+</span></div>
            <div className="portrait-orbit" aria-hidden="true"></div>
            <img src="/Me.png" width="347" height="347" alt="Mengsroin’s illustrated avatar behind a laptop" fetchPriority="high" />
            <span className="figure-caption label" aria-hidden="true">SOFTWARE ENGINEER / CAMBODIA</span>
          </div>
          <figcaption className="label"><span>BASED IN</span><strong>PHNOM PENH, CAMBODIA</strong></figcaption>
        </figure>
      </section>
      <section className="section container" id="work" aria-labelledby="work-title">
        <div className="section-index label"><span>01 / WORK</span><span aria-hidden="true"></span></div>
        <h2 id="work-title">Selected work.</h2>
        <div className="projects">
          {projects.map((p) => <article className="project" key={p.id}>
            <ProjectArt id={p.id} />
            <div className="project-copy">
              <p className="label category">{p.category}</p>
              <h3>{p.title}</h3><p className="project-description">{p.description}</p>
              <div className="project-links"><a href={p.href}>{p.link} <Arrow diagonal /></a>{'secondary' in p && <a href={p.secondary.href}>{p.secondary.label} <Arrow diagonal /></a>}</div>
            </div>
          </article>)}
        </div>
      </section>
      <section className="section about container" id="about" aria-labelledby="about-title">
        <div className="section-index label"><span>02 / ABOUT</span><span aria-hidden="true"></span></div>
        <div className="about-grid"><h2 id="about-title">A bit about me.</h2><div>
          <p>I’m a software engineer and tech lead in Phnom Penh. I work across backend systems, web apps, and mobile products. I like getting close enough to the day-to-day work to see what a team actually needs.</p>
          <p>At Thnam, that means making pharmacy operations easier. At KhmerLab, it means understanding where everyday software falls short for Khmer speakers and building tools that help.</p>
        </div></div>
      </section>
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="container contact-grid">
          <div><p className="label">03 / CONTACT</p><h2 id="contact-title">Let’s talk.</h2><p>I’d love to hear what you’re building, especially if it involves Khmer-language software or better tools for Cambodian businesses.</p></div>
          <div className="contact-actions"><a className="button primary" href={email}>Email me <Arrow diagonal /></a><a className="button contact-secondary" href={linkedin}>LinkedIn <Arrow diagonal /></a></div>
        </div>
      </section>
    </main>
    <footer className="container footer"><span>© Mengsroin Heng</span><a href="#main">Back to top ↑</a></footer>
  </>
}
