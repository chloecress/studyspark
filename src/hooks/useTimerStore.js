import { useEffect, useRef, useState, useCallback } from 'react'

export const MODES = {
  focus:  { label: 'Focus',       minutes: 25 },
  short:  { label: 'Short Break', minutes: 5  },
  long:   { label: 'Long Break',  minutes: 15 },
}

export const SUBJECTS = ['Biology', 'Computer', 'Math', 'Chemistry', 'History']

export function formatTime(s) {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0')
}

/** Tiny beep using the Web Audio API — no asset needed. */
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = 880
    gain.gain.setValueAtTime(0.001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)
    osc.connect(gain).connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.65)
  } catch {
    return null;
  }
}

export function useTimerStore() {
  const [mode, setMode] = useState('focus')           // 'focus' | 'short' | 'long'
  const [subject, setSubject] = useState('Biology')
  const [soundOn, setSoundOn] = useState(true)
  const [autoAdvance, setAutoAdvance] = useState(true)
  const [remaining, setRemaining] = useState(MODES.focus.minutes * 60)
  const [running, setRunning] = useState(false)
  const [completedSessions, setCompletedSessions] = useState(0)

  const intervalRef = useRef(null)

  // Tick
  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(intervalRef.current)
          setRunning(false)
          if (soundOn) beep()

          // Auto-advance: focus -> break -> focus
          if (autoAdvance) {
            setMode((prev) => {
              const next = prev === 'focus' ? 'short' : 'focus'
              setRemaining(MODES[next].minutes * 60)
              return next
            })
          } else {
            setRemaining(0)
          }
          setCompletedSessions((c) => (mode === 'focus' ? c + 1 : c))
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [running, soundOn, autoAdvance, mode])

  const start = useCallback(() => setRunning(true), [])
  const pause = useCallback(() => setRunning(false), [])
  const toggle = useCallback(() => setRunning((r) => !r), [])

  const reset = useCallback((minutes) => {
    setRunning(false)
    setRemaining((minutes ?? MODES[mode].minutes) * 60)
  }, [mode])

  const changeMode = useCallback((nextMode) => {
    setMode(nextMode)
    setRunning(false)
    setRemaining(MODES[nextMode].minutes * 60)
  }, [])

  const status =
    remaining === 0 && !running
      ? 'done'
      : running
      ? 'running'
      : remaining === MODES[mode].minutes * 60
      ? 'idle'
      : 'paused'

  return {
    // state
    mode, subject, soundOn, autoAdvance, remaining, running, status, completedSessions,
    // setters
    setSubject, setSoundOn, setAutoAdvance,
    // actions
    start, pause, toggle, reset, changeMode,
  }
}