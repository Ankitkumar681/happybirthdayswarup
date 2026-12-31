import { useEffect, useState } from 'react'
import './Extras.css'

const COLORS = ['#ff6b6b', '#ffc93c', '#2ec4b6', '#4d96ff', '#9b5de5']

export default function Extras() {
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    const burst = (e) => {
      const id = e.timeStamp
      setBursts((b) => [...b, { id, x: e.clientX, y: e.clientY }])
      setTimeout(() => setBursts((b) => b.filter((s) => s.id !== id)), 800)
    }
    window.addEventListener('pointerdown', burst)
    return () => window.removeEventListener('pointerdown', burst)
  }, [])

  return (
    <>
      <div className="bunting" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <i key={i} style={{ background: COLORS[i % 5], animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>

      <div className="parade" aria-hidden="true">🚂🧸🎁🎂🦁🐘🎈</div>

      {bursts.map((s) => (
        <div key={s.id} className="burst" style={{ left: s.x, top: s.y }} aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} style={{ '--angle': `${i * 45}deg`, color: COLORS[i % 5] }}>★</span>
          ))}
        </div>
      ))}
    </>
  )
}