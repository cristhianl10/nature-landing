import { useEffect, useRef, useState } from 'react'
import { site } from '../data.js'
import { ArrowRight, Close } from './Icons.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const legalCopy = {
  Privacidad: {
    title: 'Privacidad',
    body: 'MAREA es una marca demo. Este sitio no recoge ni envía datos reales: el formulario de reserva y el boletín funcionan solo en tu navegador y se borran al recargar.',
  },
  Términos: {
    title: 'Términos',
    body: 'Los retiros, fechas, precios y testimonios de este sitio son ilustrativos. No existe una casa en Olón ni un negocio detrás de esta landing; es una pieza de portafolio.',
  },
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [legal, setLegal] = useState(null)
  const legalCloseRef = useRef(null)

  useEffect(() => {
    if (!legal) return
    legalCloseRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') setLegal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [legal])

  const subscribe = (event) => {
    event.preventDefault()
    if (!emailPattern.test(email.trim())) {
      setError('Escribe un correo válido.')
      return
    }
    setError('')
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="footer dark">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-news">
            <h3>Rituales en tu correo.</h3>
            <p>
              Fechas nuevas, cupos que se abren y alguna receta de la costa. Una
              vez al mes, sin relleno.
            </p>

            {subscribed ? (
              <p className="news-success" role="status">
                Gracias. Te avisamos cuando abramos fechas.
              </p>
            ) : (
              <form className="news-form" onSubmit={subscribe} noValidate>
                <label className="visually-hidden" htmlFor="newsletter-email">
                  Tu correo
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setError('')
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                />
                <button type="submit" aria-label="Suscribirme al boletín">
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
            {error && (
              <p className="news-error" id="newsletter-error">
                {error}
              </p>
            )}
          </div>

          <div className="footer-links">
            <div>
              <h4>Explorar</h4>
              <ul>
                <li>
                  <a href="#retiros">Retiros</a>
                </li>
                <li>
                  <a href="#casa">La casa</a>
                </li>
                <li>
                  <a href="#testimonios">Después del mar</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Hablar</h4>
              <ul>
                <li>
                  <a href="#reserva">Reservar cupo</a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <a href={site.instagram} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2027 {site.brand} · {site.location} · Ecuador</p>
          <div className="footer-legal">
            <button type="button" onClick={() => setLegal('Privacidad')}>
              Privacidad
            </button>
            <button type="button" onClick={() => setLegal('Términos')}>
              Términos
            </button>
          </div>
          <p className="footer-demo">
            Marca demo · Precios y testimonios ilustrativos
          </p>
        </div>
      </div>

      {legal && (
        <div
          className="legal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLegal(null)
          }}
        >
          <div
            className="legal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-title"
          >
            <button
              type="button"
              className="legal-close"
              aria-label="Cerrar"
              onClick={() => setLegal(null)}
              ref={legalCloseRef}
            >
              <Close size={18} />
            </button>
            <h4 id="legal-title">{legalCopy[legal].title}</h4>
            <p>{legalCopy[legal].body}</p>
            <button
              type="button"
              className="btn btn--forest"
              onClick={() => setLegal(null)}
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </footer>
  )
}
