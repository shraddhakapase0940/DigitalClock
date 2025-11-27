import React, { useEffect, useState } from 'react'

function formatTimeUnit(value) {
  return value < 10 ? `0${value}` : `${value}`
}

export default function Clock() {
  const tzOptions = [
    { value: 'Local', label: 'Local (browser)' },
    { value: 'UTC', label: 'UTC' },
    { value: 'America/Los_Angeles', label: 'Los Angeles' },
    { value: 'America/New_York', label: 'New York' },
    { value: 'Europe/London', label: 'London' },
    { value: 'Europe/Berlin', label: 'Berlin' },
    { value: 'Asia/Tokyo', label: 'Tokyo' },
    { value: 'Asia/Kolkata', label: 'Kolkata' },
    { value: 'Australia/Sydney', label: 'Sydney' }
  ]

  const [tz, setTz] = useState('Local')

  const [time, setTime] = useState(() => {
    const now = new Date()
    if (tz === 'Local') return defaultFormatted(now)
    return formatForTZ(now, tz)
  })

  // Helpers
  function defaultFormatted(now) {
    return `${formatTimeUnit(now.getHours())}:${formatTimeUnit(now.getMinutes())}:${formatTimeUnit(now.getSeconds())}`
  }

  function formatForTZ(now, timezone) {
    try {
      const fmt = new Intl.DateTimeFormat(undefined, {
        timeZone: timezone,
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
      return fmt.format(now)
    } catch (e) {
      // If timezone is invalid, fallback to local
      return defaultFormatted(now)
    }
  }

  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date()
      setTime(tz === 'Local' ? defaultFormatted(now) : formatForTZ(now, tz))
    }, 1000)

    return () => clearInterval(id)
  }, [tz])

  return (
    <div className="clock">
      <div style={{ marginBottom: 18 }}>
        <label htmlFor="tz">Show time for: </label>
        <select id="tz" value={tz} onChange={(e) => setTz(e.target.value)} className="tz-select">
          {tzOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <h1 id="time">{time}</h1>
      <div style={{ fontSize: '13px', marginTop: 8, opacity: 0.8 }}>{tz === 'Local' ? 'Browser timezone' : tz}</div>
    </div>
  )
}
