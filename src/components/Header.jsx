import { useEffect, useState } from 'react'

const links = [
  ['About', '#about'],
  ['Gallery', '#gallery'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex animate-fadedown items-center justify-between px-5 transition-all duration-500 sm:px-[5vw] ${
        scrolled
          ? 'border-b border-line bg-bg/60 py-3 backdrop-blur-lg'
          : 'border-b border-transparent py-5'
      }`}
    >
      <a href="#top" className="text-xl font-bold tracking-wide text-ink no-underline">
        My Moments
      </a>
      <nav className="flex gap-5 sm:gap-7">
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="relative text-[0.95rem] text-muted no-underline transition-colors hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
