import { useCallback, useEffect, useState } from 'react'
import { photos } from '../data/photos'
import { useReveal } from '../hooks'

// [columns, rows] spans, cycled to give the grid an editorial rhythm.
const SPANS = [[1, 3], [1, 2], [2, 2], [1, 3], [1, 2], [1, 2], [2, 3], [1, 2], [1, 3], [1, 2]]
const TILT_VARS = ['--rx', '--ry', '--px', '--py']

function Tile({ photo, index, span, shown, onOpen }) {
  const onMove = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`)
    el.style.setProperty('--px', `${(x * -14).toFixed(1)}px`)
    el.style.setProperty('--py', `${(y * -14).toFixed(1)}px`)
  }
  const onLeave = (e) => TILT_VARS.forEach((p) => e.currentTarget.style.removeProperty(p))

  return (
    <button
      onClick={onOpen}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-label={`Open ${photo.title}`}
      style={{
        gridColumn: `span ${span[0]}`,
        gridRow: `span ${span[1]}`,
        animationDelay: `${Math.min(index, 12) * 60}ms`,
      }}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl border-0 bg-[#151326] p-0 text-left text-white transition-[transform,box-shadow] duration-150 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:z-10 hover:shadow-[0_30px_60px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:rounded-[20px] ${
        shown ? 'animate-tilein' : 'opacity-0'
      }`}
    >
      <img
        src={photo.thumb}
        alt={photo.title}
        loading="lazy"
        decoding="async"
        className="absolute -inset-[18px] h-[calc(100%+36px)] w-[calc(100%+36px)] max-w-none object-cover saturate-90 transition-[transform,filter] duration-700 ease-out-expo [transform:translate(var(--px,0),var(--py,0))_scale(1.02)] group-hover:saturate-115 group-hover:[transform:translate(var(--px,0),var(--py,0))_scale(1.12)]"
      />
      <span className="absolute inset-0 bg-linear-to-t from-[rgba(8,6,18,0.85)] to-transparent to-55% opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span className="absolute top-3.5 left-4 z-[2] rounded-full bg-[rgba(8,6,18,0.45)] px-2.5 py-1 text-xs font-semibold tracking-[0.15em] backdrop-blur-sm">
        {photo.id}
      </span>
      <strong className="absolute right-15 bottom-4 left-4.5 z-[2] translate-y-3.5 text-[1.05rem] leading-snug font-semibold opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-sm:hidden">
        {photo.title}
      </strong>
      <span className="absolute right-3.5 bottom-3.5 z-[2] grid size-9 scale-0 -rotate-45 place-items-center rounded-full bg-white text-base text-[#111] transition-transform duration-500 ease-out-expo group-hover:scale-100 group-hover:rotate-0 group-focus-visible:scale-100 group-focus-visible:rotate-0 max-sm:hidden">
        ↗
      </span>
    </button>
  )
}

const lbBtn =
  'absolute size-12 cursor-pointer rounded-full border border-line bg-glass text-2xl text-white transition-all duration-300 hover:scale-110 hover:bg-accent'

export default function Gallery() {
  const [active, setActive] = useState(null)
  const [ref, visible] = useReveal()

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

  const current = active !== null ? photos[active] : null

  return (
    <section id="gallery" className="mx-auto max-w-330 px-4 pt-15 pb-25 sm:px-[4vw]">
      <div className="mb-10">
        <p className="mb-1 text-xs uppercase tracking-[0.3em] text-accent">Selected work</p>
        <h2 className="text-[clamp(2rem,5vw,3.4rem)] leading-tight font-bold tracking-tight">
          Some of my work
        </h2>
      </div>

      <div
        ref={ref}
        className="grid auto-rows-[100px] grid-cols-2 grid-flow-dense gap-2.5 [perspective:1200px] sm:auto-rows-[130px] sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
      >
        {photos.map((p, i) => (
          <Tile
            key={p.src}
            photo={p}
            index={i}
            span={SPANS[i % SPANS.length]}
            shown={visible}
            onOpen={() => setActive(i)}
          />
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-100 flex animate-fadein cursor-zoom-out items-center justify-center bg-[rgba(5,4,12,0.94)] backdrop-blur-md"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button className={`${lbBtn} top-6 right-6 text-lg`} onClick={close} aria-label="Close">✕</button>
          <button className={`${lbBtn} left-2 sm:left-6`} onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous">‹</button>
          <figure
            key={current.src}
            onClick={(e) => e.stopPropagation()}
            className="flex animate-zoomin cursor-default flex-col items-center gap-3.5"
          >
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[78vh] max-w-[88vw] rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            />
            <figcaption className="flex flex-wrap items-baseline justify-center gap-4.5 text-sm text-muted">
              <span className="text-xs tracking-[0.15em]">
                {current.id} / {String(photos.length).padStart(2, '0')}
              </span>
              <strong className="text-lg font-semibold text-white">{current.title}</strong>
            </figcaption>
          </figure>
          <button className={`${lbBtn} right-2 sm:right-6`} onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next">›</button>
        </div>
      )}
    </section>
  )
}
