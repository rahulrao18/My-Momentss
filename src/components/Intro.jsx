import { useReveal } from '../hooks'

const cards = [
  {
    title: 'Art',
    text: 'Art is often considered the process or product of deliberately arranging elements in a way that appeals to the senses or emotions. It encompasses a diverse range of human activities, creations and ways of expression, including music, literature, film, sculpture, painting and photography.',
  },
  {
    title: 'Art Photography',
    text: 'Art photography is created in line with the vision of the photographer as artist, using photography as a medium for creative expression. It presents the vision of the artist behind the camera rather than the objective reality of whatever subject the camera is pointed at.',
  },
]

export default function Intro() {
  const [ref, visible] = useReveal()
  return (
    <>
      <section
        id="top"
        className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-30 pb-20 text-center"
      >
        <p className="animate-fadeup text-xs uppercase tracking-[0.3em] text-accent [animation-delay:100ms]">
          Photography Portfolio
        </p>
        <h1 className="mt-3 mb-6 animate-title bg-linear-to-r from-white from-20% via-accent via-60% to-accent2 bg-[length:200%_auto] bg-clip-text text-[clamp(3rem,10vw,7rem)] leading-[1.05] font-extrabold text-transparent">
          My Moments
        </h1>
        <p className="mb-9 max-w-xl animate-fadeup text-[clamp(1rem,2vw,1.25rem)] text-muted [animation-delay:400ms]">
          Welcome to my page where I post my own clicked pictures to show my
          photography skills to everyone who appreciates art.
        </p>
        <a
          href="#gallery"
          className="animate-fadeup rounded-full bg-linear-to-br from-accent to-[#ff5f8a] px-9 py-3.5 font-semibold text-white no-underline shadow-[0_10px_30px_rgba(255,106,100,0.35)] transition-all duration-300 [animation-delay:550ms] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(255,106,100,0.5)]"
        >
          View my work
        </a>
        <a
          href="#about"
          aria-label="Scroll down"
          className="absolute bottom-8 animate-hint text-2xl text-muted no-underline"
        >
          ↓
        </a>
      </section>

      <section
        id="about"
        ref={ref}
        className={`mx-auto grid max-w-250 gap-7 px-6 py-20 transition-all duration-1000 ease-out-expo md:grid-cols-2 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border border-line bg-glass p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-accent hover:bg-white/10"
          >
            <h2 className="mb-3 text-2xl font-semibold text-accent">{c.title}</h2>
            <p className="text-muted">{c.text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
