import Reveal from './Reveal.jsx'
import { houseFacts, testimonials } from '../data.js'

export function Manifesto() {
  return (
    <section className="section manifesto" id="manifiesto" aria-labelledby="manifiesto-title">
      <div className="container">
        <div className="manifesto-grid">
          <Reveal>
            <h2 className="manifesto-title" id="manifiesto-title">
              Menos
              <br />
              ruido.
              <br />
              Más mar.
            </h2>
          </Reveal>
          <Reveal className="manifesto-body" delay={120}>
            <p>
              MAREA es una casa frente al Pacífico en Olón, a dos horas de
              Guayaquil. Abrimos pocas veces al año: seis fines de semana, doce
              cupos, nada más.
            </p>
            <p>
              Vienes a soltar el teléfono, comer lo que da la costa y dormir con
              el ruido del mar. Lo demás lo pone el lugar.
            </p>
          </Reveal>
        </div>
        <Reveal className="manifesto-note" delay={200}>
          No hay televisores. Hay hamacas.
        </Reveal>
      </div>
    </section>
  )
}

export function Casa() {
  return (
    <section className="section casa dark" id="casa" aria-labelledby="casa-title">
      <div className="container">
        <Reveal>
          <h2 className="casa-title" id="casa-title">
            La casa
          </h2>
        </Reveal>

        <div className="casa-grid">
          <Reveal className="casa-media">
            <img
              className="casa-img-main"
              src="/img/house.jpg"
              alt="Casa blanca con piscina rodeada de vegetación tropical"
              width="1600"
              height="2000"
              loading="lazy"
            />
            <img
              className="casa-img-second"
              src="/img/massage.jpg"
              alt="Masaje con aceites sobre una camilla"
              width="800"
              height="800"
              loading="lazy"
            />
          </Reveal>

          <Reveal className="casa-body" delay={140}>
            <p>
              Cuatro habitaciones, una piscina de agua salada y una cocina que
              cocina lo que llega del mar. La casa está a cinco minutos
              caminando de la playa y a veinte del pueblo.
            </p>
            <p>
              Cada retiro incluye alojamiento, todas las comidas y las clases
              del tema que vengas a trabajar. Llegas, dejas las llaves y el
              resto lo decide la marea.
            </p>

            <ul className="casa-facts">
              {houseFacts.map((fact) => (
                <li key={fact.label}>
                  {fact.label}
                  <span>{fact.value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section
      className="section testimonios"
      id="testimonios"
      aria-labelledby="testimonios-title"
    >
      <div className="container">
        <Reveal>
          <h2 className="testimonios-title" id="testimonios-title">
            Después del mar
          </h2>
        </Reveal>

        <div className="quotes">
          {testimonials.map((item, index) => (
            <Reveal
              as="blockquote"
              className="quote"
              delay={index * 90}
              key={item.name}
            >
              <p>“{item.quote}”</p>
              <footer>
                {item.name} <span>· {item.city}</span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
