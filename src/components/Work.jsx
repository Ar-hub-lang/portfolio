import { useRef, useState, useEffect } from 'react'
import { ArrowUpRight, ArrowRight, X } from 'lucide-react'
import { projects } from '../profile'

function Artwork({ project }) {
  return (
    <div
      className="cover"
      data-scan={project.scan || undefined}
      aria-hidden="true"
      style={{ backgroundColor: project.color }}
    >
      <div className="cover-image" style={{ backgroundPosition: project.position }} />
    </div>
  )
}

export default function Work() {
  const [show, setShow] = useState(null)
  const dialog = useRef(null)
  const selected = projects[show]

  useEffect(() => {
    const el = dialog.current
    if (show === null) return
    if (!el.open) el.showModal()
    el.scrollTop = 0
    el.querySelector('h3').focus({ preventScroll: true })
  }, [show])

  return (
    <section id="work" className="section wrap">
      <div className="section-title reveal">
        <h2>
          Selected work
        </h2>
        <span className="mono count">[ 01 — {String(projects.length).padStart(2, '0')} ]</span>
      </div>
      <div className="projects">
        {projects.map((project, i) => (
          <button
            type="button"
            className="project reveal"
            key={project.name}
            onClick={() => setShow(i)}
            aria-haspopup="dialog"
            aria-label={'Read about ' + project.name}
          >
            <Artwork project={project} />
            <div className="project-copy">
              <div>
                <div className="mono">
                  0{i + 1} &nbsp; / &nbsp; {project.type}
                </div>
                <h3>{project.name}</h3>
                <p>{project.intro}</p>
              </div>
              <span className="circle">
                <ArrowUpRight size={25} />
              </span>
            </div>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="case"
        aria-labelledby="project-title"
        onClose={() => setShow(null)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close()
        }}
      >
        {selected && (
          <div className="case-content">
            <button
              className="circle close"
              aria-label="Close project"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
            <div key={show} className="case-body">
              <span className="mono">
                0{show + 1} / {selected.status}
              </span>
              <h3 id="project-title" tabIndex={-1}>
                {selected.name}
              </h3>
              <ul className="tags">
                {selected.stack.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <h4>The problem</h4>
              <p>{selected.challenge}</p>
              <h4>What I built</h4>
              <p>{selected.approach}</p>
              <p>{selected.detail}</p>
              <div className="case-actions">
                {selected.url && (
                  <a
                    className="btn solid"
                    href={selected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit store <ArrowUpRight size={18} />
                  </a>
                )}
                <button className="next" onClick={() => setShow((show + 1) % projects.length)}>
                  Next project <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
