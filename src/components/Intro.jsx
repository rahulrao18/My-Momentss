import { useReveal } from '../hooks'

export default function Intro() {
  const ref = useReveal()
  return (
    <>
      <section className="hero" id="top">
        <p className="eyebrow">Photography Portfolio</p>
        <h1>My Moments</h1>
        <p className="hero-text">
          Welcome to my page where I post my own clicked pictures to show my
          photography skills to everyone who appreciates art.
        </p>
        <a className="btn" href="#gallery">View my work</a>
        <a className="scroll-hint" href="#about" aria-label="Scroll down">↓</a>
      </section>

      <section className="about reveal" id="about" ref={ref}>
        <div className="card">
          <h2><span className="accent">Art</span></h2>
          <p>
            Art is often considered the process or product of deliberately
            arranging elements in a way that appeals to the senses or emotions.
            It encompasses a diverse range of human activities, creations and
            ways of expression, including music, literature, film, sculpture,
            painting and photography.
          </p>
        </div>
        <div className="card">
          <h2><span className="accent">Art Photography</span></h2>
          <p>
            Art photography is created in line with the vision of the
            photographer as artist, using photography as a medium for creative
            expression. It presents the vision of the artist behind the camera
            rather than the objective reality of whatever subject the camera is
            pointed at.
          </p>
        </div>
      </section>
    </>
  )
}
