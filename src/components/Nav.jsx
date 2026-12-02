import { useEffect, useRef, useState } from 'react'
import { navLinks, site } from '../data.js'
import { ArrowUpRight, Close, Menu } from './Icons.jsx'

export default function Nav({ count }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
        <a className="brand" href="#top" aria-label="MAREA, ir al inicio">
          —{site.brand}
        </a>

        <nav className="nav-pill" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-book" href="#reserva">
            Reservar
            <span
              className={`nav-count${count ? ' is-bumped' : ''}`}
              key={count}
              aria-label={`${count} cupos apartados`}
            >
              {count}
            </span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label="Abrir menú"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </header>

      {open && (
        <div
          className="menu-sheet"
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
        >
          <div className="menu-sheet-top">
            <a className="brand" href="#top" onClick={() => setOpen(false)}>
              —{site.brand}
            </a>
            <button
              type="button"
              className="menu-close"
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
              ref={closeRef}
            >
              <Close />
            </button>
          </div>

          <nav className="menu-links" aria-label="Navegación móvil">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
                <ArrowUpRight size={26} />
              </a>
            ))}
          </nav>

          <div className="menu-sheet-foot">
            <span>{site.location}</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      )}
    </>
  )
}
