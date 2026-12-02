import { useEffect, useRef, useState } from 'react'
import { site } from '../data.js'
import { ArrowUpRight, Close } from './Icons.jsx'

export default function DemoPill() {
  const [open, setOpen] = useState(false)
  const [atFooter, setAtFooter] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    const target = document.querySelector('.footer-bottom')
    if (!target) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setAtFooter(entry.isIntersecting)
        if (entry.isIntersecting) setOpen(false)
      },
      { rootMargin: '0px 0px -8px 0px' },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onClick = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  return (
    <div className={`demo${atFooter ? ' demo--hidden' : ''}`} ref={wrapRef}>
      {open && (
        <div className="demo-panel" id="demo-panel" role="dialog" aria-label="Sobre esta demo">
          <button
            type="button"
            className="demo-close"
            aria-label="Cerrar"
            onClick={() => setOpen(false)}
          >
            <Close size={16} />
          </button>
          <span className="demo-label">Demo</span>
          <h4>Esta web puede ser tuya.</h4>
          <p>
            MAREA es una marca ficticia. Si tienes un retiro, un spa o una casa
            de playa, adapto esta landing a tu marca y la dejo lista para
            recibir reservas.
          </p>
          <a
            className="demo-link"
            href={site.github}
            target="_blank"
            rel="noreferrer"
          >
            Pídeme la tuya
            <ArrowUpRight size={16} />
          </a>
        </div>
      )}

      <button
        type="button"
        className="demo-pill"
        aria-expanded={open}
        aria-controls="demo-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="demo-dot" aria-hidden="true" />
        Demo · Pide la tuya
      </button>
    </div>
  )
}
