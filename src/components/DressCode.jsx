export default function DressCode({ dressCode }) {
  return (
    <section className="sec soft" id="dress">
      <div className="k">Código de vestimenta</div>
      <h2 className="script">{dressCode.title}</h2>
      <div className="divider"></div>
      <div className="dress">
        <p>{dressCode.note}</p>
      </div>
    </section>
  )
}
