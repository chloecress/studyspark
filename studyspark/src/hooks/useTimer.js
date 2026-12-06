import { useState, useEffect, useRef } from 'react'

export function useTimer(initialMinutes = 25) {
  const [totalSeconds, setTotalSeconds] = useState(initialMinutes * 60)
  const [remaining, setRemaining] = useState(initialMinutes * 60)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(intervalRef.current)
          setRunning(false)
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [running])

  const start = () => setRunning(true)
  const pause = () => setRunning(false)
  const reset = (minutes = initialMinutes) => {
    setRunning(false)
    setTotalSeconds(minutes * 60)
    setRemaining(minutes * 60)
  }
  const toggle = () => (running ? pause() : start())

  return { totalSeconds, remaining, running, start, pause, reset, toggle, setRemaining }
}

export function formatTime(s) {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0')
}
