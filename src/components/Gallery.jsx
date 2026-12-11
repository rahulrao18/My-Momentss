import { useCallback, useEffect, useState } from 'react'
import { photos } from '../data/photos'
import { useReveal } from '../hooks'

export default function Gallery() {
  const [active, setActive] = useState(null)
  const ref = useReveal()

  const close = useCallback(() => setActive(null), [])
  const step = useCallback(
    (d) => setActive((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [],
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

  return (
    <section className="gallery-section" id="gallery">
      <h2 className="section-title">Some of my work</h2>
      <div className="gallery reveal" ref={ref}>
        {photos.map((p, i) => (
          <button
            key={p.src}
            className="tile"
            style={{ '--i': i % 8 }}
            onClick={() => setActive(i)}
            aria-label={`Open ${p.alt}`}
          >
            <img src={p.src} alt={p.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {active !== null && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <button className="lb-btn lb-close" onClick={close} aria-label="Close">✕</button>
          <button
            className="lb-btn lb-prev"
            onClick={(e) => { e.stopPropagation(); step(-1) }}
            aria-label="Previous"
          >‹</button>
          <img
            key={photos[active].src}
            src={photos[active].src}
            alt={photos[active].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lb-btn lb-next"
            onClick={(e) => { e.stopPropagation(); step(1) }}
            aria-label="Next"
          >›</button>
        </div>
      )}
    </section>
  )
}
