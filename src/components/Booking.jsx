import { useEffect, useMemo, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import { retreats, site } from '../data.js'
import { ArrowRight, Check, Close } from './Icons.jsx'

const emptyForm = { name: '', email: '', retreat: '', notes: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Booking({ selected, onRemove, onBooked }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)
  const successRef = useRef(null)

  const selectedRetreats = useMemo(
    () =>
      selected
        .map((id) => retreats.find((retreat) => retreat.id === id))
        .filter(Boolean),
    [selected],
  )

  useEffect(() => {
    if (selectedRetreats.length) {
      setForm((current) =>
        current.retreat
          ? current
          : { ...current, retreat: selectedRetreats[0].id },
      )
    }
  }, [selectedRetreats])

  useEffect(() => {
    if (submitted) successRef.current?.focus()
  }, [submitted])

  const update = (field) => (event) => {
    const value = event.target.value
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Escribe tu nombre.'
    }
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Escribe un correo válido.'
    }
    if (!form.retreat) {
      nextErrors.retreat = 'Elige un retiro.'
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    const booked = retreats.find((retreat) => retreat.id === form.retreat)
    if (!booked) return
    setSubmitted({
      name: form.name.trim(),
      email: form.email.trim(),
      retreat: booked,
    })
    onBooked(booked.id)
    setForm(emptyForm)
    setErrors({})
  }

  const reset = () => {
    setSubmitted(null)
    setForm(emptyForm)
  }

  return (
    <section
      className="section reserva"
      id="reserva"
      aria-labelledby="reserva-title"
    >
      <div className="container">
        <div className="reserva-grid">
          <div className="reserva-info">
            <Reveal>
              <h2 className="reserva-title" id="reserva-title">
                Reserva
                <br />
                tu cupo
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p>
                Elige un retiro, déjanos tus datos y te escribimos por WhatsApp
                para confirmar disponibilidad y forma de pago. Sin tarjeta, sin
                prisa.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="chips" aria-live="polite">
                {selectedRetreats.length ? (
                  selectedRetreats.map((retreat) => (
                    <span className="chip" key={retreat.id}>
                      {retreat.name} · {retreat.dates}
                      <button
                        type="button"
                        onClick={() => onRemove(retreat.id)}
                        aria-label={`Quitar ${retreat.name} de la reserva`}
                      >
                        <Close size={14} />
                      </button>
                    </span>
                  ))
                ) : (
                  <span className="chips-empty">
                    Aún no has apartado ningún cupo.
                  </span>
                )}
              </div>
            </Reveal>

            <Reveal className="reserva-contact" delay={220}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span>{site.location}</span>
              <span className="reserva-hours">{site.hours}</span>
            </Reveal>
          </div>

          <Reveal className="form-panel" delay={120}>
            {submitted ? (
              <div
                className="form-success"
                ref={successRef}
                tabIndex={-1}
                role="status"
              >
                <span className="success-icon">
                  <Check size={26} />
                </span>
                <h3>Listo, {submitted.name}.</h3>
                <p>
                  Apartamos tu cupo en{' '}
                  <strong>{submitted.retreat.name}</strong> (
                  {submitted.retreat.dates}). Te escribimos a{' '}
                  <strong>{submitted.email}</strong> en menos de 24 horas para
                  confirmar el pago.
                </p>
                <button type="button" className="btn btn--forest" onClick={reset}>
                  Hacer otra reserva
                  <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="field field--full">
                    <label htmlFor="booking-name">Nombre</label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Cómo te llamas"
                      value={form.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                    />
                    {errors.name && (
                      <span className="field-error" id="error-name">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="field field--full">
                    <label htmlFor="booking-email">Correo</label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="tu@correo.com"
                      value={form.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'error-email' : undefined
                      }
                    />
                    {errors.email && (
                      <span className="field-error" id="error-email">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="field field--full">
                    <label htmlFor="booking-retreat">Retiro</label>
                    <select
                      id="booking-retreat"
                      name="retreat"
                      value={form.retreat}
                      onChange={update('retreat')}
                      aria-invalid={Boolean(errors.retreat)}
                      aria-describedby={
                        errors.retreat ? 'error-retreat' : undefined
                      }
                    >
                      <option value="">Elige un retiro</option>
                      {retreats.map((retreat) => (
                        <option value={retreat.id} key={retreat.id}>
                          {retreat.name} · {retreat.dates} · ${retreat.price}
                        </option>
                      ))}
                    </select>
                    {errors.retreat && (
                      <span className="field-error" id="error-retreat">
                        {errors.retreat}
                      </span>
                    )}
                  </div>

                  <div className="field field--full">
                    <label htmlFor="booking-notes">
                      Algo que debamos saber <span>(opcional)</span>
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows="3"
                      placeholder="Alergias, dieta, si vienes con alguien…"
                      value={form.notes}
                      onChange={update('notes')}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn--forest form-submit">
                  Apartar cupo
                  <ArrowRight size={16} />
                </button>
                <p className="form-note">
                  Demo · este formulario no envía datos reales
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
