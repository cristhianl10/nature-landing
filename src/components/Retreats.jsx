import Reveal from './Reveal.jsx'
import { retreats } from '../data.js'
import { ArrowRight, ArrowUpRight, Check } from './Icons.jsx'

export default function Retreats({ onAdd, selectedIds }) {
  return (
    <section
      className="section retreats"
      id="retiros"
      aria-labelledby="retiros-title"
    >
      <div className="container">
        <div className="retreats-head">
          <Reveal>
            <h2 className="retreats-title" id="retiros-title">
              Retiros
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <a className="round-cta" href="#reserva">
              <span>Reservar</span>
              <ArrowUpRight size={22} />
            </a>
          </Reveal>
        </div>

        <Reveal className="retreats-intro" delay={120}>
          <p>
            Seis fines de semana al año, doce cupos por retiro. Todo incluido:
            casa, comidas, clases y la sal que traigas puesta.
          </p>
        </Reveal>

        <div className="retreat-grid">
          {retreats.map((retreat, index) => {
            const added = selectedIds.includes(retreat.id)
            const low = retreat.spots <= 4

            return (
              <Reveal
                as="article"
                className="retreat-card"
                delay={(index % 3) * 80}
                key={retreat.id}
              >
                <div className="card-media">
                  <span className="card-tag">{retreat.tag}</span>
                  <img
                    src={retreat.img}
                    alt={retreat.alt}
                    width="1000"
                    height="1250"
                    loading="lazy"
                  />
                  <div className="card-overlay">
                    <button
                      type="button"
                      className={`card-add${added ? ' is-added' : ''}`}
                      onClick={() => onAdd(retreat.id)}
                      aria-label={
                        added
                          ? `${retreat.name} ya está apartado`
                          : `Reservar cupo en ${retreat.name}`
                      }
                    >
                      {added ? (
                        <>
                          Apartado <Check size={16} />
                        </>
                      ) : (
                        <>
                          Reservar cupo <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="card-body">
                  <h3 className="card-title">{retreat.name}</h3>
                  <div className="card-meta">
                    <span>{retreat.dates}</span>
                    <span className="card-price">
                      ${retreat.price}{' '}
                      <span>· por persona</span>
                    </span>
                  </div>
                  <div className="card-meta">
                    <span>{retreat.nights}</span>
                    <span className={`card-spots${low ? ' card-spots--low' : ''}`}>
                      {low ? `Últimos ${retreat.spots} cupos` : `Quedan ${retreat.spots} cupos`}
                    </span>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
