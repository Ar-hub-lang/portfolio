import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  MapPin,
  ArrowDownRight,
  Copy,
  Check,
  Plus,
  Pause,
  Play,
} from 'lucide-react'
import {
  siReact,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siTypescript,
  siPostgresql,
  siDocker,
  siFastapi,
} from 'simple-icons'
import { profile, skillGroups } from './profile'
import Portrait from './components/Portrait'
import Work from './components/Work'

const sections = ['Home', 'Work', 'About', 'Skills']
const logos = [
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siPython,
  siFastapi,
  siPostgresql,
  siDocker,
]

function useMotion() {
  const [motion, setMotion] = useState(() => {
    try {
      const preference = localStorage.getItem('ak-motion')
      if (preference) return preference === 'on'
    } catch {
      /* Some private browsing sessions disable storage. */
    }
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    if (!motion) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('seen')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.06 },
    )
    document.querySelectorAll('.reveal:not(.seen)').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [motion])
  const toggle = () => {
    try {
      localStorage.setItem('ak-motion', motion ? 'off' : 'on')
    } catch {
      /* optional */
    }
    setMotion((value) => !value)
  }
  return [motion, toggle]
}

function Nav({ motion, toggle }) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  const trigger = useRef(null)
  const header = useRef(null)
  useEffect(() => {
    if (menu) header.current?.querySelector('nav a')?.focus({ preventScroll: true })
  }, [menu])
  useEffect(() => {
    const items = [...document.querySelectorAll('main section[id], footer[id]')]
    const update = () => {
      let section = items[0]
      for (const el of items)
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.36) section = el
      setActive(section.id)
      header.current?.classList.toggle('scrolled', window.scrollY > 20)
    }
    const escape = (e) => {
      if (e.key === 'Escape' && menu) {
        setMenu(false)
        trigger.current.focus()
      }
    }
    const outside = (e) => {
      if (!header.current?.contains(e.target)) setMenu(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [menu])

  return (
    <header ref={header}>
      <div className="wrap bar">
        <a
          className="logo"
          href="#home"
          aria-label="Arpit Kamboj home"
          onClick={() => setMenu(false)}
        >
          <img src="./ak.svg" alt="AK" />
        </a>
        <nav aria-label="Primary" id="nav" className={menu ? 'expanded' : ''}>
          {sections.map((item) => (
            <a
              key={item}
              href={'#' + item.toLowerCase()}
              aria-current={active === item.toLowerCase() ? 'location' : undefined}
              onClick={() => setMenu(false)}
            >
              {item}
              <svg viewBox="0 0 76 9" aria-hidden="true" preserveAspectRatio="none">
                <path d="M1 7Q38 -2 75 4Q43 4 4 9Z" fill="currentColor" />
              </svg>
            </a>
          ))}
        </nav>
        <div className="bar-actions">
          <button
            className="motion"
            onClick={toggle}
            aria-label={motion ? 'Pause animations' : 'Play animations'}
            title={motion ? 'Pause animations' : 'Play animations'}
          >
            {motion ? (
              <>
                <span className="soundbars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <b key={i} />
                  ))}
                </span>
                <Pause className="pause-icon" size={17} fill="currentColor" />
              </>
            ) : (
              <Play size={17} fill="currentColor" />
            )}
          </button>
          <a className="btn talk" href="#contact" onClick={() => setMenu(false)}>
            Let’s talk <ArrowUpRight size={18} strokeWidth={2.3} />
          </a>
          <button
            className="menu"
            ref={trigger}
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Socials() {
  return (
    <div className="social">
      <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <Github />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href="#contact" aria-label="Go to Arpit's email address">
        <Mail />
      </a>
    </div>
  )
}

function Hero({ motion }) {
  return (
    <section id="home" className="hero wrap">
      <div className="intro">
        <div className="status mono">
          <i />
          {profile.availability}
        </div>
        <h1 aria-label={profile.name}>
          <span aria-hidden="true" className="name-line">
            Arpit
            <svg className="marks" viewBox="0 0 72 70" aria-hidden="true">
              <path d="M10 39Q11 18 19 3L25 6Q18 23 10 39M23 49Q39 19 55 12L59 18Q43 30 23 49M29 60Q50 49 69 48L69 55Q50 56 29 60" />
            </svg>
          </span>
          <span aria-hidden="true" className="name-line">
            Kamboj
          </span>
        </h1>
        <p className="role">
          Full-stack developer &amp;{' '}
          <span>
            AI enthusiast
            <svg viewBox="0 0 160 14" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M1 10C46 3 105 0 158 7C83 4 31 8 14 13"
                stroke="currentColor"
                strokeLinecap="round"
                fill="none"
                strokeWidth="2.4"
              />
            </svg>
          </span>
        </p>
        <div className="cta">
          <a className="btn solid" href="#work">
            View my work <ArrowDown size={20} />
          </a>
          <a className="btn outline" download="Arpit-Kamboj-Resume.pdf" href={profile.resume}>
            Résumé <Download size={18} />
          </a>
        </div>
        <div className="meta">
          <Socials />
          <span className="place">
            <MapPin size={16} />
            {profile.location}
          </span>
        </div>
      </div>
      <Portrait motion={motion} />
    </section>
  )
}

