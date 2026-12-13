import { forwardRef, useImperativeHandle, useRef, useState } from 'react'

const MusicPlayer = forwardRef(function MusicPlayer({ song }, ref) {
  const audioRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)

  const play = () => {
    const audio = audioRef.current
    setVisible(true)
    if (!audio) return
    const result = audio.play()
    if (result && typeof result.then === 'function') {
      result.then(() => setPlaying(true)).catch(() => {})
    }
  }

  const pause = () => {
    audioRef.current?.pause()
    setPlaying(false)
  }

  const toggle = () => {
    if (playing) pause()
    else play()
  }

  useImperativeHandle(ref, () => ({ play, pause, toggle }), [playing])

  return (
    <div className={`player ${visible ? 'show' : ''}`} aria-live="polite">
      <div className="phead">
        <span>
          ♡ {song.title} — {song.artist}
        </span>
        <button
          type="button"
          onClick={() => {
            pause()
            setVisible(false)
          }}
          aria-label="Cerrar reproductor"
        >
          ×
        </button>
      </div>
      {missing ? (
        <p className="perr">
          Coloca <b>perfect.mp3</b> en <code>public/music/</code> para escuchar la canción.
        </p>
      ) : (
        <audio
          ref={audioRef}
          src={song.src}
          controls
          loop
          preload="auto"
          style={{ display: 'block', width: '100%', height: 54 }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setMissing(true)}
        />
      )}
    </div>
  )
})

export default MusicPlayer
