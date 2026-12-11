import { useCallback, useEffect, useState } from 'react'
import { photos } from '../data/photos'
import { useReveal } from '../hooks'

// [columns, rows] spans, cycled to give the grid an editorial rhythm.
const SPANS = [[1, 3], [1, 2], [2, 2], [1, 3], [1, 2], [1, 2], [2, 3], [1, 2], [1, 3], [1, 2]]

function Tile({ photo, index, span, onOpen }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    e.currentTarget.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
    e.currentTarget.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`)
    e.currentTarget.style.setProperty('--px', `${(x * -14).toFixed(1)}px`)
    e.currentTarget.style.setProperty('--py', `${(y * -14).toFixed(1)}px`)
  }
  const onLeave = (e) => {
    ;['--rx', '--ry', '--px', '--py'].forEach((p) => e.currentTarget.style.removeProperty(p))
  }
  return (
    <button
      className="tile"
      style={{ '--c': span[0], '--r': span[1], '--d': `${Math.min(index, 12) * 60}ms` }}
      onClick={onOpen}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-label={`Open ${photo.title}`}
    >
      <img src={photo.src} alt={photo.title} loading="lazy" />
      <span className="tile-num">{photo.id}</span>
      <span className="tile-cap">
        <strong>{photo.title}</strong>
      </span>
      <span className="tile-arrow">↗</span>
    </button>
  )
}

export default function Gallery() {
  const [active, setActive] = useState(null)
  const ref = useReveal()

  const shown = photos

  const close = useCallback(() => setActive(null), [])
  const step = useCallback(
    (d) => setActive((i) => (i === null ? i : (i + d + shown.length) % shown.length)),
    [shown.length],
  )

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close, step])

  const current = active !== null ? shown[active] : null

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-head">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">Some of my work</h2>
        </div>
      </div>

      <div className="gallery-wrap reveal" ref={ref}>
        <div className="gallery">
        {shown.map((p, i) => (
          <Tile
            key={p.src}
            photo={p}
            index={i}
            span={SPANS[i % SPANS.length]}
            onOpen={() => setActive(i)}
          />
        ))}
        </div>
      </div>

      {current && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <button className="lb-btn lb-close" onClick={close} aria-label="Close">✕</button>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous">‹</button>
          <figure onClick={(e) => e.stopPropagation()} key={current.src}>
            <img src={current.src} alt={current.title} />
            <figcaption>
              <span>{current.id} / {String(photos.length).padStart(2, '0')}</span>
              <strong>{current.title}</strong>
            </figcaption>
          </figure>
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next">›</button>
        </div>
      )}
    </section>
  )
}
