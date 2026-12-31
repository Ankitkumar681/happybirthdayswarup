import { useEffect, useState } from 'react'

// [pitch in Hz, length in beats]
const TUNE = [
  [392, .75], [392, .25], [440, 1], [392, 1], [523, 1], [494, 2],
  [392, .75], [392, .25], [440, 1], [392, 1], [587, 1], [523, 2],
  [392, .75], [392, .25], [784, 1], [659, 1], [523, 1], [494, 1], [440, 2],
  [698, .75], [698, .25], [659, 1], [523, 1], [587, 1], [523, 2],
]
const BEAT = 0.5 // seconds, smaller = faster

export default function Music() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    ctx.resume()
    let timer

    const play = () => {
      let t = ctx.currentTime + 0.1
      for (const [freq, beats] of TUNE) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.value = freq
        gain.gain.setValueAtTime(0.2, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + beats * BEAT)
        osc.connect(gain).connect(ctx.destination)
        osc.start(t)
        osc.stop(t + beats * BEAT)
        t += beats * BEAT
      }
      timer = setTimeout(play, (t - ctx.currentTime + 1) * 1000)
    }
    play()

    return () => {
      clearTimeout(timer)
      ctx.close()
    }
  }, [playing])

  return (
    <button
      className="btn"
      style={{ position: 'fixed', right: 16, bottom: 80, zIndex: 8, border: 0, cursor: 'pointer' }}
      onClick={() => setPlaying(!playing)}
    >
      {playing ? '🔇 Stop music' : '🎵 Play music'}
    </button>
  )
}