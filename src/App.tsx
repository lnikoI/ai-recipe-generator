import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState<'work' | 'break'>('work')
  const intervalRef = useRef<number | null>(null)

  const workTime = 25 * 60
  const breakTime = 5 * 60

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning])

  useEffect(() => {
    if (secondsLeft === 0 && !isRunning) {
      const next = mode === 'work' ? 'break' : 'work'
      setMode(next)
      setSecondsLeft(next === 'work' ? workTime : breakTime)
    }
  }, [secondsLeft, isRunning, mode])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const total = mode === 'work' ? workTime : breakTime
  const progress = ((total - secondsLeft) / total) * 100

  const reset = () => {
    setIsRunning(false)
    setSecondsLeft(mode === 'work' ? workTime : breakTime)
  }

  return (
    <div className="pomodoro">
      <h1>Pomodoro Timer</h1>
      <div className={`mode-badge ${mode}`}>
        {mode === 'work' ? 'Focus Time' : 'Break Time'}
      </div>
      <div className="timer-ring">
        <svg viewBox="0 0 200 200">
          <circle className="ring-bg" cx="100" cy="100" r="90" />
          <circle
            className="ring-progress"
            cx="100"
            cy="100"
            r="90"
            strokeDasharray={2 * Math.PI * 90}
            strokeDashoffset={2 * Math.PI * 90 * (1 - progress / 100)}
          />
        </svg>
        <div className="timer-display">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
      </div>
      <div className="controls">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={reset} className="secondary">
          Reset
        </button>
      </div>
    </div>
  )
}

export default App
