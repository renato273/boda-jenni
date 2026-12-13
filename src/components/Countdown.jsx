import { useCountdown } from '../hooks/useCountdown.js'

const pad = (value, length) => String(value).padStart(length, '0')

export default function Countdown({ verse, targetIso }) {
  const { days, hours, minutes, seconds } = useCountdown(targetIso)

  return (
    <section className="sec soft">
      <div className="fl">✧ ❦ ♡ ❧ ✧</div>
      <p className="verse">“{verse.text}”</p>
      <div className="ref">{verse.ref}</div>
      <div className="divider"></div>
      <div className="k">Falta muy poco para nuestro gran día ♡</div>
      <div className="countBox">
        <div className="count">
          <div className="tm">
            <b>{pad(days, 3)}</b>
            <span>DÍAS</span>
          </div>
          <div className="tm">
            <b>{pad(hours, 2)}</b>
            <span>HORAS</span>
          </div>
          <div className="tm">
            <b>{pad(minutes, 2)}</b>
            <span>MINUTOS</span>
          </div>
          <div className="tm">
            <b>{pad(seconds, 2)}</b>
            <span>SEGUNDOS</span>
          </div>
        </div>
      </div>
    </section>
  )
}
