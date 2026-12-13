import { useEffect, useRef, useState } from 'react'

export default function EnvelopeScreen({ initials, onOpen }) {
  const screenRef = useRef(null)
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    document.body.classList.add('locked')
    return () => document.body.classList.remove('locked')
  }, [])

  const handleOpen = () => {
    if (opened) return
    setOpened(true)

    const screen = screenRef.current
    screen?.classList.add('opening')

    // Gesto de usuario: aquí se permite iniciar el audio automáticamente.
    if (onOpen) onOpen()

    window.setTimeout(() => {
      screen?.classList.add('hide')
      document.body.classList.remove('locked')
    }, 900)

    window.setTimeout(() => {
      if (screen) screen.style.display = 'none'
    }, 1700)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleOpen()
    }
  }

  return (
    <div id="envelopeScreen" ref={screenRef}>
      <div
        className="envWrap"
        onClick={handleOpen}
        onKeyDown={onKeyDown}
        role="button"
        tabIndex={0}
        aria-label="Abrir la invitación"
      >
        <div className="envelope">
          <div className="envBody"></div>
          <div className="envCard"></div>
          <div className="envFlapLeft"></div>
          <div className="envFlapRight"></div>
          <div className="envHeart">♡</div>
          <div className="envFlapTop"></div>
        </div>
        <div className="envLabel">{initials}</div>
        <div className="envHint">Toca para abrir</div>
      </div>
    </div>
  )
}