function Ribbon() {
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="track">
        {[0, 1, 2].map((pass) => (
          <div className="rail" key={pass}>
            {logos.map((icon) => (
              <span className="tech" key={icon.slug}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d={icon.path} />
                </svg>
                {icon.title}
                <svg className="asterisk" viewBox="0 0 40 40">
                  <path
                    d="M20 0V40M0 20H40M6 6L34 34M6 34L34 6"
                    stroke="currentColor"
                    strokeWidth="5"
                  />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section about">
      <div className="wrap about-layout">
        <div className="photo-wrap reveal">
          <figure>
            <img
              alt="Arpit Kamboj outdoors"
              loading="lazy"
              width="1280"
              height="1255"
              src="./art/arpit.webp"
            />
            <figcaption className="hand">Arpit Kamboj</figcaption>
          </figure>
          <svg className="loop" viewBox="0 0 160 100" fill="none" aria-hidden="true">
            <path
              d="M6 79C52 -10 104 4 67 63C30 126 74 26 152 31L128 49M153 31L130 13"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="bio reveal">
          <h2>
            About me
          </h2>
          <p>
            I’m Arpit, a developer from Saharanpur, India. I studied computer applications at
            Graphic Era in Dehradun.
          </p>
          <p>
            When I built Yug Amrat, I worked on both sides of the store. Customers could check
            delivery in Hindi or English, and the team could update stock without editing code.
          </p>
          <p>
            These days I’m exploring how much a small AI model can do on my laptop. I’m building an
            assistant that answers questions from documents I choose.
          </p>
          <div className="history">
            <div>
              <strong>Website Developer Intern</strong>
              <span>Crobstacle</span>
              <time>Since Oct 18, 2026</time>
            </div>
            <div>
              <strong>Full-stack development intern</strong>
              <span>Jyesta Corporate Entity</span>
              <time>Aug – Oct 2025</time>
            </div>
            <div>
              <strong>Bachelor of Computer Applications</strong>
              <span>Graphic Era Deemed to be University</span>
              <time>2023 – 2026</time>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const [open, setOpen] = useState([0])
  return (
    <section id="skills" className="section wrap skills">
      <h2 className="reveal">
        My toolkit
      </h2>
      <div className="skill-list reveal">
        {skillGroups.map(({ name, tools }, i) => {
          const expanded = open.includes(i)
          return (
            <div key={name} className={'skill ' + (expanded ? 'open' : '')}>
              <button
                aria-expanded={expanded}
                aria-controls={'tools' + i}
                onClick={() => setOpen(expanded ? open.filter((n) => n !== i) : [...open, i])}
              >
                <span className="mono">0{i + 1}</span>
                {name} <Plus className="cross" size={30} strokeWidth={1.6} />
              </button>
              <div id={'tools' + i} aria-hidden={!expanded} className="tool-wrap">
                <div>
                  <ul className="tags">
                    {tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Contact() {
  const [copyState, setCopyState] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('Copied!')
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(document.getElementById('email'))
      setCopyState('Select Copy')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopyState(''), 2500)
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-main reveal">
          <span className="mono">{profile.invitation}</span>
          <h2>
            Let’s talk
            <ArrowDownRight strokeWidth={1.7} aria-hidden="true" />
          </h2>
          <div className="address">
            <span id="email">
              {profile.email}
            </span>
            <span>{profile.phone}</span>
            <button className="copy circle" onClick={copy} aria-label="Copy email address">
              {copyState === 'Copied!' ? <Check size={19} /> : <Copy size={18} />}
            </button>
            <span role="status" className="feedback">
              {copyState}
            </span>
          </div>
        </div>
        <div className="foot">
          <span>© {new Date().getFullYear()} Arpit Kamboj</span>
          <Socials />
          <a className="top" href="#home">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [motion, toggle] = useMotion()
  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <Nav motion={motion} toggle={toggle} />
      <main>
        <Hero motion={motion} />
        <Ribbon />
        <Work />
        <About />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
