import { useEffect, useRef, useState } from 'react'
import useInkTrail from './useInkTrail'
import { Shuffle } from 'lucide-react'

const art = [
  { file: './art/ink.webp', name: 'ink drawing' },
  { file: './art/pixel.webp', name: 'pixel portrait' },
  { file: './art/mesh.webp', name: 'wireframe portrait' },
]

// A staggered digital print pass. Only the short transition draws on the canvas.
// Real <img> layers keep idle rendering cheap, responsive and accessible.
function printPass(canvas, before, after, done) {
  const width = Math.min(Math.round(canvas.clientWidth * (window.devicePixelRatio || 1)), 1280)
  canvas.width = canvas.height = width
  const ctx = canvas.getContext('2d')
  const bands = Array.from({ length: 56 }, (_, i) => ({
    start: Math.round((width * i) / 56),
    height: Math.round((width * (i + 1)) / 56) - Math.round((width * i) / 56),
    delay: (1 - i / 56) * 0.35 + Math.random() * 0.14,
    offset: (Math.random() - 0.5) * width * 0.19,
  }))
  const start = performance.now()
  let frame
  function paint(now) {
    const t = (now - start) / 750
    ctx.clearRect(0, 0, width, width)
    ctx.drawImage(before, 0, 0, width, width)
    for (const { start: y, height, delay, offset } of bands) {
      const progress = Math.min(1, Math.max(0, (t - delay) / 0.5))
      if (!progress) continue
      const w = width * (1 - (1 - progress) ** 3)
      ctx.save()
      ctx.beginPath()
      ctx.rect(0, y, w + 0.5, height)
      ctx.clip()
      ctx.fillStyle = 'white'
      ctx.fillRect(0, y, w + 1, height)
      ctx.drawImage(after, offset * (1 - progress) ** 2, 0, width, width)
      ctx.fillStyle = '#1945ff'
      ctx.fillRect(w - (1 - progress) * 23, y, (1 - progress) * 24, height)
      ctx.restore()
    }
    if (t < 1) frame = requestAnimationFrame(paint)
    else done()
  }
  frame = requestAnimationFrame(paint)
  return () => cancelAnimationFrame(frame)
}

function Star({ className }) {
  return (
    <svg aria-hidden="true" className={'glint ' + className} viewBox="0 0 60 60">
      <path
        fill="currentColor"
        d="M30 0C32 22 38 27 60 30C38 32 33 38 30 60C28 38 21 33 0 30C22 28 28 21 30 0Z"
      />
    </svg>
  )
}

export default function Portrait({ motion }) {
  const artwork = useRef(null)
  const images = useRef([])
  const canvas = useRef(null)
  const trail = useRef(null)
  useInkTrail(trail, motion)
  const [index, setIndex] = useState(0)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const stop = useRef(null)

  useEffect(() => () => stop.current?.(), [])
  useEffect(() => {
    if (!motion) {
      stop.current?.()
      setBusy(false)
      artwork.current.style.removeProperty('transform')
    }
  }, [motion])

  async function remix() {
    if (busy) return
    const next = (index + 1) % art.length
    const front = images.current[index]
    const back = images.current[next]
    setMessage('')
    try {
      await back.decode()
    } catch {
      setMessage('Portrait could not load. Try again.')
      return
    }
    if (!canvas.current || !motion || !front.complete) {
      setIndex(next)
      return
    }
    setBusy(true)
    stop.current = printPass(canvas.current, front, back, () => {
      setIndex(next)
      setBusy(false)
    })
  }

  function move({ currentTarget, clientX, clientY, pointerType }) {
    if (!motion || pointerType !== 'mouse') return
    const rect = currentTarget.getBoundingClientRect()
    const x = (clientX - rect.x) / rect.width - 0.5
    const y = (clientY - rect.y) / rect.height - 0.5
    artwork.current.style.transform =
      'perspective(950px) translate3d(' +
      x * 14 +
      'px,' +
      y * 14 +
      'px,0) rotateY(' +
      x * 9 +
      'deg) rotateX(' +
      -y * 8 +
      'deg)'
  }

  return (
    <div
      className="artwork"
      onPointerMove={move}
      onPointerLeave={() => artwork.current.style.removeProperty('transform')}
    >
      <div className="portrait" ref={artwork}>
        {art.map(({ file, name }, i) => (
          <img
            key={name}
            ref={(el) => {
              images.current[i] = el
            }}
            src={file}
            alt={'Arpit Kamboj — ' + name}
            width="1254"
            height="1254"
            aria-hidden={index !== i}
            fetchPriority={i === 0 ? 'high' : 'low'}
            className={index === i ? 'current' : ''}
            draggable="false"
          />
        ))}
        <canvas ref={canvas} aria-hidden="true" className={busy ? 'painting' : ''} />
      </div>
      <Star className="star-a" />
      <Star className="star-b" />
      <svg className="code-doodle" viewBox="0 0 100 65" fill="none" aria-hidden="true">
        <path
          d="M30 10Q16 16 3 27Q9 34 23 43M65 4Q49 28 36 61M78 17L97 33L68 48"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <div className="trail" ref={trail} aria-hidden="true" />
      <button
        type="button"
        className="remix"
        aria-label="Remix portrait"
        onClick={remix}
        aria-disabled={busy}
      >
        <span className="hand">Remix me!</span>
        <svg className="draw-arrow" viewBox="0 0 76 44" fill="none" aria-hidden="true">
          <path
            d="M3 7C9 24 29 39 39 26C46 14 27 12 31 26C35 39 60 38 72 9M57 15Q65 11 72 7L73 24"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="shuffle">
          <Shuffle size={21} strokeWidth={2.25} />
        </span>
      </button>
      <span className="sr-only" role="status">
        {message || art[index].name}
      </span>
    </div>
  )
}
