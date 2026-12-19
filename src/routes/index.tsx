import { createFileRoute, Link } from '@tanstack/react-router'
import { bio, email, github, linkedin, name, origin, packageGroups, person, professionalWork, projects, seo } from '../portfolio'

export const Route = createFileRoute('/')({
  head: () => seo(name + ' | Software Engineer & Founder in Cambodia', bio, '/', {
    '@type': 'ProfilePage', name, mainEntity: person,
    isPartOf: { '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name },
  }),
  component: Portfolio,
})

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
  if (id === 'pisa') return <div className="art art-pisa" aria-hidden="true"><svg className="project-icon" viewBox="0 0 120 86">
    <rect x="12" y="14" width="36" height="56" rx="4"/><path d="M21 27h18m-18 10h18m-18 10h11m64 11H60m5 0c0-19 9-23 13-23s13 4 13 23m-13-23v-4m-15 33h32"/>
  </svg></div>
  if (id === 'bokluybot') return <div className="art art-bokluybot" aria-hidden="true"><svg className="project-icon" viewBox="0 0 120 86">
    <path d="M15 18h68a5 5 0 0 1 5 5v34a5 5 0 0 1-5 5H34l-15 9v-9h-4a5 5 0 0 1-5-5V23a5 5 0 0 1 5-5Z"/><path d="M23 31h24m-24 11h39m-39 10h27"/><circle cx="88" cy="56" r="19"/><path d="m81 56 5 5 9-11"/>
  </svg></div>
  if (id === 'vattacheck') return <div className="art art-vattacheck" aria-hidden="true"><svg className="project-icon" viewBox="0 0 120 86">
    <rect x="18" y="14" width="79" height="60" rx="5"/><path d="M18 28h79M36 9v12M80 9v12m-39 28 9 9 23-19"/>
  </svg></div>
  if (id === 'lokdo') return <div className="art art-lokdo" aria-hidden="true"><svg className="project-icon" viewBox="0 0 120 86">
    <rect x="10" y="14" width="64" height="48" rx="5"/><path d="m35 28 15 10-15 10zM28 70h27"/><path d="M78 46h24l5 24H73l5-24Z"/><path d="M84 46v-4a6 6 0 0 1 12 0v4"/>
  </svg></div>
  if (id === 'khmer-voice-keyboard') return <div className="art art-khmer-voice" aria-hidden="true"><svg className="project-icon" viewBox="0 0 120 86">
    <rect x="11" y="16" width="98" height="54" rx="8"/><path d="M22 46h9l5-10 7 20 6-13h8m11 5a12 12 0 0 0 24 0m-12 12v6m-6 0h12"/><rect x="75" y="28" width="10" height="24" rx="5"/>
  </svg></div>
  if (id === 'khmerbench') return <div className="art art-khmerbench" aria-hidden="true"><div className="token-sample"><span lang="km">ភាសា</span><span lang="km">ខ្មែរ</span><small>WORD SEGMENTATION</small></div></div>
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
      <a className="wordmark" href="/" aria-label="Mengsroin Heng home"><span aria-hidden="true">hms<span>.</span></span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#career">Career</a><a href="#about">About</a><a href="#contact">Contact <Arrow diagonal /></a></nav>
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
            <img src="/portrait.webp" width="640" height="640" alt="Portrait of Mengsroin Heng" fetchPriority="high" />
            <span className="figure-caption label" aria-hidden="true">SOFTWARE ENGINEER / CAMBODIA</span>
          </div>
          <figcaption className="label"><span>BASED IN</span><strong>PHNOM PENH, CAMBODIA</strong></figcaption>
        </figure>
      </section>
      <section className="section container" id="work" aria-labelledby="work-title">
        <div className="section-index label"><span>01 / WORK</span><span aria-hidden="true"></span></div>
        <h2 id="work-title">Selected work.</h2>
        {([{ id: 'products', title: 'Products' }, { id: 'lab', title: 'Research & experiments' }] as const).map((group) => (
          <section key={group.id} className="work-group" aria-labelledby={'work-' + group.id}>
            <h3 className="label group-title" id={'work-' + group.id}>{group.title}</h3>
            <div className={'projects projects-' + group.id}>
              {projects.filter((p) => p.group === group.id).map((p) => <article className="project" key={p.id}>
                <ProjectArt id={p.id} />
                <div className="project-copy">
                  <p className="label category">{p.category}</p>
                  <h4><Link to="/projects/$slug" params={{ slug: p.id }}>{p.title}</Link></h4><p className="project-description">{p.description}</p>
                  <div className="project-links"><Link to="/projects/$slug" params={{ slug: p.id }}>Project details <Arrow /></Link>{p.href && <a href={p.href}>{p.link} <Arrow diagonal /></a>}{p.secondary && <a href={p.secondary.href}>{p.secondary.label} <Arrow diagonal /></a>}</div>
                </div>
              </article>)}
            </div>
          </section>
        ))}
        <section className="work-group" id="flutter-packages" aria-labelledby="flutter-packages-title">
          <h3 className="label group-title" id="flutter-packages-title">Flutter &amp; Dart packages</h3>
          {packageGroups.map((group) => (
            <section className="package-group" key={group.id} aria-labelledby={'packages-' + group.id}>
              <h4 className="package-group-title" id={'packages-' + group.id}>{group.title}</h4>
              <div className="package-grid">
                {group.packages.map((pkg) => <article className="package-card" key={pkg.name}>
                  <h5><code>{pkg.name}</code></h5>
                  <p className="project-description">{pkg.description}</p>
                  <div className="project-links">
                    <a href={'https://pub.dev/packages/' + pkg.name} aria-label={pkg.name + ' on pub.dev'}>pub.dev <Arrow diagonal /></a>
                    {pkg.source && <a href={pkg.source} aria-label={pkg.name + ' on GitHub'}>GitHub <Arrow diagonal /></a>}
                  </div>
                </article>)}
              </div>
            </section>
          ))}
        </section>
      </section>
      <section className="section container" id="career" aria-labelledby="career-title">
        <div className="section-index label"><span>02 / CAREER</span><span aria-hidden="true"></span></div>
        <h2 id="career-title">Professional work.</h2>
        <p className="career-intro">Selected projects I worked on with company teams, from system design and backend engineering to helping teams ship together.</p>
        <div className="career-grid">
          {professionalWork.map((project) => (
            <article className="career-entry" key={project.name}>
              <div><p className="label category">{project.organization}</p><h3>{project.name}</h3></div>
              <div><p className="career-role">{project.role}</p><p>{project.description}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="section about container" id="about" aria-labelledby="about-title">
        <div className="section-index label"><span>03 / ABOUT</span><span aria-hidden="true"></span></div>
        <div className="about-grid"><h2 id="about-title">About Mengsroin Heng.</h2><div>
          <p>I’m Mengsroin Heng, a software engineer, tech lead, and founder based in Phnom Penh, Cambodia. I work across backend systems, web apps, and mobile products. I like getting close enough to the day-to-day work to see what a team actually needs.</p>
          <p>I studied Information Technology Engineering at the Royal University of Phnom Penh.</p>
          <p>At Thnam, that means making pharmacy operations easier. At KhmerLab, it means understanding where everyday software falls short for Khmer speakers and building tools that help.</p>
        </div></div>
      </section>
      <section className="section container" id="vision-mission" aria-labelledby="vision-title">
        <div className="section-index label"><span>04 / DIRECTION</span><span aria-hidden="true"></span></div>
        <h2 id="vision-title">Vision &amp; mission.</h2>
        <div className="direction-grid">
          <div><h3 className="label category">Vision</h3><p>I want Khmer speakers and Cambodian businesses to have software that fits the way they work, without having to adapt to tools built for a different market.</p></div>
          <div><h3 className="label category">Mission</h3><p>I build practical tools for Cambodian teams, learn from how they use them, and test how well AI handles Khmer before putting it to work.</p></div>
        </div>
      </section>
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="container contact-grid">
          <div><p className="label">05 / CONTACT</p><h2 id="contact-title">Let’s talk.</h2><p>I’d love to hear what you’re building, especially if it involves Khmer-language software or better tools for Cambodian businesses.</p></div>
          <div className="contact-actions"><a className="button primary" href={email}>Email me <Arrow diagonal /></a><a className="button contact-secondary" href={linkedin}>LinkedIn <Arrow diagonal /></a></div>
        </div>
      </section>
    </main>
    <footer className="container footer"><span>© Mengsroin Heng</span><a href="#main">Back to top ↑</a></footer>
  </>
}
