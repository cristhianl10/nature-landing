import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Retreats from './components/Retreats.jsx'
import Booking from './components/Booking.jsx'
import Footer from './components/Footer.jsx'
import DemoPill from './components/DemoPill.jsx'
import { Casa, Manifesto, Testimonials } from './components/Sections.jsx'
import { retreats } from './data.js'
import { Check } from './components/Icons.jsx'

export default function App() {
  const [selected, setSelected] = useState([])
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3400)
    return () => clearTimeout(timer)
  }, [toast])

  const addRetreat = (id) => {
    const retreat = retreats.find((item) => item.id === id)
    if (!retreat) return

    if (selected.includes(id)) {
      setToast({
        key: Date.now(),
        message: 'Ese cupo ya está apartado',
        link: false,
      })
      return
    }

    setSelected((current) => [...current, id])
    setToast({
      key: Date.now(),
      message: `Cupo apartado · ${retreat.name}`,
      link: true,
    })
  }

  const removeRetreat = (id) => {
    setSelected((current) => current.filter((item) => item !== id))
  }

  const handleBooked = (id) => {
    setSelected((current) => current.filter((item) => item !== id))
  }

  return (
    <>
      <a className="skip" href="#main">
        Saltar al contenido
      </a>

      <div className="noise" aria-hidden="true" />

      <Nav count={selected.length} />

      <main id="main">
        <Hero />
        <Manifesto />
        <Retreats onAdd={addRetreat} selectedIds={selected} />
        <Casa />
        <Testimonials />
        <Booking
          selected={selected}
          onRemove={removeRetreat}
          onBooked={handleBooked}
        />
      </main>

      <Footer />
      <DemoPill />

      <div
        className={`toast${toast ? ' is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast && (
          <div className="toast-inner" key={toast.key}>
            <Check size={16} />
            <span>{toast.message}</span>
            {toast.link && <a href="#reserva">Ver reserva</a>}
          </div>
        )}
      </div>
    </>
  )
}
