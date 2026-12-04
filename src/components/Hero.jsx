import { useEffect, useRef } from 'react'

const letters = ['M', 'A', 'R', 'E', 'A']

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      el.style.setProperty(
        '--scroll',
        `${Math.min(window.scrollY, 1200)}px`,
      )
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-stage">
        <div className="hero-float hero-float--a">
          <div className="hero-parallax" style={{ '--speed': 0.06 }}>
            <img
              src="/img/palm-beach.jpg"
              alt="Palmeras inclinadas sobre la arena de una playa"
              width="900"
              height="1200"
              fetchpriority="high"
            />
          </div>
        </div>

        <div className="hero-float hero-float--b">
          <div className="hero-parallax" style={{ '--speed': 0.1 }}>
            <img
              src="/img/yoga.jpg"
              alt="Silueta de una persona en postura de yoga frente al mar al atardecer"
              width="900"
              height="1125"
            />
          </div>
        </div>

        <div className="hero-float hero-float--c">
          <div className="hero-parallax" style={{ '--speed': 0.14 }}>
            <img
              src="/img/leaves.jpg"
              alt="Hojas verdes tropicales"
              width="800"
              height="800"
            />
          </div>
        </div>

        <h1 className="hero-title" aria-label="MAREA">
          {letters.map((letter, index) => (
            <span
              className="hero-letter"
              style={{ '--i': index }}
              aria-hidden="true"
              key={`${letter}-${index}`}
            >
              <span>{letter}</span>
            </span>
          ))}
        </h1>
      </div>

      <div className="hero-foot container">
        <p>
          Seis fines de semana al año en una casa frente al Pacífico. Surf al
          amanecer, comida de la costa y noches sin pantallas. Doce cupos por
          retiro, nada más.
        </p>
        <ul className="hero-meta">
          <li>Olón · Santa Elena</li>
          <li>2 h desde Guayaquil</li>
          <li>Temporada 2027</li>
        </ul>
      </div>
    </section>
  )
}
