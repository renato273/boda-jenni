export default function Events({ ceremony, reception }) {
  const items = [ceremony, reception]

  return (
    <section className="sec" id="dia">
      <div className="k">Nuestro gran día</div>
      <h2 className="script">Ceremonia &amp; celebración</h2>
      <div className="divider"></div>
      <div className="events">
        {items.map((event) => (
          <article className="event" key={event.title}>
            <div className="icon">{event.icon}</div>
            <h3>{event.title}</h3>
            <p>
              <b>{event.place}</b>
            </p>
            <p>{event.address}</p>
            <p>{event.time}</p>
            <a className="btn" href={event.maps} target="_blank" rel="noopener noreferrer">
              VER UBICACIÓN
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
