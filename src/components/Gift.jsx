export default function Gift({ gift }) {
  return (
    <section className="sec soft" id="regalo">
      <div className="k">Regalo de bodas</div>
      <h2 className="script">{gift.title}</h2>
      <div className="divider"></div>
      <div className="gift">
        <p>{gift.line1}</p>
        <p>{gift.line2}</p>
      </div>
    </section>
  )
}
