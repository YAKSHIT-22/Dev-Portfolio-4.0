import { email, experience, featured, github, linkedin } from './portfolio'
import Interactions from './Interactions'

function Arrow({ dir = 'out' }) {
  return <svg className={'arrow ' + dir} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M4 12h16M12 4l8 8-8 8" />
  </svg>
}

function Logo() {
  return <a className="logo" href="#top" aria-label="Yakshit Garg, home">
    <svg viewBox="0 0 74 42" fill="currentColor" aria-hidden="true">
      <path d="M0 2h13l8 14 8-14h13L26.5 26v13h-12V26Z"/>
      <path d="M70.8 15.5H59.1a9.3 9.3 0 0 0-7.9-4.4c-5.9 0-9.7 4.3-9.7 10.1 0 5.9 4.1 10 10 10 3.9 0 6.9-1.7 8.2-4.6h-9.1v-7.7H71V39h-7.3l-1-4.1Q58.5 40 49.9 40c-11.6 0-19.7-8.1-19.7-18.9C30.2 9.6 39.2 1 51.3 1c10.3 0 17.6 5.4 19.5 14.5Z"/>
    </svg>
  </a>
}

function Header() {
  return <header className="header">
    <Logo />
    <nav aria-label="Main" id="nav">
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#experience">Experience</a>
    </nav>
    <a className="talk" href="#contact">Let’s talk <Arrow /></a>
    <button className="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i/><i/></button>
  </header>
}

function Birds() {
  return <div className="birds" aria-hidden="true">
    <svg viewBox="0 0 320 160" fill="currentColor">
      <defs><path id="bird" d="M-16-6Q-7-6 0 0 6-10 17-10 7-7 1 4L-1 4Q-7-3-16-6"/></defs>
      <use href="#bird" transform="translate(27 115) rotate(-9) scale(.45)" />
      <use href="#bird" transform="translate(82 83) rotate(19) scale(.85)" />
      <use href="#bird" transform="translate(130 115) rotate(-5) scale(.53)" />
      <use href="#bird" transform="translate(169 63) rotate(-8) scale(.68)" />
      <use href="#bird" transform="translate(204 75) rotate(11) scale(.33)" />
      <use href="#bird" transform="translate(237 29) rotate(22) scale(.43)" />
      <use href="#bird" transform="translate(286 47) scale(.32)" />
    </svg>
  </div>
}

function Hero() {
  return <section className="hero" id="top" aria-labelledby="name">
    <picture className="scenery">
      <source media="(max-aspect-ratio: 4/5)" srcSet="/art/mobile.webp" />
      <img alt="" fetchPriority="high" src="/art/summit.webp" />
    </picture>
    <Header />
    <div className="intro">
      <h1 id="name" aria-label="Yakshit Garg">
        <span className="line"><span>Yakshit</span></span>
        <span className="line"><span>Garg<span aria-hidden="true">.</span></span></span>
      </h1>
      <p>Creative Developer <span>&amp;</span> AI Test Engineer</p>
    </div>
    <Birds />
    <div className="hero-base">
      <a className="scroll" href="#work"><span className="circle"><Arrow dir="down" /></span> <span>Scroll<span className="explore"> to explore</span></span></a>
      <div className="local">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20M4 6.5q8 3 16 0M4 17.5q8-3 16 0"/>
        </svg>
        <span>Hyderabad, IN</span><time>IST</time>
      </div>
      <button className="motion circle" type="button" aria-label="Pause animations" hidden>
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><path d="M5 4h3.5v12H5zm6.5 0H15v12h-3.5z"/><path d="M5 3l12 7-12 7Z"/></svg>
      </button>
    </div>
  </section>
}

function Work() {
  return <section className="work block" id="work" aria-labelledby="work-title">
    <h2 data-reveal id="work-title">Latest work<em>.</em></h2>
    <div className="features">
      {featured.map(project => <article key={project.cover} data-reveal>
        <a className="feature" href={project.site} target="_blank" rel="noreferrer"
          aria-label={(project.action || 'Visit') + ' — ' + project.title}>
          <div className="cover">
            <img src={'/art/' + project.cover} loading="lazy" alt={project.alt} />
          </div>
        </a>
        <div className="project-copy">
          <span className="eyebrow">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <span className="stack">{project.stack}</span>
          <div className="project-actions">
            <a href={project.site} target="_blank" rel="noreferrer">
              {project.action || 'Visit site'} <Arrow />
            </a>
            {project.related && <a href={project.related.url} target="_blank" rel="noreferrer">
              {project.related.title} <Arrow />
            </a>}
          </div>
        </div>
      </article>)}
    </div>
  </section>
}

function Profile() {
  return <div className="profile block">
    <section id="about" className="about" aria-labelledby="about-title">
      <div>
        <h2 className="eyebrow" id="about-title">About me</h2>
        <div className="sculpture" aria-hidden="true">
          <svg viewBox="0 0 300 300">{Array.from({ length: 40 }, (_, i) =>
            <ellipse key={i} cx="105" cy="150" rx="90" ry="48" transform={'rotate(' + i*9 + ' 150 150)'} fill="none" stroke="currentColor" strokeWidth="1.4" />
          )}</svg>
        </div>
      </div>
      <div>
        <p className="statement" data-reveal>I’m Yakshit, a developer in Hyderabad. I build interfaces and write the tests that keep them working.</p>
        <p data-reveal>At Optmyzr, I use AI to turn feature specs into Playwright tests. In my own projects, I experiment with typography, motion and 3D on the web.</p>
        <p data-reveal>I studied computer science at Chitkara University and hold ISTQB Foundation Level and GitHub Foundations certifications.</p>
      </div>
    </section>
    <section className="skills" id="skills" aria-label="Skills and tools">
      <div id="services" data-reveal><h3>Interface design</h3><p>Figma, UI design, prototyping</p></div>
      <div data-reveal><h3>Web development</h3><p>React, Next.js, GSAP, Node.js</p></div>
      <div data-reveal><h3>Test automation</h3><p>Playwright, k6, LLM agents</p></div>
    </section>
    <section id="experience" className="experience" aria-labelledby="exp-title">
      <h2 data-reveal id="exp-title">Experience<em>.</em></h2>
      {experience.map(([dates, company, title, description], i) =>
        <details key={dates} open={i===0} data-reveal>
          <summary><small>{dates}</small><span>{company}<small>{title}</small></span><i aria-hidden="true" /></summary>
          <p>{description}</p>
        </details>)}
    </section>
  </div>
}

function Contact() {
  return <footer className="contact block" id="contact">
    <h2 data-reveal><a href={'mailto:' + email}>Let’s talk <Arrow /></a></h2>
    <div className="email"><a href={'mailto:' + email}>{email}</a>
      <button type="button" aria-label="Copy email address" className="copy" hidden>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 16V5a2 2 0 0 1 2-2h10"/></svg>
      </button><span role="status" />
    </div>
    <div className="closing">
      <Logo />
      <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
      <a href={github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
      <a href="#top">Back to top <Arrow dir="up" /></a>
    </div>
  </footer>
}

export default function Home() {
  return <>
    <a href="#work" className="skip">Skip to work</a>
    <main><Hero /><Work /><Profile /></main>
    <Contact />
    <Interactions />
  </>
}
