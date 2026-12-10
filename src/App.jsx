import { useState } from 'react'
import { profile, experience, projects, achievements, blog, skills, community } from './data'
import portraitDark from './assets/portrait-dark.webp'
import portraitLight from './assets/portrait-light.webp'
import portraitText from './assets/tally-worker.txt?raw'
import { ArrowIcon, GithubIcon, LinkedinIcon, ResumeIcon } from './icons'

const YEAR = new Date().getFullYear()

const sections = [
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['achievements', 'Achievements'],
  ['blog', 'Writing'],
  ['skills', 'Skills'],
  ['community', 'Community'],
  ['contact', 'Contact'],
]

/* Renders **bold** and [links](url) from the plain strings in data.js. */
function Rich({ text }) {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, i) => {
    const link = part.match(/^\[(.+)\]\((.+)\)$/)
    if (link) return <TextLink key={i} href={link[2]}>{link[1]}</TextLink>
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    return part
  })
}

function TextLink({ children, ...props }) {
  return (
    <a className="link" target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header
      className="nav"
      data-open={open || undefined}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className="nav-inner">
        <a className="brand" href="#top" aria-label="Back to top">GS</a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="section-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="section-nav" aria-label="Sections">
          <ul>
            {sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

/* A photo shown through the letters of real Go code, from Tally's internal/ingest/worker.go. */
function Portrait() {
  return (
    <div className="portrait">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcSet={portraitDark} />
        <img
          src={portraitLight}
          width="900"
          height="1000"
          alt="Gitanshu Sankhla smiling, with curly hair, black glasses and a white shirt"
          fetchPriority="high"
        />
      </picture>
      <div className="portrait-code" aria-hidden="true" data-nosnippet="">{portraitText}</div>
    </div>
  )
}

/* Each section is a commit on the line that runs down the page. */
function Section({ id, title, command, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <header className="section-head">
        <h2 id={`${id}-title`}>{title}</h2>
        {command && <code aria-hidden="true">{command}</code>}
      </header>
      {children}
    </section>
  )
}

function Entry({ date, children }) {
  return (
    <article className="entry">
      <p className="date">{date}</p>
      <div className="entry-body">{children}</div>
    </article>
  )
}

function Stack({ items, label = 'Tech used' }) {
  return (
    <ul className="stack" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function Points({ items }) {
  return (
    <ul className="points">
      {items.map((p) => (
        <li key={p}>
          <Rich text={p} />
        </li>
      ))}
    </ul>
  )
}

function ProfileLinks({ location }) {
  return (
    <ul className="profile-links">
      <li>
        <ResumeIcon />
        <TextLink href={profile.resume} data-umami-event="resume-click" data-umami-event-location={location}>
          Resume
        </TextLink>
      </li>
      <li>
        <GithubIcon />
        <TextLink href={profile.github}>GitHub</TextLink>
      </li>
      <li>
        <LinkedinIcon />
        <TextLink href={profile.linkedin}>LinkedIn</TextLink>
      </li>
    </ul>
  )
}

function Project({ project }) {
  const url = project.live ?? project.repo
  return (
    <article className="project">
      <div className="project-text">
        <p className="date">{project.date}</p>
        <h3>
          <a href={url} target="_blank" rel="noreferrer">
            {project.title}
          </a>
        </h3>
        <p className="project-about">{project.description}</p>
        <Stack items={project.tags} />
        <p className="project-links">
          {project.live && <TextLink href={project.live}>{new URL(project.live).host}</TextLink>}
          {project.repo && <TextLink href={project.repo}>Code</TextLink>}
        </p>
      </div>
      <a className="project-screen" href={url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        <picture>
          <source media="(max-width: 600px)" srcSet={project.screenMobile} width="780" height="1308" />
          <img src={project.screen} alt="" width="1440" height="900" loading="lazy" decoding="async" />
        </picture>
      </a>
      <Points items={project.points} />
    </article>
  )
}

/* The curve where the projects branch leaves the main line, or rejoins it. */
function Curve({ merge }) {
  return (
    <svg className={merge ? 'curve curve-merge' : 'curve'} viewBox="0 0 32 64" preserveAspectRatio="none" aria-hidden="true">
      <path d={merge ? 'M32 0C32 36 0 28 0 64' : 'M0 0C0 36 32 28 32 64'} />
    </svg>
  )
}

/* Posts to Web3Forms, which emails each submission to the key's owner. */
function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    if (!profile.contactFormKey) {
      setStatus('error')
      setError('The form isn’t set up yet. Please reach me on LinkedIn for now.')
      return
    }

    setStatus('sending')
    const data = new FormData(form)
    data.append('access_key', profile.contactFormKey)
    data.append('subject', `Portfolio message from ${data.get('name')}`)

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      form.reset()
      setStatus('sent')
      window.umami?.track('contact-form-sent')
    } catch {
      setStatus('error')
      setError('Your message didn’t send. Please try again, or reach me on LinkedIn.')
    }
  }

  if (status === 'sent') {
    return (
      <p className="form-status form-sent" role="status">
        Thanks, your message is on its way. I’ll get back to you by email.
      </p>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-pair">
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required maxLength={100} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={5} required maxLength={5000} />
      </label>
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} autoComplete="off" />
      <div className="form-foot">
        <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {status === 'error' && (
          <p className="form-status form-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  )
}

export default function App() {
  return (
    <>
      <Nav />

      <main className="page" id="top">
        <section className="hero" aria-label="Introduction">
          <div className="hero-text">
            <p className="role">
              {profile.role} in {profile.location}
            </p>
            <h1>{profile.name}</h1>
            <p className="about">{profile.about}</p>
            <p className="now">
              <Rich text={profile.now} />
            </p>
            <ProfileLinks location="hero" />
          </div>
          <Portrait />
        </section>

        <div className="log">
          <Section id="experience" title="Experience" command="git log --oneline">
            {experience.map((job) => (
              <Entry key={job.company + job.role} date={`${job.start} to ${job.end}`}>
                <h3>{job.role}</h3>
                <p>
                  {job.company}, {job.place.toLowerCase()}
                </p>
                <Points items={job.points} />
                <Stack items={job.stack} />
              </Entry>
            ))}
          </Section>

          <Section id="projects" title="Projects" command="git branch --list">
            <div className="branch">
              <Curve />
              {projects.map((p) => (
                <Project key={p.id} project={p} />
              ))}
              <Curve merge />
            </div>
          </Section>

          <Section id="achievements" title="Achievements" command="git tag -n">
            {achievements.map((a) => (
              <Entry key={a.title} date={a.date}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                {a.link && <p><TextLink href={a.link.url}>{a.link.label}</TextLink></p>}
              </Entry>
            ))}
          </Section>

          <Section id="blog" title="Writing">
            {blog.map((b) => (
              <Entry key={b.url} date={b.where}>
                <h3>
                  <a href={b.url} target="_blank" rel="noreferrer">
                    {b.title} <ArrowIcon />
                  </a>
                </h3>
                <p>{b.text}</p>
              </Entry>
            ))}
          </Section>

          <Section id="skills" title="Skills" command="go list -m all">
            <dl className="skills">
              {skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="community" title="Community">
            {community.map((c) => (
              <Entry key={c.title} date={c.date}>
                <h3>{c.title}</h3>
                <p>{c.role}</p>
                <p>{c.text}</p>
              </Entry>
            ))}
          </Section>

          <Section id="contact" title="Contact">
            <div className="contact">
              <p className="contact-line">Want to talk about backend or AI work? Send me a message.</p>
              <ContactForm />
              <ProfileLinks location="contact" />
            </div>
          </Section>
        </div>
      </main>

      <footer className="footer">© {YEAR} {profile.name}</footer>
    </>
  )
}
