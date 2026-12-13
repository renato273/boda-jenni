export default function Footer({ wedding }) {
  return (
    <footer>
      <div className="fl">✧ ❦ ♡ ❧ ✧</div>
      <h2 className="script">Te esperamos!!</h2>
      <div style={{ letterSpacing: 4, color: '#738d94', fontSize: 12 }}>
        {wedding.date.display}
      </div>
      <p>
        Con mucho cariño,
        <br />
        <b>{wedding.couple.initials}</b>
      </p>
      <div className="fl">✧ ♡ ✧</div>
    </footer>
  )
}
