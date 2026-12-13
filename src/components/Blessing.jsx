export default function Blessing({ blessing }) {
  return (
    <section className="sec" id="bendicion">
      <div className="fl">✧ ❦ ♡ ❧ ✧</div>
      <h2 className="script">{blessing.title}</h2>
      <div className="divider"></div>
      <div className="parents">
        <div className="parentsCol">
          <div className="k">{blessing.brideParentsLabel}</div>
          {blessing.brideParents.map((name) => (
            <p key={name}>{name}</p>
          ))}
        </div>
        <div className="parentsCol">
          <div className="k">{blessing.groomParentsLabel}</div>
          {blessing.groomParents.map((name) => (
            <p key={name}>{name}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
