import { useState } from 'react'
import './App.css'

function App() {
  const [isOn, setIsOn] = useState(false)

  return (
    <main className={`page ${isOn ? 'light-on' : 'light-off'}`}>
      <div className="card">
        <span className="badge">Assignment 3</span>
        <header className="header">
          <h1>Lamp Switch</h1>
          <p className="subtitle">Toggle the lamp on and off</p>
        </header>

        <div className="lamp-wrapper">
          {isOn && <div className="lamp-glow" aria-hidden="true"></div>}
          <svg
            className="lamp-svg"
            viewBox="0 0 200 220"
            role="img"
            aria-label={isOn ? 'Lamp is on' : 'Lamp is off'}
          >
            <line
              x1="100"
              y1="0"
              x2="100"
              y2="44"
              stroke="#64748b"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect
              x="82"
              y="44"
              width="36"
              height="26"
              rx="5"
              fill="#475569"
            />
            <line
              x1="82"
              y1="52"
              x2="118"
              y2="52"
              stroke="#334155"
              strokeWidth="2"
            />
            <line
              x1="82"
              y1="60"
              x2="118"
              y2="60"
              stroke="#334155"
              strokeWidth="2"
            />
            <path
              d="M78 70 C60 86 52 104 52 126 A48 48 0 1 0 148 126 C148 104 140 86 122 70 Z"
              fill={isOn ? '#fde68a' : '#cbd5e1'}
              stroke={isOn ? '#f59e0b' : '#64748b'}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {isOn && (
              <path
                d="M70 112 C64 124 64 138 72 150"
                fill="none"
                stroke="#ffffff"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.55"
              />
            )}
            <path
              d="M82 116 Q90 136 100 116 Q110 96 118 116"
              fill="none"
              stroke={isOn ? '#f59e0b' : '#94a3b8'}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M64 166 C72 178 82 184 100 184 C118 184 128 178 136 166"
              fill="none"
              stroke={isOn ? '#d97706' : '#94a3b8'}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="status-row" role="status">
          <span className={`status-dot ${isOn ? 'on' : 'off'}`}></span>
          <span>Lamp is {isOn ? 'ON' : 'OFF'}</span>
        </div>

        <button
          type="button"
          className={`toggle-btn ${isOn ? 'btn-on' : 'btn-off'}`}
          onClick={() => setIsOn((prev) => !prev)}
        >
          {isOn ? 'Turn Off' : 'Turn On'}
        </button>
      </div>
    </main>
  )
}

export default App
