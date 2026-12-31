import { useEffect, useState } from 'react'
import party from './config.js'
import Extras from './Extras.jsx'
import Music from './Music.jsx'

const COLORS = ['#ff6b6b', '#ffc93c', '#2ec4b6', '#4d96ff', '#9b5de5']

function timeLeft() {
  const ms = Math.max(0, new Date(party.date) - Date.now())
  return {
    Days: Math.floor(ms / 864e5),
    Hours: Math.floor(ms / 36e5) % 24,
    Minutes: Math.floor(ms / 6e4) % 60,
    Seconds: Math.floor(ms / 1e3) % 60,
  }
}

function Balloons() {
  const [popped, setPopped] = useState([])
  return (
    <div className="balloons">
      {Array.from({ length: 10 }, (_, i) => (
        <button
          key={i}
          aria-label="Pop balloon"
          className={popped.includes(i) ? 'balloon popped' : 'balloon'}
          style={{
            left: `${i * 10 + 1}%`,
            background: COLORS[i % 5],
            animationDelay: `${-i * 1.7}s`,
            animationDuration: `${11 + (i % 4) * 2}s`,
          }}
          onClick={() => setPopped([...popped, i])}
        />
      ))}
    </div>
  )
}

function Cake() {
  const [blown, setBlown] = useState(false)
  return (
    <section>
      <h2>{blown ? `Happy birthday, ${party.name}!` : 'Tap the cake to blow the candle'}</h2>
      <button className="cake" onClick={() => setBlown(!blown)} aria-label="Blow the candle">
        {!blown && <i className="flame" />}
        <i className="candle" />
        <i className="tier top" />
        <i className="tier bottom" />
      </button>
      {blown &&
        Array.from({ length: 60 }, (_, i) => (
          <i
            key={i}
            className="confetti"
            style={{
              left: `${(i * 37) % 100}%`,
              background: COLORS[i % 5],
              animationDelay: `${(i % 12) / 8}s`,
            }}
          />
        ))}
    </section>
  )
}

function Photo({ file, caption, onOpen }) {
  const [missing, setMissing] = useState(false)
  return (
    <figure onClick={() => !missing && onOpen(file)}>
      {missing ? (
        <div className="empty">Add {file}</div>
      ) : (
        <img src={`/photos/${file}`} alt={caption} onError={() => setMissing(true)} />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
function getTime() {
  const diff = new Date(party.date) - Date.now()
  const ms = Math.abs(diff)
  return {
    started: diff <= 0,
    units: {
      Days: Math.floor(ms / 864e5),
      Hours: Math.floor(ms / 36e5) % 24,
      Minutes: Math.floor(ms / 6e4) % 60,
      Seconds: Math.floor(ms / 1e3) % 60,
    },
  }
}

function Countdown() {
  const [t, setT] = useState(getTime)
  useEffect(() => {
    const id = setInterval(() => setT(getTime()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <>
      <h2>{t.started ? `${party.name} is 1 year old, plus` : 'The birthday starts in'}</h2>
      <div className="timer">
        {Object.entries(t.units).map(([label, value], i) => (
          <div className="block" key={label} style={{ background: COLORS[i] }}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </>
  )
}
export default function App() {
  const [open, setOpen] = useState(null)
  const rsvp = `https://wa.me/${party.whatsapp}?text=${encodeURIComponent(
    `We are coming to ${party.name}'s first birthday!`
  )}`
  return (
    <main>
      <Extras />
      <Music />
      <header>
        <Balloons />
        <div className="one">1</div>
        <h1>{party.name} is turning one!</h1>
        <p>Come celebrate with us. Pop a balloon while you’re here.</p>
      </header>

      <section>
        <Countdown />
      </section>

      <section>
        <h2>Our first year</h2>
        <div className="gallery">
          {party.photos.map((p) => (
            <Photo key={p.file} {...p} onOpen={setOpen} />
          ))}
        </div>
      </section>

      <Cake />

      <section>
        <h2>Join us Celebrating Happy Birthday</h2>
        <p>
          {new Date(party.date).toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}
          <br />
          {/* {party.venue} */}
        </p>
        {/* <a className="btn" href={party.mapLink} target="_blank" rel="noreferrer">Open map</a> */}
        <a className="btn" href={rsvp} target="_blank" rel="noreferrer">RSVP on WhatsApp</a>
      </section>

      {open && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <img src={`/photos/${open}`} alt="" />
        </div>
      )}
    </main>
  )
}
