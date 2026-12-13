import { useRef } from 'react'
import wedding from './wedding.config.js'
import EnvelopeScreen from './components/EnvelopeScreen.jsx'
import NavBar from './components/NavBar.jsx'
import Hero from './components/Hero.jsx'
import Blessing from './components/Blessing.jsx'
import Countdown from './components/Countdown.jsx'
import SongCard from './components/SongCard.jsx'
import Story from './components/Story.jsx'
import Events from './components/Events.jsx'
import DressCode from './components/DressCode.jsx'
import Rsvp from './components/Rsvp.jsx'
import Gift from './components/Gift.jsx'
import Footer from './components/Footer.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'

export default function App() {
  const audioRef = useRef(null)
  const playMusic = () => audioRef.current?.play?.()

  return (
    <>
      <EnvelopeScreen initials={wedding.couple.initials} onOpen={playMusic} />

      <main className="page">
        <NavBar />
        <Hero wedding={wedding} photo={wedding.heroPhoto} />
        <Blessing blessing={wedding.blessing} />
        <Countdown verse={wedding.verse} targetIso={wedding.date.iso} />
        <SongCard song={wedding.song} onPlay={playMusic} />
        <Story captions={wedding.galleryCaptions} photos={wedding.photos} />
        <Events ceremony={wedding.ceremony} reception={wedding.reception} />
        <DressCode dressCode={wedding.dressCode} />
        <Rsvp rsvp={wedding.rsvp} />
        <Gift gift={wedding.gift} />
        <Footer wedding={wedding} />
      </main>

      <MusicPlayer ref={audioRef} song={wedding.song} />
    </>
  )
}
