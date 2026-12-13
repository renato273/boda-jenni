export default function SongCard({ song, onPlay }) {
  return (
    <section className="sec" style={{ paddingTop: 16 }}>
      <div className="music">
        <div className="musicTitle">Nuestra canción ♡</div>
        <div className="musicSub">
          <b>{song.title}</b> — {song.artist}
        </div>
        <button type="button" onClick={onPlay}>
          ▶ ESCUCHAR
        </button>
        <a href={song.youtube} target="_blank" rel="noopener noreferrer">
          ABRIR EN YOUTUBE
        </a>
      </div>
    </section>
  )
}
