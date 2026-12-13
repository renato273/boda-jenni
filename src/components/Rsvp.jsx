export default function Rsvp({ rsvp }) {
  return (
    <section className="sec" id="confirmacion">
      <div className="rsvp">
        <div className="k">Tu presencia es lo más importante ♡</div>
        <h2 className="script">Confirma tu asistencia</h2>
        <div className="divider"></div>
        <p className="bodyText">{rsvp.message}</p>
        <a className="btn" href={rsvp.whatsapp} target="_blank" rel="noopener noreferrer">
          CONFIRMAR AQUÍ · WHATSAPP
        </a>
      </div>
    </section>
  )
}
