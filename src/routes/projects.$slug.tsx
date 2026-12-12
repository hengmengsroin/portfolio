import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { name, origin, person, projects, seo } from '../portfolio'

export const Route = createFileRoute('/projects/$slug')({
  loader: ({ params }) => {
    const project = projects.find((p) => p.id === params.slug)
    if (!project) throw notFound({ routeId: '__root__' })
    return project
  },
  head: ({ loaderData: project }) => project ? seo(
    project.title + ': ' + project.subtitle + ' | ' + name,
    project.description,
    '/projects/' + project.id,
    { '@type': 'WebPage', name: project.title + ': ' + project.subtitle, isPartOf: { '@id': origin + '/#website' }, publisher: person },
  ) : {},
  component: ProjectPage,
})

function ProjectPage() {
  const p = Route.useLoaderData()
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <header className="header container">
      <Link className="wordmark" to="/" aria-label="Mengsroin Heng home"><span aria-hidden="true">hms<span>.</span></span></Link>
      <nav aria-label="Main navigation"><Link to="/" hash="work">Work</Link><Link to="/" hash="career">Career</Link><Link to="/" hash="about">About</Link><Link to="/" hash="contact">Contact</Link></nav>
    </header>
    <main className="container project-detail" id="main" tabIndex={-1}>
      <nav className="label breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/" hash="work">Selected work</Link><span aria-hidden="true">/</span><span aria-current="page">{p.title}</span></nav>
      <article>
        <header className="detail-intro">
          <p className="label category">{p.category}</p>
          <h1>{p.title}</h1>
          <p className="detail-subtitle">{p.subtitle}</p>
          <p className="lede">{p.answer}</p>
        </header>
        {p.sections.map((section) => <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.text}</p>
          {'read' in section && section.read && <p><a href={section.read.href}>{section.read.label} ↗</a></p>}
        </section>)}
        {p.href && <div className="actions"><a className="button primary" href={p.href}>{p.link} ↗</a>{p.secondary && <a className="button quiet" href={p.secondary.href}>{p.secondary.label} ↗</a>}</div>}
      </article>
      <nav className="related" aria-label="Other projects">
        <p className="label">More selected work</p>
        {projects.filter((other) => other.id !== p.id && other.group === p.group).map((other) => <Link key={other.id} to="/projects/$slug" params={{slug: other.id}}>{other.title} →</Link>)}
      </nav>
    </main>
    <footer className="container footer"><Link to="/">© {name}</Link><a href="#main">Back to top ↑</a></footer>
  </>
}
