import { useEffect } from 'react'

// Emit a short trail of pen flecks on fine pointers. No idle animation loop.
// The trail is independent from the portrait so the remix button stays still.
export default function useInkTrail(container, enabled) {
  useEffect(() => {
    if (!enabled || !matchMedia('(pointer:fine)').matches) return
    const layer = container.current
    const target = layer.parentNode
    let lastPoint = null
    let tick = 0
    function draw(event) {
      if (event.pointerType !== 'mouse') return
      const rect = layer.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      if (lastPoint && Math.hypot(x - lastPoint.x, y - lastPoint.y) < 22) return
      lastPoint = { x, y }
      tick++
      if (layer.childElementCount > 16) layer.firstChild.remove()
      const fleck = document.createElement('i')
      const star = tick % 4 === 0
      const size = star ? 15 : 2 + Math.random() * 5
      const left = x - size / 2 + 16 * (Math.random() - 0.5)
      const top = y - size / 2 + 16 * (Math.random() - 0.5)
      const turn = Math.round(Math.random() * 80)
      fleck.className = star ? 'fleck spark' : 'fleck'
      Object.assign(fleck.style, {
        width: size + 'px',
        height: size + 'px',
        left: left + 'px',
        top: top + 'px',
        background: tick % 3 === 0 ? 'white' : '#1443ff',
      })
      layer.append(fleck)
      const flight = fleck.animate(
        [
          { transform: 'scale(.3)', opacity: 0 },
          { transform: 'scale(1)', opacity: 0.96, offset: 0.18 },
          { transform: 'translate(-9px, 16px) rotate(' + turn + 'deg) scale(.05)', opacity: 0 },
        ],
        { duration: star ? 650 : 450, easing: 'ease-out' },
      )
      flight.onfinish = () => fleck.remove()
    }
    target.addEventListener('pointermove', draw)
    return () => {
      target.removeEventListener('pointermove', draw)
      layer.replaceChildren()
    }
  }, [container, enabled])
}
