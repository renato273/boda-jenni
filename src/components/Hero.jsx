export default function Hero({ wedding, photo }) {
  const { couple, date } = wedding
  return (
    <section className="hero" id="inicio">
      {photo ? (
        <img src={photo} alt={`${couple.groom} y ${couple.bride}`} />
      ) : (
        <div className="heroSk sk" aria-hidden="true" />
      )}
      <div className="heroText">
        <div className="mono">{couple.initials}</div>
        <h1>
          {couple.groom} <span>&amp;</span> {couple.bride}
        </h1>
        <div className="heroDate">{date.display}</div>
        <div className="heroPlace">♡ {date.place} ♡</div>
      </div>
    </section>
  )
}
